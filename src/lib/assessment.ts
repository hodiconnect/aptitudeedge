import "server-only";
import { randomInt } from "node:crypto";
import { db } from "./db";
import { getAssessmentConfigs, getSettings } from "./settings";
import type { Level } from "@/generated/prisma/enums";

/** Grace period for network latency on manual submit after the timer ends. */
const GRACE_MS = 30_000;

export type AttemptItem = {
  questionId: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  shortcut: string | null;
  tags: string[];
};
export type Answers = Record<string, number | null>;

export class AssessmentError extends Error {}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Chapter ids the student can access through programmes assigned to their batch. */
export async function studentChapterIds(studentId: string) {
  const s = await db.user.findUnique({
    where: { id: studentId },
    select: {
      batch: {
        select: {
          archived: true,
          programmes: {
            select: {
              programme: {
                select: {
                  isActive: true,
                  phases: { where: { isActive: true }, select: { chapters: { where: { isActive: true }, select: { id: true } } } },
                },
              },
            },
          },
        },
      },
    },
  });
  const ids = new Set<string>();
  for (const bp of s?.batch?.programmes ?? []) {
    if (!bp.programme.isActive) continue;
    for (const ph of bp.programme.phases) for (const c of ph.chapters) ids.add(c.id);
  }
  return ids;
}

export async function attemptsUsed(studentId: string, chapterId: string, level: Level) {
  return db.assessmentAttempt.count({ where: { studentId, chapterId, level } });
}

export async function startAttempt(studentId: string, chapterId: string, level: Level) {
  await finalizeExpiredAttempts(studentId);
  if (!(await studentChapterIds(studentId)).has(chapterId)) throw new AssessmentError("This chapter is not assigned to you.");

  const open = await db.assessmentAttempt.findFirst({ where: { studentId, chapterId, level, status: "IN_PROGRESS" } });
  if (open) return open;

  const cfg = (await getAssessmentConfigs())[level];
  if (!cfg) throw new AssessmentError("Assessment is not configured.");
  if (cfg.maxAttempts > 0 && (await attemptsUsed(studentId, chapterId, level)) >= cfg.maxAttempts) {
    throw new AssessmentError(`You have used all ${cfg.maxAttempts} attempts for this level. Contact your mentor.`);
  }

  const pool = await db.question.findMany({
    where: { chapterId, difficulty: level, status: "APPROVED" },
    select: { id: true, text: true, options: true, correctIndex: true, explanation: true, shortcut: true, tags: true, shuffleOptions: true },
  });
  if (pool.length === 0) throw new AssessmentError("No approved questions are available for this level yet.");

  const items: AttemptItem[] = shuffle(pool)
    .slice(0, cfg.questionCount)
    .map((q) => {
      const order = q.shuffleOptions ? shuffle(q.options.map((_, i) => i)) : q.options.map((_, i) => i);
      return {
        questionId: q.id,
        text: q.text,
        options: order.map((i) => q.options[i]),
        correctIndex: order.indexOf(q.correctIndex),
        explanation: q.explanation,
        shortcut: q.shortcut,
        tags: q.tags,
      };
    });

  return db.assessmentAttempt.create({
    data: {
      studentId,
      chapterId,
      level,
      items,
      total: items.length,
      passMark: cfg.passMark,
      expiresAt: new Date(Date.now() + cfg.durationMinutes * 60_000),
    },
  });
}

/** What the browser may see while an attempt is active: no answers, no explanations. */
export function publicItems(items: AttemptItem[]) {
  return items.map(({ questionId, text, options }) => ({ questionId, text, options }));
}

function cleanAnswers(items: AttemptItem[], raw: unknown): Answers {
  const out: Answers = {};
  const src = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  for (const it of items) {
    const v = src[it.questionId];
    out[it.questionId] = typeof v === "number" && Number.isInteger(v) && v >= 0 && v < it.options.length ? v : null;
  }
  return out;
}

export async function saveAnswers(attemptId: string, studentId: string, raw: unknown) {
  const a = await db.assessmentAttempt.findUnique({ where: { id: attemptId } });
  if (!a || a.studentId !== studentId || a.status !== "IN_PROGRESS") return false;
  if (Date.now() > a.expiresAt.getTime() + GRACE_MS) return false;
  await db.assessmentAttempt.update({
    where: { id: attemptId },
    data: { answers: cleanAnswers(a.items as AttemptItem[], raw) },
  });
  return true;
}

export async function submitAttempt(attemptId: string, studentId: string, raw?: unknown) {
  const a = await db.assessmentAttempt.findUnique({ where: { id: attemptId } });
  if (!a || a.studentId !== studentId) throw new AssessmentError("Attempt not found.");
  if (a.status !== "IN_PROGRESS") return a;

  const items = a.items as AttemptItem[];
  const late = Date.now() > a.expiresAt.getTime() + GRACE_MS;
  // After the deadline only answers saved in time count.
  const answers = cleanAnswers(items, late || raw === undefined ? a.answers : raw);
  return grade(a.id, items, answers, late ? "AUTO_SUBMITTED" : "SUBMITTED", late ? a.expiresAt : new Date());
}

