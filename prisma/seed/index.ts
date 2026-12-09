/**
 * Production-safe seed. Idempotent: safe to run on every deploy.
 *   - settings + assessment defaults
 *   - initial Super Admin from SUPERADMIN_EMAIL / SUPERADMIN_INITIAL_PASSWORD (hashed, forced change on first login)
 *   - companies, academic year, default programme / phases / chapters
 *   - authored chapter content and the generated starter question bank (approved)
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import { emptyContent, type ChapterContent } from "../../src/lib/content-types";
import { PHASES, PROGRAMME_NAME, COMPANIES, slugify } from "./structure";
import { CONTENT as AUTHORED } from "./content/index";
import { TOPICS } from "./bank/index";
import { verifiedBank } from "./bank/verify";
import { contentErrors } from "./checks/run";
import { REVIEW_QUESTIONS } from "./review/index";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
  // Refuse to seed if any worked answer in the notes disagrees with its independent check.
  const errs = contentErrors();
  if (errs.length) throw new Error("Content answer check failed:\n" + errs.join("\n"));

  await db.appSettings.upsert({ where: { id: 1 }, create: { id: 1 }, update: {} });
  const defaults = [
    { level: "EASY" as const, passMark: 60, questionCount: 10, durationMinutes: 15 },
    { level: "INTERMEDIATE" as const, passMark: 60, questionCount: 15, durationMinutes: 20 },
    { level: "HARD" as const, passMark: 60, questionCount: 15, durationMinutes: 25 },
  ];
  for (const d of defaults) await db.assessmentConfig.upsert({ where: { level: d.level }, create: d, update: {} });

  // Super Admin
  const email = process.env.SUPERADMIN_EMAIL?.trim().toLowerCase();
  const initial = process.env.SUPERADMIN_INITIAL_PASSWORD;
  let adminId: string | undefined;
  if (email) {
    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      adminId = existing.id;
      console.log(`Super Admin ${email} already exists – left unchanged.`);
    } else if (initial) {
      const u = await db.user.create({
        data: { email, name: "Super Admin", role: "SUPER_ADMIN", passwordHash: await bcrypt.hash(initial, 12), mustChangePassword: true },
      });
      adminId = u.id;
      await db.activityLog.create({ data: { userId: u.id, action: "seed.superadmin.created" } });
      console.log(`Created Super Admin ${email} (password change required on first login).`);
    } else {
      console.warn("SUPERADMIN_INITIAL_PASSWORD not set – Super Admin not created.");
    }
  }

  for (const name of COMPANIES) {
    await db.company.upsert({ where: { name }, create: { name, slug: slugify(name) }, update: {} });
  }
  await db.academicYear.upsert({ where: { name: "2026-27" }, create: { name: "2026-27", isCurrent: true }, update: {} });

  let programme = await db.programme.findFirst({ where: { name: PROGRAMME_NAME } });
  if (!programme) {
    programme = await db.programme.create({
      data: { name: PROGRAMME_NAME, description: "Seven-phase aptitude programme for TKMIT placement preparation." },
    });
    for (const [pi, ph] of PHASES.entries()) {
      const phase = await db.phase.create({
        data: { programmeId: programme.id, title: ph.title, description: ph.description, order: pi + 1 },
      });
      for (const [ci, title] of ph.chapters.entries()) {
        const slug = slugify(title);
        await db.chapter.create({
          data: {
            phaseId: phase.id,
            slug: (await db.chapter.findUnique({ where: { slug } })) ? `${slug}-${pi + 1}` : slug,
            title,
            order: ci + 1,
            content: emptyContent(),
          },
        });
      }
    }
    console.log(`Created programme with ${PHASES.length} phases.`);
  }

  // Authored content: only fill chapters that are still empty, so admin edits are never overwritten.
  for (const [slug, content] of Object.entries(AUTHORED)) {
    const ch = await db.chapter.findUnique({ where: { slug } });
    if (!ch) continue;
    const c = ch.content as ChapterContent;
    if (!c.introduction) {
      await db.chapter.update({ where: { slug }, data: { content, summary: content.objectives[0] } });
      console.log(`Content added: ${ch.title}`);
    }
  }

  // Machine-verified question bank: every question is solved again by an independent solver.
  let rejectedTotal = 0;
  for (const topic of TOPICS) {
    const ch = await db.chapter.findUnique({ where: { slug: topic.slug } });
    if (!ch || (await db.question.count({ where: { chapterId: ch.id } })) > 0) continue;
    const { bank, rejected } = verifiedBank(topic);
    rejectedTotal += rejected.length;
    let n = 0;
    const company = topic.company ? await db.company.findUnique({ where: { name: topic.company } }) : null;
    for (const level of ["EASY", "INTERMEDIATE", "HARD"] as const) {
      for (const q of bank[level]) {
        await db.question.create({
          data: {
            chapterId: ch.id, text: q.text, options: q.options, correctIndex: q.correctIndex, explanation: q.explanation,
            shortcut: q.shortcut, tags: q.tags, difficulty: level, category: topic.category,
            status: "APPROVED", createdById: adminId, reviewedById: adminId, reviewedAt: new Date(),
            ...(company ? { companies: { create: { companyId: company.id } } } : {}),
          },
        });
        n++;
      }
    }
    console.log(`Verified questions added: ${ch.title} (${n})`);
  }
  if (rejectedTotal) console.log(`${rejectedTotal} generated question(s) failed the independent check and were discarded.`);

  // Hand-written questions that no program can check (verbal etc.): seeded as "Awaiting review",
  // so a faculty member must approve each one before students see it.
  for (const [slug, list] of Object.entries(REVIEW_QUESTIONS)) {
    const ch = await db.chapter.findUnique({ where: { slug } });
    if (!ch || (await db.question.count({ where: { chapterId: ch.id } })) > 0) continue;
    for (const q of list) {
      await db.question.create({
        data: {
          chapterId: ch.id, text: q.text, options: q.options, correctIndex: q.correctIndex, explanation: q.explanation,
          shortcut: q.shortcut, tags: q.tags, difficulty: q.level, category: q.category, shuffleOptions: q.shuffle ?? true,
          status: "PENDING_REVIEW", createdById: adminId,
        },
      });
    }
    console.log(`Questions awaiting faculty review: ${ch.title} (${list.length})`);
  }
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
