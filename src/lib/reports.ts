import "server-only";
import { db } from "./db";
import { studentRows, chapterPerformance, type StudentRow } from "./cohort";
import { LEVEL_LABEL } from "./content-types";
import type { AttemptItem, Answers } from "./assessment";
import type { Prisma } from "@/generated/prisma/client";

export const REPORT_TYPES = {
  students: "Student-wise performance",
  batches: "Batch-wise performance",
  mentors: "Mentor-wise performance",
  departments: "Department-wise performance",
  semesters: "Semester-wise performance",
  chapters: "Chapter-wise completion",
  levels: "Level-wise assessment results",
  certificates: "Certification report",
  failed: "Failed assessments",
  attention: "Students requiring additional training",
  companies: "Company-specific readiness",
} as const;
export type ReportType = keyof typeof REPORT_TYPES;

export type Filters = { from?: Date; to?: Date; batch?: string; department?: string; semester?: number; company?: string };
export type Report = { title: string; subtitle: string; columns: string[]; rows: (string | number | null)[][] };

export function parseFilters(sp: URLSearchParams | Record<string, string | string[] | undefined>): Filters {
  const get = (k: string) => {
    const v = sp instanceof URLSearchParams ? sp.get(k) : sp[k];
    return typeof v === "string" && v ? v : undefined;
  };
  const date = (k: string, end = false) => {
    const v = get(k);
    if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return undefined;
    return new Date(`${v}T${end ? "23:59:59.999" : "00:00:00"}+05:30`);
  };
  const sem = get("semester");
  return { from: date("from"), to: date("to", true), batch: get("batch"), department: get("department"), semester: sem ? Number(sem) : undefined, company: get("company") };
}

const pct = (x: number | null | undefined) => (x == null ? null : Math.round(x));
const d = (x: Date | null | undefined) => (x ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(x) : "");
const mean = (xs: (number | null)[]) => { const v = xs.filter((x): x is number => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };

/** Groups student rows by a key and summarises them. */
function summarise(rows: StudentRow[], key: (r: StudentRow) => string) {
  const m = new Map<string, StudentRow[]>();
  for (const r of rows) m.set(key(r), [...(m.get(key(r)) ?? []), r]);
  return [...m.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, rs]) => [
    k, rs.length, rs.filter((r) => r.status !== "Not started").length, rs.filter((r) => r.status === "Not started").length,
    mean(rs.map((r) => r.avgScore)), mean(rs.map((r) => r.easyAvg)), mean(rs.map((r) => r.intermediateAvg)), mean(rs.map((r) => r.hardAvg)),
    rs.reduce((s, r) => s + r.qualified, 0), rs.filter((r) => r.status === "Completed").length, rs.reduce((s, r) => s + r.certificates, 0),
    rs.filter((r) => r.status === "Needs attention" || r.status === "Lagging").length,
  ]);
}
const SUMMARY_COLS = ["Students", "Started", "Not started", "Avg score %", "Easy avg %", "Intermediate avg %", "Hard avg %", "Chapters qualified", "Completed training", "Certificates", "Need attention"];

/**
 * Builds a report. `scopeBatchIds` (for mentors) limits every report to those batches.
 */
