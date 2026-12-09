"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { logActivity } from "@/lib/auth";
import { requireAdmin } from "@/lib/guards";
import { parseUpload } from "@/lib/upload";
import type { ActionState } from "../actions";
import type { Level, QuestionStatus } from "@/generated/prisma/enums";

const LEVELS = ["EASY", "INTERMEDIATE", "HARD"];
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const splitList = (v: string) => v.split(/[;,]/).map((x) => x.trim()).filter(Boolean);

export async function saveQuestionAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = s(fd, "id") || null;
  const text = s(fd, "text");
  const raw = fd.getAll("options").map((o) => String(o).trim());
  const picked = Number.parseInt(s(fd, "correct"), 10);
  const options = raw.filter(Boolean);
  // Blank option boxes are dropped, so translate the ticked box into its position among the filled ones.
  const correctIndex = raw[picked] ? raw.slice(0, picked).filter(Boolean).length : -1;
  const difficulty = s(fd, "difficulty") as Level;
  const explanation = s(fd, "explanation");
  if (!text) return { error: "Question text is required." };
  if (options.length < 2) return { error: "Give at least two options." };
  if (new Set(options).size !== options.length) return { error: "Options must be different from each other." };
  if (!(correctIndex >= 0 && correctIndex < options.length)) return { error: "Select the correct answer (it must be a filled option)." };
  if (!LEVELS.includes(difficulty)) return { error: "Choose a difficulty." };
  if (!explanation) return { error: "An explanation is required; students see it after submitting." };
  const wanted = s(fd, "status") as QuestionStatus;
  const status: QuestionStatus = wanted === "DRAFT" ? "DRAFT" : wanted === "APPROVED" ? "APPROVED" : "PENDING_REVIEW";
  const companyIds = fd.getAll("companyIds").map(String);
  const data = {
    text, options, correctIndex, difficulty, explanation,
    shortcut: s(fd, "shortcut") || null,
    chapterId: s(fd, "chapterId") || null,
    tags: splitList(s(fd, "tags")),
    category: s(fd, "category") || null,
    shuffleOptions: fd.get("shuffleOptions") === "on",
    status,
    ...(status === "APPROVED" ? { reviewedById: admin.id, reviewedAt: new Date() } : {}),
  };
  if (id) {
    await db.$transaction([
      db.question.update({ where: { id }, data }),
      db.questionCompany.deleteMany({ where: { questionId: id } }),
      db.questionCompany.createMany({ data: companyIds.map((companyId) => ({ questionId: id, companyId })) }),
    ]);
    await logActivity(admin.id, "question.updated", { questionId: id, status });
    revalidatePath("/admin/questions");
    return { ok: "Question saved." };
  }
  const q = await db.question.create({
    data: { ...data, createdById: admin.id, companies: { create: companyIds.map((companyId) => ({ companyId })) } },
  });
  await logActivity(admin.id, "question.created", { questionId: q.id, status });
  redirect(`/admin/questions/${q.id}?created=1`);
}

export async function reviewQuestionsAction(fd: FormData) {
  const admin = await requireAdmin();
  const ids = fd.getAll("ids").map(String);
  const decision = s(fd, "decision");
  if (!ids.length) return;
  if (decision === "delete") {
    // Deleting never breaks history: attempts store a snapshot of every question they served.
    await db.question.deleteMany({ where: { id: { in: ids } } });
  } else {
    const status: QuestionStatus = decision === "approve" ? "APPROVED" : decision === "reject" ? "REJECTED" : "PENDING_REVIEW";
    await db.question.updateMany({ where: { id: { in: ids } }, data: { status, reviewedById: admin.id, reviewedAt: new Date() } });
  }
  await logActivity(admin.id, `question.bulk_${decision}`, { count: ids.length });
  revalidatePath("/admin/questions");
}

export async function deleteQuestionAction(fd: FormData) {
  const admin = await requireAdmin();
  const id = s(fd, "id");
  await db.question.delete({ where: { id } });
  await logActivity(admin.id, "question.deleted", { questionId: id });
  redirect("/admin/questions");
}

export async function importQuestionsAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a .csv or .xlsx file." };
  if (file.size > 5_000_000) return { error: "File is larger than 5 MB." };
  let rows: Record<string, string>[];
  try { rows = await parseUpload(file); } catch { return { error: "Could not read the file. Use the template columns." }; }
  if (!rows.length) return { error: "The file has no data rows." };
  if (rows.length > 5000) return { error: "Import at most 5,000 questions at a time." };

  const [chapters, companies] = await Promise.all([db.chapter.findMany({ select: { id: true, slug: true, title: true } }), db.company.findMany()]);
  const chapterBy = new Map<string, string>();
  for (const c of chapters) { chapterBy.set(c.slug.toLowerCase(), c.id); chapterBy.set(c.title.toLowerCase(), c.id); }
  const companyBy = new Map(companies.flatMap((c) => [[c.name.toLowerCase(), c.id], [c.slug, c.id]]));
  const skipped: string[] = [];
  let created = 0;

  for (const [i, r] of rows.entries()) {
    const line = i + 2;
    const options = ["optiona", "optionb", "optionc", "optiond", "optione", "optionf"].map((k) => r[k]).filter((x) => x);
    const letter = (r.correct || r.answer || "").trim().toUpperCase();
    const correctIndex = /^[A-F]$/.test(letter) ? letter.charCodeAt(0) - 65 : Number.parseInt(letter, 10) - 1;
    const difficulty = (r.difficulty || r.level || "").toUpperCase().replace("MEDIUM", "INTERMEDIATE");
    const text = r.question || r.text;
    const chapterKey = (r.chapter || "").toLowerCase();
    const chapterId = chapterKey ? chapterBy.get(chapterKey) : undefined;
    if (!text) { skipped.push(`Row ${line}: no question text`); continue; }
    if (options.length < 2) { skipped.push(`Row ${line}: fewer than two options`); continue; }
    if (!(correctIndex >= 0 && correctIndex < options.length)) { skipped.push(`Row ${line}: correct answer "${letter}" is not one of the options`); continue; }
    if (!LEVELS.includes(difficulty)) { skipped.push(`Row ${line}: difficulty must be Easy, Intermediate or Hard`); continue; }
    if (chapterKey && !chapterId) { skipped.push(`Row ${line}: chapter "${r.chapter}" not found`); continue; }
    if (!r.explanation) { skipped.push(`Row ${line}: explanation missing`); continue; }
    const companyIds = splitList(r.companies || r.company || "").map((n) => companyBy.get(n.toLowerCase())).filter((x): x is string => !!x);
    await db.question.create({
      data: {
        text, options, correctIndex, difficulty: difficulty as Level, explanation: r.explanation,
        shortcut: r.shortcut || null, chapterId: chapterId ?? null, tags: splitList(r.tags || ""), category: r.category || null,
        status: "PENDING_REVIEW", createdById: admin.id,
        companies: { create: [...new Set(companyIds)].map((companyId) => ({ companyId })) },
      },
    });
    created++;
  }
  await logActivity(admin.id, "question.imported", { created, skipped: skipped.length });
  revalidatePath("/admin/questions");
  return { ok: `Imported ${created} question(s) as "Awaiting review". ${skipped.length} row(s) skipped.`, skipped };
}
