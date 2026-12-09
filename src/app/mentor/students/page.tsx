import { requireUser } from "@/lib/auth";
import { mentorBatchIds } from "@/lib/mentor";
import { studentRows } from "@/lib/cohort";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/ui";
import { StudentTable, rank } from "../StudentTable";

export const metadata = { title: "My Students" };
const FILTERS = ["Not started", "Lagging", "Needs attention", "On track", "Completed"];

export default async function MentorStudents({ searchParams }: PageProps<"/mentor/students">) {
  const me = await requireUser(["MENTOR"]);
  const sp = await searchParams;
  const batchIds = await mentorBatchIds(me.id);
  const batch = typeof sp.batch === "string" && batchIds.includes(sp.batch) ? sp.batch : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const q = typeof sp.q === "string" ? sp.q.trim().toLowerCase() : "";
  const batches = await db.batch.findMany({ where: { id: { in: batchIds } }, orderBy: { name: "asc" } });
  let rows = await studentRows({ batchId: batch ? batch : { in: batchIds } });
  if (status) rows = rows.filter((r) => r.status === status);
  if (q) rows = rows.filter((r) => r.name.toLowerCase().includes(q) || (r.registerNo ?? "").toLowerCase().includes(q));
  return (
    <>
      <PageHeader title="My Students" subtitle={`${rows.length} student(s)`}
        actions={<a className="btn-secondary" href={`/reports/export?type=students${batch ? `&batch=${batch}` : ""}&format=xlsx`}>Export (Excel)</a>} />
      <form className="card mb-4 grid gap-3 sm:grid-cols-4">
        <input name="q" defaultValue={q} placeholder="Search name or register no." className="input" />
        <select name="batch" defaultValue={batch} className="input"><option value="">All my batches</option>{batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select>
        <select name="status" defaultValue={status} className="input"><option value="">Any status</option>{FILTERS.map((f) => <option key={f}>{f}</option>)}</select>
        <button className="btn-secondary">Filter</button>
      </form>
      <div className="card p-0"><StudentTable rows={rank(rows)} base="/mentor/students" /></div>
    </>
  );
}