export async function buildReport(type: ReportType, f: Filters, scopeBatchIds?: string[]): Promise<Report> {
  const batchFilter = f.batch ? (scopeBatchIds && !scopeBatchIds.includes(f.batch) ? { in: [] as string[] } : f.batch) : scopeBatchIds ? { in: scopeBatchIds } : undefined;
  const userWhere: Prisma.UserWhereInput = {
    ...(batchFilter ? { batchId: batchFilter } : {}),
    ...(f.department ? { department: f.department } : {}),
    ...(f.semester ? { semester: f.semester } : {}),
  };
  const range = { from: f.from, to: f.to };
  const attemptWhere: Prisma.AssessmentAttemptWhereInput = {
    status: { not: "IN_PROGRESS" },
    student: userWhere,
    ...(f.from || f.to ? { startedAt: { gte: f.from, lte: f.to } } : {}),
  };
  const parts = [f.from && `from ${d(f.from)}`, f.to && `to ${d(f.to)}`, f.department && `department ${f.department}`, f.semester && `semester ${f.semester}`].filter(Boolean);
  if (f.batch) parts.unshift(`batch ${(await db.batch.findUnique({ where: { id: f.batch } }))?.name ?? ""}`);
  const subtitle = `${parts.length ? parts.join(", ") : "All data"} · generated ${d(new Date())}`;
  const title = REPORT_TYPES[type];

  switch (type) {
    case "students": {
      const rows = await studentRows(userWhere, range);
      return { title, subtitle, columns: ["Name", "Register no.", "Email", "Department", "Sem", "Batch", "Group", "Assigned", "Qualified", "Completed", "Attempts", "Failed", "Avg %", "Easy %", "Intermediate %", "Hard %", "Learning hours", "Certificates", "Last active", "Status"],
        rows: rows.map((r) => [r.name, r.registerNo, r.email, r.department, r.semester, r.batch, r.group, r.assigned, r.qualified, r.completed, r.attempts, r.failed, r.avgScore, r.easyAvg, r.intermediateAvg, r.hardAvg, r.learningHours, r.certificates, d(r.lastActivity), r.status]) };
    }
    case "batches":
      return { title, subtitle, columns: ["Batch", ...SUMMARY_COLS], rows: summarise(await studentRows(userWhere, range), (r) => r.batch ?? "No batch") };
    case "departments":
      return { title, subtitle, columns: ["Department", ...SUMMARY_COLS], rows: summarise(await studentRows(userWhere, range), (r) => r.department ?? "Not set") };
    case "semesters":
      return { title, subtitle, columns: ["Semester", ...SUMMARY_COLS], rows: summarise(await studentRows(userWhere, range), (r) => (r.semester ? `S${r.semester}` : "Not set")) };
    case "mentors": {
      const rows = await studentRows(userWhere, range);
      const links = await db.batchMentor.findMany({ where: scopeBatchIds ? { batchId: { in: scopeBatchIds } } : {}, include: { mentor: { select: { name: true } } } });
      const groups = await db.group.findMany({ where: { mentorId: { not: null } }, select: { id: true, mentorId: true } });
      const keyed: { k: string; r: StudentRow }[] = [];
      for (const r of rows) {
        // A student counts for their group mentor if they have one, otherwise for every batch mentor.
        const gm = r.groupId ? groups.find((g) => g.id === r.groupId)?.mentorId : null;
        const names = gm ? links.filter((l) => l.mentorId === gm).map((l) => l.mentor.name).slice(0, 1) : links.filter((l) => l.batchId === r.batchId).map((l) => l.mentor.name);
        for (const n of names.length ? names : ["No mentor"]) keyed.push({ k: n, r });
      }
      const m = new Map<string, StudentRow[]>();
      for (const { k, r } of keyed) m.set(k, [...(m.get(k) ?? []), r]);
      const rowsOut = [...m.entries()].flatMap(([k, rs]) => summarise(rs, () => k));
      return { title, subtitle, columns: ["Mentor", ...SUMMARY_COLS], rows: rowsOut };
    }
    case "chapters": {
      const students = await db.user.findMany({ where: { role: "STUDENT", ...userWhere }, select: { id: true } });
      const perf = await chapterPerformance(students.map((s) => s.id));
      return { title, subtitle, columns: ["Chapter", "Students started", "Qualified", "Qualification rate %", "Average best score %"],
        rows: perf.map((c) => [c.title, c.started, c.qualified, c.started ? Math.round((c.qualified / c.started) * 100) : null, c.avg]) };
    }
    case "levels": {
      const g = await db.assessmentAttempt.groupBy({ by: ["chapterId", "level"], where: attemptWhere, _count: { _all: true }, _avg: { percentage: true } });
      const passed = await db.assessmentAttempt.groupBy({ by: ["chapterId", "level"], where: { ...attemptWhere, passed: true }, _count: { _all: true } });
      const chapters = await db.chapter.findMany({ where: { id: { in: [...new Set(g.map((x) => x.chapterId))] } }, select: { id: true, title: true } });
      const name = new Map(chapters.map((c) => [c.id, c.title]));
      const order = { EASY: 0, INTERMEDIATE: 1, HARD: 2 };
      return { title, subtitle, columns: ["Chapter", "Level", "Attempts", "Passed", "Failed", "Pass rate %", "Average score %"],
        rows: g.sort((a, b) => (name.get(a.chapterId) ?? "").localeCompare(name.get(b.chapterId) ?? "") || order[a.level] - order[b.level]).map((x) => {
          const p = passed.find((y) => y.chapterId === x.chapterId && y.level === x.level)?._count._all ?? 0;
          return [name.get(x.chapterId) ?? "", LEVEL_LABEL[x.level], x._count._all, p, x._count._all - p, Math.round((p / x._count._all) * 100), pct(x._avg.percentage)];
        }) };
    }
    case "certificates": {
      const certs = await db.certificate.findMany({
        where: { student: userWhere, ...(f.from || f.to ? { issuedAt: { gte: f.from, lte: f.to } } : {}) },
        orderBy: { issuedAt: "desc" },
        include: { student: { select: { name: true, registerNo: true, department: true, batch: { select: { name: true } } } } },
      });
      return { title, subtitle, columns: ["Student", "Register no.", "Department", "Batch", "Type", "Title", "Certificate no.", "Issued"],
        rows: certs.map((c) => [c.student.name, c.student.registerNo, c.student.department, c.student.batch?.name ?? null, c.type[0] + c.type.slice(1).toLowerCase(), c.title, c.serial, d(c.issuedAt)]) };
    }
    case "failed": {
      const a = await db.assessmentAttempt.findMany({
        where: { ...attemptWhere, passed: false }, orderBy: { submittedAt: "desc" }, take: 5000,
        include: { student: { select: { name: true, registerNo: true, batch: { select: { name: true } } } }, chapter: { select: { title: true } } },
      });
      return { title, subtitle, columns: ["Student", "Register no.", "Batch", "Chapter", "Level", "Score %", "Pass mark %", "Correct / total", "Date"],
        rows: a.map((x) => [x.student.name, x.student.registerNo, x.student.batch?.name ?? null, x.chapter.title, LEVEL_LABEL[x.level], x.percentage, x.passMark, `${x.correct}/${x.total}`, d(x.submittedAt)]) };
    }
    case "attention": {
      const rows = (await studentRows(userWhere, range)).filter((r) => r.status === "Needs attention" || r.status === "Lagging" || r.status === "Not started");
      const reason = (r: StudentRow) => r.status === "Not started" ? "Has not started training" : r.status === "Needs attention" ? `${r.failed} failed attempts` : "Far behind batch average";
      return { title, subtitle, columns: ["Name", "Register no.", "Batch", "Group", "Qualified", "Avg %", "Failed attempts", "Last active", "Reason"],
        rows: rows.map((r) => [r.name, r.registerNo, r.batch, r.group, `${r.qualified}/${r.assigned}`, r.avgScore, r.failed, d(r.lastActivity), reason(r)]) };
    }
    case "companies": {
      const companies = await db.company.findMany({ where: f.company ? { id: f.company } : {}, orderBy: { name: "asc" } });
      const qc = await db.questionCompany.findMany({ where: { companyId: { in: companies.map((c) => c.id) } } });
      const qComp = new Map<string, string[]>();
      for (const x of qc) qComp.set(x.questionId, [...(qComp.get(x.questionId) ?? []), x.companyId]);
      const attempts = await db.assessmentAttempt.findMany({ where: attemptWhere, select: { studentId: true, items: true, answers: true, student: { select: { name: true, registerNo: true, batch: { select: { name: true } } } } } });
      const stats = new Map<string, { name: string; reg: string | null; batch: string | null; per: Map<string, { c: number; t: number }> }>();
      for (const a of attempts) {
        const items = a.items as AttemptItem[], ans = a.answers as Answers;
        for (const it of items) {
          for (const cid of qComp.get(it.questionId) ?? []) {
            const s = stats.get(a.studentId) ?? { name: a.student.name, reg: a.student.registerNo, batch: a.student.batch?.name ?? null, per: new Map() };
            const e = s.per.get(cid) ?? { c: 0, t: 0 };
            e.t++; if (ans[it.questionId] === it.correctIndex) e.c++;
            s.per.set(cid, e); stats.set(a.studentId, s);
          }
        }
      }
      const level = (p: number, t: number) => (t < 5 ? "Not enough data" : p >= 75 ? "Ready" : p >= 60 ? "Nearly ready" : "Needs practice");
      const rows = [...stats.values()].flatMap((s) => companies.filter((c) => s.per.has(c.id)).map((c) => {
        const e = s.per.get(c.id)!; const p = Math.round((e.c / e.t) * 100);
        return [s.name, s.reg, s.batch, c.name, e.t, e.c, p, level(p, e.t)];
      }));
      return { title, subtitle: `${subtitle} · based on questions tagged to each company`, columns: ["Student", "Register no.", "Batch", "Company", "Questions attempted", "Correct", "Accuracy %", "Readiness"], rows };
    }
  }
}
