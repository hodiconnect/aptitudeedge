import { db } from "@/lib/db";
import { studentStats } from "@/lib/progress";
import { LEVEL_LABEL } from "@/lib/content-types";
import { Badge, Stat, Progress, fmtDateTime } from "./ui";

/** Read-only progress report for one student (used by admins and mentors). */
export async function StudentReport({ studentId }: { studentId: string }) {
  const [stats, attempts] = await Promise.all([
    studentStats(studentId),
    db.assessmentAttempt.findMany({ where: { studentId }, orderBy: { startedAt: "desc" }, include: { chapter: { select: { title: true } } } }),
  ]);
  const chapters = stats.programmes.flatMap((p) => p.phases.flatMap((ph) => ph.chapters));
  const pct = (x?: number | null) => (x != null ? `${Math.round(x)}%` : "—");
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <Stat label="Chapters completed" value={`${stats.completed}/${stats.totalChapters}`} />
        <Stat label="Qualified" value={stats.qualified} tone="good" />
        <Stat label="Accuracy" value={stats.overallAccuracy == null ? "—" : `${stats.overallAccuracy}%`} />
        <Stat label="Learning hours" value={stats.learningHours} />
        <Stat label="Certificates" value={stats.certificates} />
        <Stat label="Easy average" value={stats.easy.avg == null ? "—" : `${stats.easy.avg}%`} hint={`${stats.easy.passed}/${stats.easy.attempts} passed`} />
        <Stat label="Intermediate average" value={stats.intermediate.avg == null ? "—" : `${stats.intermediate.avg}%`} hint={`${stats.intermediate.passed}/${stats.intermediate.attempts} passed`} />
        <Stat label="Hard average" value={stats.hard.avg == null ? "—" : `${stats.hard.avg}%`} hint={`${stats.hard.passed}/${stats.hard.attempts} passed`} />
        <Stat label="Readiness" value={<Badge color={stats.readiness.color}>{stats.readiness.label}</Badge>} />
      </div>
      <div className="card mt-6 overflow-x-auto">
        <h2 className="h2 mb-3">Chapter progress</h2>
        <table className="table">
          <thead><tr><th>Chapter</th><th className="w-40">Progress</th><th>Easy</th><th>Intermediate</th><th>Hard</th><th>Status</th></tr></thead>
          <tbody>
            {chapters.filter((c) => c.progress).map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td><td><Progress value={c.percent} /></td>
                <td>{pct(c.progress?.bestEasy)}</td><td>{pct(c.progress?.bestIntermediate)}</td><td>{pct(c.progress?.bestHard)}</td>
                <td>{c.progress?.completedAt ? <Badge color="green">Completed</Badge> : c.progress?.qualified ? <Badge color="blue">Qualified</Badge> : <Badge>In progress</Badge>}</td>
              </tr>
            ))}
            {!chapters.some((c) => c.progress) && <tr><td colSpan={6} className="text-slate-500">Not started any chapter yet.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="card mt-6 overflow-x-auto">
        <h2 className="h2 mb-3">All assessment attempts</h2>
        <table className="table">
          <thead><tr><th>Date</th><th>Chapter</th><th>Level</th><th>Score</th><th>Result</th></tr></thead>
          <tbody>
            {attempts.map((a) => (
              <tr key={a.id}><td className="whitespace-nowrap">{fmtDateTime(a.startedAt)}</td><td>{a.chapter.title}</td><td>{LEVEL_LABEL[a.level]}</td>
                <td>{a.percentage != null ? `${a.percentage}% (${a.correct}/${a.total})` : "—"}</td>
                <td>{a.status === "IN_PROGRESS" ? <Badge color="blue">In progress</Badge> : a.passed ? <Badge color="green">Pass</Badge> : <Badge color="red">Fail</Badge>}</td></tr>
            ))}
            {attempts.length === 0 && <tr><td colSpan={5} className="text-slate-500">No attempts.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