async function grade(id: string, items: AttemptItem[], answers: Answers, status: "SUBMITTED" | "AUTO_SUBMITTED", at: Date) {
  const before = await db.assessmentAttempt.findUniqueOrThrow({ where: { id } });
  let correct = 0, incorrect = 0, unanswered = 0;
  for (const it of items) {
    const v = answers[it.questionId];
    if (v === null || v === undefined) unanswered++;
    else if (v === it.correctIndex) correct++;
    else incorrect++;
  }
  const percentage = items.length ? Math.round((correct / items.length) * 10000) / 100 : 0;
  const passed = percentage >= before.passMark;
  const timeTakenSec = Math.max(0, Math.round((at.getTime() - before.startedAt.getTime()) / 1000));

  // Conditional update so a double submit cannot grade twice.
  const res = await db.assessmentAttempt.updateMany({
    where: { id, status: "IN_PROGRESS" },
    data: { status, answers, correct, incorrect, unanswered, percentage, passed, timeTakenSec, submittedAt: at },
  });
  const attempt = await db.assessmentAttempt.findUniqueOrThrow({ where: { id } });
  if (res.count === 1) await updateProgress(attempt.studentId, attempt.chapterId, attempt.level, percentage, passed);
  return attempt;
}

export async function finalizeExpiredAttempts(studentId?: string) {
  const expired = await db.assessmentAttempt.findMany({
    where: { status: "IN_PROGRESS", expiresAt: { lt: new Date(Date.now() - GRACE_MS) }, ...(studentId ? { studentId } : {}) },
  });
  for (const a of expired) {
    const items = a.items as AttemptItem[];
    await grade(a.id, items, cleanAnswers(items, a.answers), "AUTO_SUBMITTED", a.expiresAt);
  }
}

/**
 * Chapter qualification rule: a student qualifies only by passing the configured qualifying level
 * (Intermediate by default, never Easy). Passing Hard also counts as passing Intermediate.
 */
export function isQualified(p: { intermediatePassed: boolean; hardPassed: boolean }, qualifyingLevel: Level) {
  return qualifyingLevel === "HARD" ? p.hardPassed : p.intermediatePassed || p.hardPassed;
}

async function updateProgress(studentId: string, chapterId: string, level: Level, pct: number, passed: boolean) {
  const settings = await getSettings();
  const cur =
    (await db.chapterProgress.findUnique({ where: { studentId_chapterId: { studentId, chapterId } } })) ??
    (await db.chapterProgress.create({ data: { studentId, chapterId } }));

  const next = {
    bestEasy: level === "EASY" ? Math.max(cur.bestEasy ?? 0, pct) : cur.bestEasy,
    bestIntermediate: level === "INTERMEDIATE" ? Math.max(cur.bestIntermediate ?? 0, pct) : cur.bestIntermediate,
    bestHard: level === "HARD" ? Math.max(cur.bestHard ?? 0, pct) : cur.bestHard,
    easyPassed: cur.easyPassed || (level === "EASY" && passed),
    hardPassed: cur.hardPassed || (level === "HARD" && passed),
    intermediatePassed: cur.intermediatePassed || (passed && (level === "INTERMEDIATE" || level === "HARD")),
  };
  const qualified = isQualified(next, settings.qualifyingLevel);
  await db.chapterProgress.update({
    where: { studentId_chapterId: { studentId, chapterId } },
    data: { ...next, qualified: cur.qualified || qualified, qualifiedAt: cur.qualifiedAt ?? (qualified ? new Date() : null) },
  });
  if (qualified && !cur.qualified) await issueCertificates(studentId, chapterId);
}

function serial() {
  const y = new Date().getFullYear();
  return `AE-${y}-${randomInt(36 ** 6).toString(36).toUpperCase().padStart(6, "0")}`;
}

async function issueCert(studentId: string, type: "CHAPTER" | "PHASE" | "PROGRAMME", refId: string, title: string) {
  await db.certificate.upsert({
    where: { studentId_type_refId: { studentId, type, refId } },
    create: { studentId, type, refId, title, serial: serial() },
    update: {},
  });
}

/** Chapter certificate on qualification; phase / programme certificates when every active chapter in them is qualified. */
export async function issueCertificates(studentId: string, chapterId: string) {
  const ch = await db.chapter.findUniqueOrThrow({
    where: { id: chapterId },
    include: { phase: { include: { programme: { include: { phases: { where: { isActive: true }, include: { chapters: { where: { isActive: true }, select: { id: true } } } } } } } } },
  });
  await issueCert(studentId, "CHAPTER", ch.id, ch.title);

  const qualifiedIds = new Set(
    (await db.chapterProgress.findMany({ where: { studentId, qualified: true }, select: { chapterId: true } })).map((p) => p.chapterId),
  );
  const prog = ch.phase.programme;
  let allPhases = true;
  for (const ph of prog.phases) {
    const complete = ph.chapters.length > 0 && ph.chapters.every((c) => qualifiedIds.has(c.id));
    if (complete) await issueCert(studentId, "PHASE", ph.id, ph.title);
    else allPhases = false;
  }
  if (allPhases && prog.phases.length) await issueCert(studentId, "PROGRAMME", prog.id, prog.name);
}

/** Topic-wise accuracy from tags, used on the result screen and in reports. */
export function topicBreakdown(items: AttemptItem[], answers: Answers) {
  const m = new Map<string, { correct: number; total: number }>();
  for (const it of items) {
    for (const t of it.tags.length ? it.tags : ["General"]) {
      const e = m.get(t) ?? { correct: 0, total: 0 };
      e.total++;
      if (answers[it.questionId] === it.correctIndex) e.correct++;
      m.set(t, e);
    }
  }
  return [...m.entries()].map(([topic, v]) => ({ topic, ...v, pct: Math.round((v.correct / v.total) * 100) }));
}
