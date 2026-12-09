"use server";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { studentChapterIds } from "@/lib/assessment";
import type { Level } from "@/generated/prisma/enums";

// Practice mode: one question at a time, solution shown after each answer.
// Nothing here is recorded as an attempt, so practice never affects qualification.
// The correct answer is sent only after the student has answered.

const LEVELS: Level[] = ["EASY", "INTERMEDIATE", "HARD"];

export type PracticeQ = { id: string; text: string; options: { i: number; text: string }[]; remaining: number };
export type PracticeResult = { correctIndex: number; explanation: string; shortcut: string | null };

export async function practiceQuestion(chapterId: string, level: Level, seen: string[]): Promise<PracticeQ | null> {
  const u = await requireUser(["STUDENT"]);
  if (!LEVELS.includes(level) || !(await studentChapterIds(u.id)).has(chapterId)) return null;
  const where = { chapterId, difficulty: level, status: "APPROVED" as const, id: { notIn: seen.slice(-500) } };
  const remaining = await db.question.count({ where });
  if (remaining === 0) return null;
  const q = await db.question.findFirst({ where, skip: Math.floor(Math.random() * remaining), orderBy: { id: "asc" }, select: { id: true, text: true, options: true, shuffleOptions: true } });
  if (!q) return null;
  const opts = q.options.map((text, i) => ({ i, text }));
  if (q.shuffleOptions) for (let k = opts.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [opts[k], opts[j]] = [opts[j], opts[k]]; }
  return { id: q.id, text: q.text, options: opts, remaining: remaining - 1 };
}

export async function checkPractice(questionId: string): Promise<PracticeResult | null> {
  const u = await requireUser(["STUDENT"]);
  const q = await db.question.findUnique({ where: { id: questionId }, select: { chapterId: true, status: true, correctIndex: true, explanation: true, shortcut: true } });
  if (!q || q.status !== "APPROVED" || !q.chapterId || !(await studentChapterIds(u.id)).has(q.chapterId)) return null;
  return { correctIndex: q.correctIndex, explanation: q.explanation, shortcut: q.shortcut };
}
