import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, fmtDateTime } from "@/components/ui";
import { StudentReport } from "@/components/StudentReport";
import { ActionForm } from "@/components/ActionForm";
import { updateStudentAction, resetPasswordAction } from "../../actions";

export default async function StudentDetail({ params }: PageProps<"/admin/students/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const s = await db.user.findUnique({ where: { id } });
  if (!s || s.role !== "STUDENT") notFound();
  const [batches, groups, remarks] = await Promise.all([
    db.batch.findMany({ where: { OR: [{ archived: false }, { id: s.batchId ?? "" }] }, orderBy: { name: "asc" } }),
    db.group.findMany({ where: { batchId: s.batchId ?? "" }, orderBy: { name: "asc" } }),
    db.mentorRemark.findMany({ where: { studentId: id }, orderBy: { createdAt: "desc" }, include: { mentor: { select: { name: true } } } }),
  ]);

  return (
    <>
      <Link href="/admin/students" className="text-sm text-brand hover:underline">← Students</Link>
      <PageHeader title={s.name} subtitle={`${s.email}${s.registerNo ? ` · ${s.registerNo}` : ""}`} />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="h2 mb-3">Profile and batch</h2>
          <ActionForm action={updateStudentAction} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="id" value={s.id} />
            <div><label className="label">Name</label><input name="name" defaultValue={s.name} className="input" required /></div>
            <div><label className="label">Email</label><input name="email" type="email" defaultValue={s.email} className="input" required /></div>
            <div><label className="label">Register no.</label><input name="registerNo" defaultValue={s.registerNo ?? ""} className="input" /></div>
            <div><label className="label">Department</label><input name="department" defaultValue={s.department ?? ""} className="input" /></div>
            <div><label className="label">Semester</label><input name="semester" type="number" min={1} max={8} defaultValue={s.semester ?? ""} className="input" /></div>
            <div><label className="label">Phone</label><input name="phone" defaultValue={s.phone ?? ""} className="input" /></div>
            <div><label className="label">Batch (transfer)</label>
              <select name="batchId" defaultValue={s.batchId ?? ""} className="input"><option value="">— None —</option>{batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
            <div><label className="label">Group</label>
              <select name="groupId" defaultValue={s.groupId ?? ""} className="input"><option value="">— None —</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select>
              <p className="mt-1 text-xs text-slate-500">After a batch transfer, save once, then pick a group of the new batch.</p></div>
          </ActionForm>
        </div>
        <div className="space-y-6">
          <div className="card">
            <h2 className="h2 mb-2">Account</h2>
            <p className="text-sm text-slate-600">Status: {s.isActive ? "Active" : "Inactive"} · Last sign-in {fmtDateTime(s.lastLoginAt)}</p>
            <ActionForm action={resetPasswordAction} submit="Reset password" className="mt-3 space-y-2"><input type="hidden" name="id" value={s.id} /></ActionForm>
          </div>
          <div className="card">
            <h2 className="h2 mb-2">Mentor remarks</h2>
            {remarks.length ? <ul className="space-y-2 text-sm">{remarks.map((r) => <li key={r.id}><span className="text-slate-500">{fmtDateTime(r.createdAt)} · {r.mentor.name}:</span> {r.text}</li>)}</ul> : <p className="text-sm text-slate-500">No remarks yet.</p>}
          </div>
        </div>
      </div>

      <div className="mt-6"><StudentReport studentId={s.id} /></div>
    </>
  );
}
