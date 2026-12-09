"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser, logActivity } from "@/lib/auth";
import { startAttempt, saveAnswers, submitAttempt, studentChapterIds, AssessmentError } from "@/lib/assessment";
import { SECTIONS, type ChapterContent } from "@/lib/content-types";
import { availableSections } from "@/lib/progress";
import { getSettings } from "@/lib/settings";
import type { Level } from "@/generated/prisma/enums";

async function student() {
  return requireUser(["STUDENT"]);
}

async function ensureProgress(studentId: string, chapterId: string) {
  return db.chapterProgress.upsert({
    where: { studentId_chapterId: { studentId, chapterId } },
    create: { studentId, chapterId },
    update: {},
  });
}

export async function markSectionViewed(chapterId: string, section: string) {
  const u = await student();
  if (!SECTIONS.some((s) => s.key === section)) return;
  if (!(await studentChapterIds(u.id)).has(chapterId)) return;
  const p = await ensureProgress(u.id, chapterId);
  if (!p.sectionsViewed.includes(section)) {
    await db.chapterProgress.update({
      where: { studentId_chapterId: { studentId: u.id, chapterId } },
      data: { sectionsViewed: { push: section } },
    });
  }
}

/** Called about once a minute while the chapter tab is visible. */
export async function heartbeat(chapterId: string) {
  const u = await student();
  if (!(await studentChapterIds(u.id)).has(chapterId)) return;
  await ensureProgress(u.id, chapterId);
  await db.chapterProgress.update({
    where: { studentId_chapterId: { studentId: u.id, chapterId } },
    data: { timeSpentSec: { increment: 60 } },
  });
}

export type StartState = { error?: string } | undefined;

export async function startAssessmentAction(_: StartState, fd: FormData): Promise<StartState> {
  const u = await student();
  const chapterId = String(fd.get("chapterId"));
  const level = String(fd.get("level")) as Level;
  if (!["EASY", "INTERMEDIATE", "HARD"].includes(level)) return { error: "Invalid level." };
  let id: string;
  try {
    const a = await startAttempt(u.id, chapterId, level);
    id = a.id;
  } catch (e) {
    if (e instanceof AssessmentError) return { error: e.message };
    throw e;
  }
  await logActivity(u.id, "assessment.started", { chapterId, level, attemptId: id });
  redirect(`/student/assessment/${id}`);
}

export async function autosaveAction(attemptId: string, answers: Record<string, number | null>) {
  const u = await student();
  return saveAnswers(attemptId, u.id, answers);
}

export async function submitAssessmentAction(attemptId: string, answers: Record<string, number | null>) {
  const u = await student();
  const a = await submitAttempt(attemptId, u.id, answers);
  await logActivity(u.id, "assessment.submitted", { attemptId, percentage: a.percentage, passed: a.passed });
  revalidatePath("/student");
  redirect(`/student/result/${attemptId}`);
}

export type CompleteState = { error?: string; ok?: boolean } | undefined;

export async function markCompleteAction(_: CompleteState, fd: FormData): Promise<CompleteState> {
  const u = await student();
  const chapterId = String(fd.get("chapterId"));
  const ch = await db.chapter.findUnique({ where: { id: chapterId } });
  if (!ch || !(await studentChapterIds(u.id)).has(chapterId)) return { error: "Chapter not found." };
  const p = await ensureProgress(u.id, chapterId);
  const settings = await getSettings();
  if (!p.qualified) {
    return { error: `Pass the ${settings.qualifyingLevel === "HARD" ? "Hard" : "Intermediate"} assessment to complete this chapter. Passing Easy alone is not enough.` };
  }
  if (settings.requireAllSections) {
    const missing = availableSections(ch.content as ChapterContent).filter((k) => !p.sectionsViewed.includes(k));
    if (missing.length) {
      const names = SECTIONS.filter((s) => missing.includes(s.key)).map((s) => s.label);
      return { error: `Open every study section first. Still to read: ${names.join(", ")}.` };
    }
  }
  if (!p.completedAt) {
    await db.chapterProgress.update({ where: { studentId_chapterId: { studentId: u.id, chapterId } }, data: { completedAt: new Date() } });
    await logActivity(u.id, "chapter.completed", { chapterId });
  }
  revalidatePath(`/student/chapter/${ch.slug}`);
  return { ok: true };
}
