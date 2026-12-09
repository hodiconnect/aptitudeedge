import "server-only";
import { db } from "./db";
import { SECTIONS, type ChapterContent, type SectionKey } from "./content-types";
import { finalizeExpiredAttempts } from "./assessment";

/** Sections that actually have content (empty ones don't block completion). */
export function availableSections(c: ChapterContent): SectionKey[] {
  return SECTIONS.filter(({ key }) => {
    if (key === "introduction") return !!c.introduction?.trim();
    if (key === "examples") return !!(c.examples?.easy?.length || c.examples?.intermediate?.length || c.examples?.hard?.length);
    const v = c[key];
    return Array.isArray(v) && v.length > 0;
  }).map((s) => s.key);
}

type P = {
  sectionsViewed: string[];
  easyPassed: boolean;
  intermediatePassed: boolean;
  hardPassed: boolean;
  completedAt: Date | null;
};

/** 40% study notes, 15% easy, 35% intermediate (qualification), 10% hard; 100% once completed. */
export function chapterPercent(p: P | undefined, available: SectionKey[]) {
  if (!p) return 0;
  if (p.completedAt) return 100;
  const study = available.length ? available.filter((k) => p.sectionsViewed.includes(k)).length / available.length : 1;
  return Math.round(40 * study + (p.easyPassed ? 15 : 0) + (p.intermediatePassed ? 35 : 0) + (p.hardPassed ? 10 : 0));
}

export async function studentTraining(studentId: string) {
  const student = await db.user.findUniqueOrThrow({
    where: { id: studentId },
    include: {
      batch: {
        include: {
          mentors: { include: { mentor: { select: { name: true, email: true } } } },
          programmes: {
            include: {
              programme: {
                include: {
                  phases: {
                    where: { isActive: true },
                    orderBy: { order: "asc" },
                    include: { chapters: { where: { isActive: true }, orderBy: { order: "asc" } } },
                  },
                },
              },
            },
          },
        },
      },
      group: { include: { mentor: { select: { name: true, email: true } } } },
    },
  });
  const progress = await db.chapterProgress.findMany({ where: { studentId } });
  const pmap = new Map(progress.map((p) => [p.chapterId, p]));
  const programmes = (student.batch?.programmes ?? [])
    .filter((bp) => bp.programme.isActive)
    .map((bp) => ({
      ...bp.programme,
      deadline: bp.deadline,
      phases: bp.programme.phases.map((ph) => ({
        ...ph,
        chapters: ph.chapters.map((c) => {
          const avail = availableSections(c.content as ChapterContent);
          const p = pmap.get(c.id);
          return { id: c.id, slug: c.slug, title: c.title, summary: c.summary, percent: chapterPercent(p, avail), progress: p, hasContent: avail.length > 0 };
        }),
      })),
    }));
  const mentor = student.group?.mentor ?? student.batch?.mentors[0]?.mentor ?? null;
  return { student, programmes, mentor };
}

export async function studentStats(studentId: string) {
  await finalizeExpiredAttempts(studentId);
  const { student, programmes, mentor } = await studentTraining(studentId);
  const chapters = programmes.flatMap((p) => p.phases.flatMap((ph) => ph.chapters));
  const attempts = await db.assessmentAttempt.findMany({
    where: { studentId, status: { not: "IN_PROGRESS" } },
    orderBy: { submittedAt: "desc" },
    include: { chapter: { select: { title: true, slug: true } } },
  });
  const level = (l: "EASY" | "INTERMEDIATE" | "HARD") => {
    const a = attempts.filter((x) => x.level === l);
    return {
      attempts: a.length,
      passed: a.filter((x) => x.passed).length,
      avg: a.length ? Math.round(a.reduce((s, x) => s + (x.percentage ?? 0), 0) / a.length) : null,
    };
  };
  const totQ = attempts.reduce((s, a) => s + a.total, 0);
  const totC = attempts.reduce((s, a) => s + (a.correct ?? 0), 0);
  const progress = chapters.map((c) => c.progress).filter(Boolean);
  const timeSec = progress.reduce((s, p) => s + (p!.timeSpentSec ?? 0), 0) + attempts.reduce((s, a) => s + (a.timeTakenSec ?? 0), 0);
  const completed = chapters.filter((c) => c.progress?.completedAt).length;
  const qualified = chapters.filter((c) => c.progress?.qualified).length;
  const certificates = await db.certificate.count({ where: { studentId } });

  // Strengths / weaknesses by chapter using best intermediate (or hard) score.
  const scored = chapters
    .filter((c) => c.progress && (c.progress.bestIntermediate != null || c.progress.bestHard != null || c.progress.bestEasy != null))
    .map((c) => ({ title: c.title, slug: c.slug, score: Math.max(c.progress!.bestIntermediate ?? 0, c.progress!.bestHard ?? 0, c.progress!.bestEasy ?? 0) }))
    .sort((a, b) => b.score - a.score);

  const overallAccuracy = totQ ? Math.round((totC / totQ) * 100) : null;
  const readiness = readinessStatus(chapters.length ? qualified / chapters.length : 0, overallAccuracy);

  return {
    student, programmes, mentor,
    totalChapters: chapters.length,
    completed, qualified,
    pending: chapters.length - completed,
    easy: level("EASY"), intermediate: level("INTERMEDIATE"), hard: level("HARD"),
    overallAccuracy,
    learningHours: Math.round((timeSec / 3600) * 10) / 10,
    certificates,
    recent: attempts.slice(0, 8),
    strengths: scored.filter((s) => s.score >= 75).slice(0, 5),
    weaknesses: scored.filter((s) => s.score < 60).slice(-5).reverse(),
    readiness,
  };
}

export function readinessStatus(qualifiedFraction: number, accuracy: number | null) {
  const acc = accuracy ?? 0;
  if (qualifiedFraction >= 0.8 && acc >= 70) return { label: "Placement Ready", color: "green" as const };
  if (qualifiedFraction >= 0.5 && acc >= 60) return { label: "Nearly Ready", color: "blue" as const };
  if (qualifiedFraction > 0 || acc > 0) return { label: "In Progress", color: "amber" as const };
  return { label: "Not Started", color: "slate" as const };
}
