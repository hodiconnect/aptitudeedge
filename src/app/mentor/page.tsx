import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Stat, PageHeader, Badge, Empty } from "@/components/ui";

export const metadata = { title: "Mentor Dashboard" };

export default async function MentorDashboard() {
  const me = await requireUser(["MENTOR"]);
  const batches = await db.batch.findMany({
    where: { archived: false, mentors: { some: { mentorId: me.id } } },
    include: { students: { where: { isActive: true }, select: { id: true, name: true, registerNo: true } } },
  });
  const ids = batches.flatMap((b) => b.students.map((s) => s.id));
  const [progress, attempts] = await Promise.all([
    db.chapterProgress.groupBy({ by: ["studentId"], where: { studentId: { in: ids } }, _count: { _all: true }, _sum: { timeSpentSec: true } }),
    db.assessmentAttempt.groupBy({ by: ["studentId", "passed"], where: { studentId: { in: ids }, status: { not: "IN_PROGRESS" } }, _count: { _all: true }, _avg: { percentage: true } }),
  ]);
  const qualified = await db.chapterProgress.groupBy({ by: ["studentId"], where: { studentId: { in: ids }, qualified: true }, _count: { _all: true } });
  const started = new Set(progress.map((p) => p.studentId));
  const qMap = new Map(qualified.map((q) => [q.studentId, q._count._all]));
  const fails = new Map(attempts.filter((a) => a.passed === false).map((a) => [a.studentId, a._count._all]));
  const allAvg = attempts.length ? attempts.reduce((s, a) => s + (a._avg.percentage ?? 0) * a._count._all, 0) / attempts.reduce((s, a) => s + a._count._all, 0) : null;

  return (
    <>
      <PageHeader title="Mentor Dashboard" subtitle={batches.map((b) => b.name).join(", ") || "No batches assigned yet"} />
      {batches.length === 0 ? <Empty>The placement cell has not assigned you a batch yet.</Empty> : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Stat label="Assigned students" value={ids.length} />
            <Stat label="Yet to start" value={ids.filter((i) => !started.has(i)).length} tone="warn" />
            <Stat label="Repeated failures" value={[...fails.values()].filter((n) => n >= 3).length} tone="bad" hint="3 or more failed attempts" />
            <Stat label="Batch average" value={allAvg == null ? "—" : `${Math.round(allAvg)}%`} />
          </div>
          {batches.map((b) => (
            <div key={b.id} className="card mt-6 overflow-x-auto">
              <h2 className="h2 mb-3">{b.name}</h2>
              <table className="table">
                <thead><tr><th>Student</th><th>Register no.</th><th>Chapters qualified</th><th>Failed attempts</th><th>Status</th></tr></thead>
                <tbody>
                  {b.students.sort((x, y) => (qMap.get(y.id) ?? 0) - (qMap.get(x.id) ?? 0)).map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td><td>{s.registerNo ?? "—"}</td><td>{qMap.get(s.id) ?? 0}</td><td>{fails.get(s.id) ?? 0}</td>
                      <td>{!started.has(s.id) ? <Badge color="amber">Not started</Badge> : (fails.get(s.id) ?? 0) >= 3 ? <Badge color="red">Needs attention</Badge> : <Badge color="green">Active</Badge>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <p className="mt-6 text-sm text-slate-500">Detailed student views, remarks, announcements and exports are coming in the next update.</p>
        </>
      )}
    </>
  );
}
