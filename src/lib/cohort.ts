import "server-only";
import { db } from "./db";
import type { Prisma } from "@/generated/prisma/client";

export type StudentRow = {
  id: string; name: string; email: string; registerNo: string | null; department: string | null; semester: number | null;
  batchId: string | null; batch: string | null; groupId: string | null; group: string | null; isActive: boolean;
  assigned: number; qualified: number; completed: number; attempts: number; failed: number; passed: number;
  avgScore: number | null; easyAvg: number | null; intermediateAvg: number | null; hardAvg: number | null;
  learningHours: number; certificates: number; programmeCertified: boolean; lastActivity: Date | null;
  status: "Not started" | "Needs attention" | "Lagging" | "On track" | "Completed";
};

/** Number of active chapters assigned to each batch through its programmes. */
async function chaptersPerBatch(batchIds: string[]) {
  const bps = await db.batchProgramme.findMany({
    where: { batchId: { in: batchIds }, programme: { isActive: true } },
    select: { batchId: true, programme: { select: { phases: { where: { isActive: true }, select: { _count: { select: { chapters: { where: { isActive: true } } } } } } } } },
  });
  const m = new Map<string, number>();
  for (const bp of bps) m.set(bp.batchId, (m.get(bp.batchId) ?? 0) + bp.programme.phases.reduce((n, p) => n + p._count.chapters, 0));
  return m;
}

/**
 * One row per student with the measures used by dashboards and reports.
 * `from`/`to` limit the attempts counted (date filter); progress and certificates are cumulative.
 */
export async function studentRows(where: Prisma.UserWhereInput, range: { from?: Date; to?: Date } = {}): Promise<StudentRow[]> {
  const students = await db.user.findMany({
    where: { role: "STUDENT", ...where },
    orderBy: { name: "asc" },
    include: { batch: { select: { name: true } }, group: { select: { name: true } } },
  });
  const ids = students.map((s) => s.id);
  if (!ids.length) return [];
  const startedAt = range.from || range.to ? { gte: range.from, lte: range.to } : undefined;
  const [attempts, progress, certs, perBatch] = await Promise.all([
    db.assessmentAttempt.findMany({
      where: { studentId: { in: ids }, status: { not: "IN_PROGRESS" }, ...(startedAt ? { startedAt } : {}) },
      select: { studentId: true, level: true, percentage: true, passed: true, submittedAt: true, timeTakenSec: true },
    }),
    db.chapterProgress.findMany({ where: { studentId: { in: ids } }, select: { studentId: true, qualified: true, completedAt: true, timeSpentSec: true, updatedAt: true } }),
    db.certificate.findMany({ where: { studentId: { in: ids } }, select: { studentId: true, type: true } }),
    chaptersPerBatch([...new Set(students.map((s) => s.batchId).filter((x): x is string => !!x))]),
  ]);
  const by = <T extends { studentId: string }>(rows: T[]) => {
    const m = new Map<string, T[]>();
    for (const r of rows) m.set(r.studentId, [...(m.get(r.studentId) ?? []), r]);
    return m;
  };
  const A = by(attempts), P = by(progress), C = by(certs);
  const avg = (xs: (number | null)[]) => {
    const v = xs.filter((x): x is number => x != null);
    return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : null;
  };

  const rows = students.map((s) => {
    const a = A.get(s.id) ?? [], p = P.get(s.id) ?? [], c = C.get(s.id) ?? [];
    const last = [...a.map((x) => x.submittedAt), ...p.map((x) => x.updatedAt)].filter((d): d is Date => !!d).sort((x, y) => +y - +x)[0] ?? null;
    const failed = a.filter((x) => x.passed === false).length;
    const assigned = s.batchId ? perBatch.get(s.batchId) ?? 0 : 0;
    const completed = p.filter((x) => x.completedAt).length;
    return {
      id: s.id, name: s.name, email: s.email, registerNo: s.registerNo, department: s.department, semester: s.semester,
      batchId: s.batchId, batch: s.batch?.name ?? null, groupId: s.groupId, group: s.group?.name ?? null, isActive: s.isActive,
      assigned, qualified: p.filter((x) => x.qualified).length, completed,
      attempts: a.length, failed, passed: a.length - failed,
      avgScore: avg(a.map((x) => x.percentage)),
      easyAvg: avg(a.filter((x) => x.level === "EASY").map((x) => x.percentage)),
      intermediateAvg: avg(a.filter((x) => x.level === "INTERMEDIATE").map((x) => x.percentage)),
      hardAvg: avg(a.filter((x) => x.level === "HARD").map((x) => x.percentage)),
      learningHours: Math.round(((p.reduce((n, x) => n + x.timeSpentSec, 0) + a.reduce((n, x) => n + (x.timeTakenSec ?? 0), 0)) / 3600) * 10) / 10,
      certificates: c.length, programmeCertified: c.some((x) => x.type === "PROGRAMME"),
      lastActivity: last,
      status: "On track" as StudentRow["status"],
    };
  });

  // Lagging = below half the average qualified count of the same batch.
  const batchAvg = new Map<string, number>();
  for (const b of new Set(rows.map((r) => r.batchId))) {
    const rs = rows.filter((r) => r.batchId === b);
    batchAvg.set(b ?? "", rs.reduce((n, r) => n + r.qualified, 0) / rs.length);
  }
  for (const r of rows) {
    if (r.assigned > 0 && r.completed >= r.assigned) r.status = "Completed";
    else if (!r.attempts && !r.lastActivity) r.status = "Not started";
    else if (r.failed >= 3 && r.failed > r.passed) r.status = "Needs attention";
    else if (r.qualified < (batchAvg.get(r.batchId ?? "") ?? 0) / 2) r.status = "Lagging";
  }
  return rows;
}

export const STATUS_COLOR = { "Not started": "amber", "Needs attention": "red", Lagging: "amber", "On track": "blue", Completed: "green" } as const;

/** Chapter-wise average best score (best of Intermediate/Hard) and qualification count for a set of students. */
export async function chapterPerformance(studentIds: string[]) {
  if (!studentIds.length) return [];
  const rows = await db.chapterProgress.findMany({
    where: { studentId: { in: studentIds } },
    select: { chapterId: true, qualified: true, bestEasy: true, bestIntermediate: true, bestHard: true, chapter: { select: { title: true, order: true, phase: { select: { order: true } } } } },
  });
  const m = new Map<string, { title: string; sort: number; started: number; qualified: number; scores: number[] }>();
  for (const r of rows) {
    const e = m.get(r.chapterId) ?? { title: r.chapter.title, sort: r.chapter.phase.order * 1000 + r.chapter.order, started: 0, qualified: 0, scores: [] };
    e.started++;
    if (r.qualified) e.qualified++;
    const best = Math.max(r.bestIntermediate ?? -1, r.bestHard ?? -1, r.bestEasy ?? -1);
    if (best >= 0) e.scores.push(best);
    m.set(r.chapterId, e);
  }
  return [...m.entries()]
    .map(([id, e]) => ({ id, title: e.title, sort: e.sort, started: e.started, qualified: e.qualified, avg: e.scores.length ? Math.round(e.scores.reduce((a, b) => a + b, 0) / e.scores.length) : null }))
    .sort((a, b) => a.sort - b.sort);
}
