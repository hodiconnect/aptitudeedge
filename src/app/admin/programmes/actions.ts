"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { logActivity } from "@/lib/auth";
import { requireAdmin } from "@/lib/guards";
import type { ActionState } from "../actions";
import { SECTIONS } from "@/lib/content-types";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const slugify = (x: string) => x.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function uniqueSlug(title: string) {
  const base = slugify(title) || "chapter";
  let slug = base;
  for (let n = 2; await db.chapter.findUnique({ where: { slug } }); n++) slug = `${base}-${n}`;
  return slug;
}

const refresh = (programmeId: string) => revalidatePath(`/admin/programmes/${programmeId}`);

export async function saveProgrammeAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = s(fd, "id");
  const name = s(fd, "name");
  if (!name) return { error: "Programme name is required." };
  const data = { name, description: s(fd, "description") || null };
  if (id) {
    await db.programme.update({ where: { id }, data });
    await logActivity(admin.id, "programme.updated", { programmeId: id });
    refresh(id);
    return { ok: "Saved." };
  }
  const p = await db.programme.create({ data });
  await logActivity(admin.id, "programme.created", { programmeId: p.id });
  redirect(`/admin/programmes/${p.id}`);
}

export async function toggleProgrammeAction(fd: FormData) {
  const admin = await requireAdmin();
  const p = await db.programme.findUniqueOrThrow({ where: { id: s(fd, "id") } });
  await db.programme.update({ where: { id: p.id }, data: { isActive: !p.isActive } });
  await logActivity(admin.id, p.isActive ? "programme.deactivated" : "programme.activated", { programmeId: p.id });
  revalidatePath("/admin/programmes");
  refresh(p.id);
}

export async function savePhaseAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const programmeId = s(fd, "programmeId");
  const id = s(fd, "id");
  const title = s(fd, "title");
  if (!title) return { error: "Phase title is required." };
  if (id) await db.phase.update({ where: { id }, data: { title, description: s(fd, "description") || null } });
  else {
    const last = await db.phase.findFirst({ where: { programmeId }, orderBy: { order: "desc" } });
    await db.phase.create({ data: { programmeId, title, description: s(fd, "description") || null, order: (last?.order ?? 0) + 1 } });
  }
  await logActivity(admin.id, id ? "phase.updated" : "phase.created", { programmeId, title });
  refresh(programmeId);
  return { ok: "Phase saved." };
}

/** Swap with the neighbour above or below. */
async function move<T extends { id: string; order: number }>(items: T[], id: string, dir: "up" | "down", update: (id: string, order: number) => Promise<unknown>) {
  const i = items.findIndex((x) => x.id === id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= items.length) return;
  // Normalise orders to 1..n, then swap, so gaps or duplicates never block a move.
  const ordered = items.map((x, k) => ({ id: x.id, order: k + 1 }));
  [ordered[i].order, ordered[j].order] = [ordered[j].order, ordered[i].order];
  for (const o of ordered) await update(o.id, o.order);
}

export async function movePhaseAction(fd: FormData) {
  await requireAdmin();
  const phase = await db.phase.findUniqueOrThrow({ where: { id: s(fd, "id") } });
  const all = await db.phase.findMany({ where: { programmeId: phase.programmeId }, orderBy: { order: "asc" } });
  await move(all, phase.id, s(fd, "dir") as "up", (id, order) => db.phase.update({ where: { id }, data: { order } }));
  refresh(phase.programmeId);
}

export async function moveChapterAction(fd: FormData) {
  await requireAdmin();
  const ch = await db.chapter.findUniqueOrThrow({ where: { id: s(fd, "id") }, include: { phase: true } });
  const all = await db.chapter.findMany({ where: { phaseId: ch.phaseId }, orderBy: { order: "asc" } });
  await move(all, ch.id, s(fd, "dir") as "up", (id, order) => db.chapter.update({ where: { id }, data: { order } }));
  refresh(ch.phase.programmeId);
}

export async function togglePhaseAction(fd: FormData) {
  const admin = await requireAdmin();
  const p = await db.phase.findUniqueOrThrow({ where: { id: s(fd, "id") } });
  await db.phase.update({ where: { id: p.id }, data: { isActive: !p.isActive } });
  await logActivity(admin.id, p.isActive ? "phase.deactivated" : "phase.activated", { phaseId: p.id });
  refresh(p.programmeId);
}

export async function toggleChapterAction(fd: FormData) {
  const admin = await requireAdmin();
  const c = await db.chapter.findUniqueOrThrow({ where: { id: s(fd, "id") }, include: { phase: true } });
  await db.chapter.update({ where: { id: c.id }, data: { isActive: !c.isActive } });
  await logActivity(admin.id, c.isActive ? "chapter.deactivated" : "chapter.activated", { chapterId: c.id });
  refresh(c.phase.programmeId);
}

