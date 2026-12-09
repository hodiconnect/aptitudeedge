import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, Badge, fmtDate } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import {
  saveBatchAction, archiveBatchAction, setBatchMentorsAction, assignProgrammeAction, unassignProgrammeAction,
  saveGroupAction, deleteGroupAction, setStudentGroupAction,
} from "../../actions";
import { BatchFields } from "../BatchFields";

export default async function BatchDetail({ params }: PageProps<"/admin/batches/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const b = await db.batch.findUnique({
    where: { id },
    include: {
      mentors: true,
      programmes: { include: { programme: true } },
      groups: { orderBy: { name: "asc" }, include: { mentor: { select: { name: true } }, _count: { select: { students: true } } } },
      students: { orderBy: { name: "asc" }, select: { id: true, name: true, registerNo: true, groupId: true, isActive: true } },
    },
  });
  if (!b) notFound();
  const [years, mentors, programmes] = await Promise.all([
    db.academicYear.findMany({ orderBy: { name: "desc" } }),
    db.user.findMany({ where: { role: "MENTOR", isActive: true }, orderBy: { name: "asc" } }),
    db.programme.findMany({ where: { isActive: true }, orderBy: { name: "asc" } }),
  ]);
  const mentorIds = new Set(b.mentors.map((m) => m.mentorId));

  return (
    <>
      <Link href="/admin/batches" className="text-sm text-brand hover:underline">← Batches</Link>
      <PageHeader title={b.name} subtitle={`${b.students.length}/${b.maxStrength} students`}
        actions={<form action={archiveBatchAction}><input type="hidden" name="id" value={b.id} /><button className="btn-secondary">{b.archived ? "Restore batch" : "Archive batch"}</button></form>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="h2 mb-3">Batch details</h2>
          <ActionForm action={saveBatchAction} className="grid gap-3 sm:grid-cols-2"><BatchFields b={b} years={years} /></ActionForm>
        </div>
        <div className="space-y-6">
          <div className="card">
            <h2 className="h2 mb-3">Training programmes</h2>
            <ul className="mb-3 space-y-2 text-sm">
              {b.programmes.map((p) => (
                <li key={p.programmeId} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 p-2">
                  <span>{p.programme.name}<span className="text-slate-500"> · deadline {fmtDate(p.deadline)}</span></span>
                  <form action={unassignProgrammeAction}><input type="hidden" name="batchId" value={b.id} /><input type="hidden" name="programmeId" value={p.programmeId} /><button className="text-xs text-red-600 hover:underline">Remove</button></form>
                </li>
              ))}
              {b.programmes.length === 0 && <li className="text-slate-500">No programme assigned. Students will see no chapters until one is assigned.</li>}
            </ul>
            <form action={assignProgrammeAction} className="flex flex-wrap items-end gap-2">
              <input type="hidden" name="batchId" value={b.id} />
              <div className="min-w-48 flex-1"><label className="label">Programme</label><select name="programmeId" className="input">{programmes.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
              <div><label className="label">Completion deadline</label><input type="date" name="deadline" className="input" /></div>
              <button className="btn-primary">Assign / update</button>
            </form>
          </div>
          <div className="card">
            <h2 className="h2 mb-3">Batch mentors</h2>
            <form action={setBatchMentorsAction} className="space-y-2">
              <input type="hidden" name="batchId" value={b.id} />
              <div className="max-h-48 space-y-1 overflow-auto">
                {mentors.map((m) => (
                  <label key={m.id} className="flex items-center gap-2 text-sm"><input type="checkbox" name="mentorIds" value={m.id} defaultChecked={mentorIds.has(m.id)} />{m.name} <span className="text-slate-400">{m.email}</span></label>
                ))}
                {mentors.length === 0 && <p className="text-sm text-slate-500">No mentors yet. Add them under Staff & Admins.</p>}
              </div>
              <button className="btn-primary">Save mentors</button>
            </form>
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <h2 className="h2 mb-3">Groups</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {b.groups.map((g) => (
            <div key={g.id} className="rounded-xl border border-slate-200 p-3">
              <ActionForm action={saveGroupAction} className="space-y-2" submit="Save group">
                <input type="hidden" name="batchId" value={b.id} /><input type="hidden" name="id" value={g.id} />
                <input name="name" defaultValue={g.name} className="input" />
                <div className="flex gap-2">
                  <input name="maxSize" type="number" min={1} defaultValue={g.maxSize} className="input w-24" title="Group size" />
                  <select name="mentorId" defaultValue={g.mentorId ?? ""} className="input"><option value="">No mentor</option>{mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
                </div>
                <p className="text-xs text-slate-500">{g._count.students}/{g.maxSize} students</p>
              </ActionForm>
              <form action={deleteGroupAction} className="mt-2"><input type="hidden" name="id" value={g.id} /><button className="text-xs text-red-600 hover:underline">Delete group</button></form>
            </div>
          ))}
          <div className="rounded-xl border border-dashed border-slate-300 p-3">
            <ActionForm action={saveGroupAction} submit="Add group" className="space-y-2" resetOnSuccess>
              <input type="hidden" name="batchId" value={b.id} />
              <input name="name" placeholder="Group name" className="input" required />
              <div className="flex gap-2">
                <input name="maxSize" type="number" min={1} defaultValue={20} className="input w-24" />
                <select name="mentorId" className="input"><option value="">No mentor</option>{mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
              </div>
            </ActionForm>
          </div>
        </div>
      </div>

      <div className="card mt-6 overflow-x-auto">
        <h2 className="h2 mb-3">Students in this batch</h2>
        <table className="table">
          <thead><tr><th>Name</th><th>Register no.</th><th>Group</th><th>Status</th></tr></thead>
          <tbody>
            {b.students.map((s) => (
              <tr key={s.id}>
                <td><Link className="text-brand hover:underline" href={`/admin/students/${s.id}`}>{s.name}</Link></td>
                <td>{s.registerNo ?? "—"}</td>
                <td>
                  <form action={setStudentGroupAction} className="flex gap-2">
                    <input type="hidden" name="studentId" value={s.id} />
                    <select name="groupId" defaultValue={s.groupId ?? ""} className="input py-1"><option value="">—</option>{b.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select>
                    <button className="btn-secondary py-1">Set</button>
                  </form>
                </td>
                <td>{s.isActive ? <Badge color="green">Active</Badge> : <Badge color="red">Inactive</Badge>}</td>
              </tr>
            ))}
            {b.students.length === 0 && <tr><td colSpan={4} className="text-slate-500">No students. Add them from Students (choose this batch) or import a file.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
