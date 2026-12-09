import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, Badge } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { createStudentAction, importStudentsAction, toggleActiveAction } from "../actions";
import type { Prisma } from "@/generated/prisma/client";

export const metadata = { title: "Students" };

export default async function StudentsPage({ searchParams }: PageProps<"/admin/students">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const batch = typeof sp.batch === "string" ? sp.batch : "";
  const dept = typeof sp.dept === "string" ? sp.dept : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const where: Prisma.UserWhereInput = {
    role: "STUDENT",
    ...(q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { registerNo: { contains: q, mode: "insensitive" } }] } : {}),
    ...(batch === "none" ? { batchId: null } : batch ? { batchId: batch } : {}),
    ...(dept ? { department: dept } : {}),
    ...(status === "active" ? { isActive: true } : status === "inactive" ? { isActive: false } : {}),
  };
  const [students, total, batches, depts] = await Promise.all([
    db.user.findMany({ where, orderBy: { name: "asc" }, take: 200, include: { batch: { select: { name: true } }, group: { select: { name: true } } } }),
    db.user.count({ where }),
    db.batch.findMany({ where: { archived: false }, orderBy: { name: "asc" } }),
    db.user.findMany({ where: { role: "STUDENT", department: { not: null } }, distinct: ["department"], select: { department: true } }),
  ]);

  const batchSelect = (
    <select name="batchId" className="input" defaultValue="">
      <option value="">— No batch —</option>
      {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
    </select>
  );

  return (
    <>
      <PageHeader title="Students" subtitle={`${total} matching student(s)`} />
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <details className="card">
          <summary className="h2 cursor-pointer">Add a student</summary>
          <ActionForm action={createStudentAction} submit="Add student" className="mt-4 grid gap-3 sm:grid-cols-2" resetOnSuccess>
            <div><label className="label">Full name *</label><input name="name" className="input" required /></div>
            <div><label className="label">Email *</label><input name="email" type="email" className="input" required /></div>
            <div><label className="label">Register number</label><input name="registerNo" className="input" /></div>
            <div><label className="label">Department</label><input name="department" className="input" placeholder="e.g. CSE" /></div>
            <div><label className="label">Semester</label><input name="semester" type="number" min={1} max={8} className="input" /></div>
            <div><label className="label">Phone</label><input name="phone" className="input" /></div>
            <div className="sm:col-span-2"><label className="label">Batch</label>{batchSelect}</div>
          </ActionForm>
        </details>
        <details className="card">
          <summary className="h2 cursor-pointer">Import from Excel / CSV</summary>
          <p className="mt-3 text-sm text-slate-600">
            Columns: <code>name, email, registerNo, department, semester, phone, batch</code> (batch is optional and must match an existing batch name).{" "}
            <a className="text-brand underline" href="/templates/students-template.csv" download>Download template</a>
          </p>
          <ActionForm action={importStudentsAction} submit="Import students" className="mt-3 space-y-3">
            <input name="file" type="file" accept=".csv,.xlsx" className="input" required />
            <div><label className="label">Default batch for rows without one</label>{batchSelect}</div>
          </ActionForm>
        </details>
      </div>

      <form className="card mb-4 grid gap-3 sm:grid-cols-5">
        <input name="q" defaultValue={q} placeholder="Search name, email, register no." className="input sm:col-span-2" />
        <select name="batch" defaultValue={batch} className="input">
          <option value="">All batches</option><option value="none">Not in a batch</option>
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <select name="dept" defaultValue={dept} className="input">
          <option value="">All departments</option>
          {depts.map((d) => <option key={d.department} value={d.department!}>{d.department}</option>)}
        </select>
        <div className="flex gap-2">
          <select name="status" defaultValue={status} className="input"><option value="">Any status</option><option value="active">Active</option><option value="inactive">Inactive</option></select>
          <button className="btn-secondary">Filter</button>
        </div>
      </form>

      <div className="card overflow-x-auto p-0">
        <table className="table">
          <thead><tr><th>Name</th><th>Register no.</th><th>Dept / Sem</th><th>Batch / Group</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td><Link href={`/admin/students/${s.id}`} className="font-medium text-brand hover:underline">{s.name}</Link><div className="text-xs text-slate-500">{s.email}</div></td>
                <td>{s.registerNo ?? "—"}</td>
                <td>{s.department ?? "—"}{s.semester ? ` / S${s.semester}` : ""}</td>
                <td>{s.batch?.name ?? <span className="text-slate-400">None</span>}{s.group && <div className="text-xs text-slate-500">{s.group.name}</div>}</td>
                <td>{s.isActive ? <Badge color="green">Active</Badge> : <Badge color="red">Inactive</Badge>}{s.mustChangePassword && <div className="mt-1"><Badge color="amber">Not signed in yet</Badge></div>}</td>
                <td><form action={toggleActiveAction}><input type="hidden" name="id" value={s.id} /><button className="text-sm text-slate-600 hover:underline">{s.isActive ? "Deactivate" : "Activate"}</button></form></td>
              </tr>
            ))}
            {students.length === 0 && <tr><td colSpan={6} className="text-slate-500">No students found.</td></tr>}
          </tbody>
        </table>
        {total > students.length && <p className="p-3 text-xs text-slate-500">Showing the first {students.length}. Narrow the search to see others.</p>}
      </div>
    </>
  );
}