export async function deletePhaseAction(fd: FormData) {
  const admin = await requireAdmin();
  const p = await db.phase.findUniqueOrThrow({ where: { id: s(fd, "id") } });
  const used = await db.chapterProgress.count({ where: { chapter: { phaseId: p.id } } }) + (await db.assessmentAttempt.count({ where: { chapter: { phaseId: p.id } } }));
  if (used) return; // the page only offers delete when unused; deactivate instead to keep student history
  await db.phase.delete({ where: { id: p.id } });
  await logActivity(admin.id, "phase.deleted", { phaseId: p.id, title: p.title });
  refresh(p.programmeId);
}

export async function deleteChapterAction(fd: FormData) {
  const admin = await requireAdmin();
  const c = await db.chapter.findUniqueOrThrow({ where: { id: s(fd, "id") }, include: { phase: true } });
  const used = await db.chapterProgress.count({ where: { chapterId: c.id } }) + (await db.assessmentAttempt.count({ where: { chapterId: c.id } }));
  if (used) return;
  await db.chapter.delete({ where: { id: c.id } });
  await logActivity(admin.id, "chapter.deleted", { chapterId: c.id, title: c.title });
  refresh(c.phase.programmeId);
}

export async function addChapterAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const phaseId = s(fd, "phaseId");
  const title = s(fd, "title");
  if (!title) return { error: "Chapter title is required." };
  const phase = await db.phase.findUniqueOrThrow({ where: { id: phaseId } });
  const last = await db.chapter.findFirst({ where: { phaseId }, orderBy: { order: "desc" } });
  const { emptyContent } = await import("@/lib/content-types");
  const c = await db.chapter.create({ data: { phaseId, title, slug: await uniqueSlug(title), order: (last?.order ?? 0) + 1, content: emptyContent() } });
  await logActivity(admin.id, "chapter.created", { chapterId: c.id });
  refresh(phase.programmeId);
  return { ok: `Added "${title}".` };
}

// ---------- Chapter content ----------

const SECTION_LABEL: Record<string, string> = Object.fromEntries(SECTIONS.map((x) => [x.key, x.label]));
const str = z.string().trim();
const example = z.object({
  question: str.min(1), understanding: str, concept: str, method: str, steps: z.array(str.min(1)), answer: str.min(1), alternative: str.optional(),
});
const titled = z.array(z.object({ title: str.min(1), body: str.min(1) }));
const contentSchema = z.object({
  objectives: z.array(str.min(1)),
  introduction: str,
  formulae: z.array(z.object({ name: str.min(1), formula: str.min(1), note: str.optional() })),
  shortcuts: titled, memory: titled, strategy: titled,
  examples: z.object({ easy: z.array(example), intermediate: z.array(example), hard: z.array(example) }),
  mistakes: z.array(z.object({ mistake: str.min(1), fix: str.min(1) })),
  practice: z.array(z.object({ question: str.min(1), answer: str.min(1), hint: str.optional() })),
});

export async function saveChapterAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = s(fd, "id");
  const title = s(fd, "title");
  if (!title) return { error: "Title is required." };
  let content;
  try {
    content = contentSchema.parse(JSON.parse(s(fd, "content")));
  } catch (e) {
    const issue = e instanceof z.ZodError ? e.issues[0] : null;
    if (!issue) return { error: "Could not read the content." };
    const [sec, a, b, c] = issue.path.map(String);
    const label = SECTION_LABEL[sec] ?? sec;
    const where = sec === "examples" ? `${label}, ${a} level, example ${Number(b) + 1}${c ? `: "${c}"` : ""}` : `${label}${a !== undefined ? `, item ${Number(a) + 1}` : ""}${b ? `: "${b}"` : ""}`;
    return { error: `${where} is empty. Fill it in or remove the item.` };
  }
  const ch = await db.chapter.findUniqueOrThrow({ where: { id }, include: { phase: true } });
  const phaseId = s(fd, "phaseId") || ch.phaseId;
  let order = ch.order;
  if (phaseId !== ch.phaseId) order = ((await db.chapter.findFirst({ where: { phaseId }, orderBy: { order: "desc" } }))?.order ?? 0) + 1;
  await db.chapter.update({
    where: { id },
    data: { title, summary: s(fd, "summary") || null, estimatedMinutes: Number.parseInt(s(fd, "estimatedMinutes"), 10) || 60, phaseId, order, content },
  });
  await logActivity(admin.id, "chapter.content_updated", { chapterId: id });
  revalidatePath(`/admin/chapters/${id}`);
  refresh(ch.phase.programmeId);
  return { ok: "Chapter saved. Students see the changes immediately." };
}
