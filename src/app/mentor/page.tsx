import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { mentorBatchIds } from "@/lib/mentor";
import { studentRows, chapterPerformance } from "@/lib/cohort";
import { db } from "@/lib/db";
import { Stat, PageHeader, Empty, Progress } from "@/components/ui";
import { StudentTable, rank } from "./StudentTable";

export const metadata = { title: "Mentor Dashboard" };

export default async function MentorDashboard({ searchParams }: PageProps<"/mentor">) {
  const me = await requireUser(["MENTOR"]);
  const batchIds = await mentorBatchIds(me.id);
  if (!batchIds.length) return (<><PageHeader title="Mentor Dashboard" /><Empty>The placement cell has not assigned you a batch yet.</Empty></>);
  const batches = await db.batch.findMany({ where: { id: { in: batchIds } }, orderBy: { name: "asc" } });
  const sel = (await searchParams).batch;
  const focus = typeof sel === "string" && batchIds.includes(sel) ? sel : batches[0].id;

  const all = await studentRows({ batchId: { in: batchIds }, isActive: true });
  const rows = all.filter((r) => r.batchId === focus);
  const chapters = await chapterPerformance(rows.map((r) => r.id));
  const avg = (rs: typeof rows) => { const v = rs.map((r) => r.avgScore).filter((x): x is number => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const n = (st: string) => rows.filter((r) => r.status === st).length;
  const batchAvg = avg(rows);

  return (
    <>
      <PageHeader title="Mentor Dashboard" subtitle={`You mentor ${all.length} student(s) in ${batches.length} batch(es).`}
        actions={batches.length > 1 && (
          <form className="flex gap-2"><select name="batch" defaultValue={focus} className="input">{batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select><button className="btn-secondary">Show</button></form>
        )} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Assigned students" value={rows.length} />
        <Stat label="Active (started)" value={rows.length - n("Not started")} />
        <Stat label="Yet to start" value={n("Not started")} tone="warn" />
        <Stat label="Completed training" value={n("Completed")} tone="good" />
        <Stat label="Certified (programme)" value={rows.filter((r) => r.programmeCertified).length} tone="good" />
        <Stat label="Requiring attention" value={n("Needs attention") + n("Lagging")} tone="bad" hint={`${n("Needs attention")} repeated failures · ${n("Lagging")} lagging`} />
        <Stat label="Batch average score" value={batchAvg == null ? "—" : `${batchAvg}%`} />
        <Stat label="Chapters qualified" value={rows.reduce((s, r) => s + r.qualified, 0)} hint="across the batch" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="h2 mb-3">Chapter-wise performance</h2>
          {chapters.length === 0 ? <p className="text-sm text-slate-500">No chapter activity yet.</p> : (
            <div className="space-y-3">
              {chapters.map((c) => (
                <div key={c.id}>
                  <div className="mb-1 flex justify-between text-sm"><span>{c.title}</span><span className="text-slate-500">avg {c.avg ?? "—"}% · {c.qualified}/{c.started} qualified</span></div>
                  <Progress value={c.avg ?? 0} />
                </div>
              ))}
            </div>
          )}
        </div>
        {batches.length > 1 && (
          <div className="card">
            <h2 className="h2 mb-3">Batch comparison</h2>
            <table className="table">
              <thead><tr><th>Batch</th><th>Students</th><th>Avg score</th><th>Qualified / student</th><th>Not started</th></tr></thead>
              <tbody>{batches.map((b) => {
                const rs = all.filter((r) => r.batchId === b.id);
                const a = avg(rs);
                return <tr key={b.id}><td><Link className="text-brand hover:underline" href={`/mentor?batch=${b.id}`}>{b.name}</Link></td><td>{rs.length}</td><td>{a == null ? "—" : `${a}%`}</td>
                  <td>{rs.length ? (rs.reduce((s, r) => s + r.qualified, 0) / rs.length).toFixed(1) : "—"}</td><td>{rs.filter((r) => r.status === "Not started").length}</td></tr>;
              })}</tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="h2">Ranking within the batch</h2>
          <a className="btn-secondary" href={`/reports/export?type=students&batch=${focus}&format=xlsx`}>Export progress (Excel)</a>
        </div>
        <StudentTable rows={rank(rows)} base="/mentor/students" ranked />
      </div>
    </>
  );
}
