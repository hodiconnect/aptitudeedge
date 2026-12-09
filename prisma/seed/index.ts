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
import { generateBank, GENERATED } from "./questions";
import tsd from "./content/time-speed-distance";
import percentages from "./content/percentages";
import profitLoss from "./content/profit-and-loss";
import simpleInterest from "./content/simple-interest";

const AUTHORED: Record<string, ChapterContent> = {
  "time-speed-and-distance": tsd,
  percentages,
  "profit-and-loss": profitLoss,
  "simple-interest": simpleInterest,
};

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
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

  // Starter question bank
  for (const slug of Object.keys(GENERATED)) {
    const ch = await db.chapter.findUnique({ where: { slug } });
    if (!ch || (await db.question.count({ where: { chapterId: ch.id } })) > 0) continue;
    const bank = generateBank(slug);
    let n = 0;
    for (const level of ["EASY", "INTERMEDIATE", "HARD"] as const) {
      for (const q of bank[level]) {
        await db.question.create({
          data: {
            chapterId: ch.id,
            text: q.text,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            shortcut: q.shortcut,
            tags: q.tags,
            difficulty: level,
            category: "Quantitative Aptitude",
            status: "APPROVED",
            createdById: adminId,
            reviewedById: adminId,
            reviewedAt: new Date(),
          },
        });
        n++;
      }
    }
    console.log(`Questions added: ${ch.title} (${n})`);
  }
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
