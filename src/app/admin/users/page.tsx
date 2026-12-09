import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { ROLE_LABEL } from "@/lib/auth";
import { PageHeader, Badge, fmtDateTime } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { createStaffAction, toggleActiveAction, changeRoleAction, resetPasswordAction } from "../actions";

export const metadata = { title: "Staff & Admins" };

export default async function UsersPage() {
  const me = await requireAdmin();
  const isSuper = me.role === "SUPER_ADMIN";
  const staff = await db.user.findMany({
    where: { role: { in: isSuper ? ["SUPER_ADMIN", "PLACEMENT_ADMIN", "MENTOR"] : ["MENTOR"] } },
    orderBy: [{ role: "asc" }, { name: "asc" }],
    include: { _count: { select: { mentorOfBatches: true, mentorOfGroups: true } } },
  });
  return (
    <>
      <PageHeader title="Staff & Admins" subtitle={isSuper ? "Super Admins can create any staff role." : "Placement Admins can create faculty mentors."} />
      <details className="card mb-6" open={staff.length < 2}>
        <summary className="h2 cursor-pointer">Create staff account</summary>
        <ActionForm action={createStaffAction} submit="Create account" className="mt-4 grid gap-3 sm:grid-cols-2" resetOnSuccess>
          <div><label className="label">Full name *</label><input name="name" className="input" required /></div>
          <div><label className="label">Email *</label><input name="email" type="email" className="input" required /></div>
          <div><label className="label">Role</label>
            <select name="role" className="input">
              <option value="MENTOR">Faculty Mentor</option>
              {isSuper && <option value="PLACEMENT_ADMIN">Placement Admin</option>}
              {isSuper && <option value="SUPER_ADMIN">Super Admin</option>}
            </select></div>
          <div><label className="label">Department</label><input name="department" className="input" /></div>
        </ActionForm>
      </details>
      <div className="card overflow-x-auto p-0">
        <table className="table">
          <thead><tr><th>Name</th><th>Role</th><th>Assignments</th><th>Last sign-in</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {staff.map((u) => (
              <tr key={u.id}>
                <td className="font-medium">{u.name}<div className="text-xs font-normal text-slate-500">{u.email}</div></td>
                <td>
                  {isSuper && u.id !== me.id ? (
                    <form action={changeRoleAction} className="flex gap-1">
                      <input type="hidden" name="id" value={u.id} />
                      <select name="role" defaultValue={u.role} className="input py-1">
                        <option value="MENTOR">Faculty Mentor</option><option value="PLACEMENT_ADMIN">Placement Admin</option><option value="SUPER_ADMIN">Super Admin</option>
                      </select>
                      <button className="btn-secondary py-1">Set</button>
                    </form>
                  ) : ROLE_LABEL[u.role]}
                </td>
                <td className="text-sm">{u.role === "MENTOR" ? `${u._count.mentorOfBatches} batch(es), ${u._count.mentorOfGroups} group(s)` : "—"}</td>
                <td className="whitespace-nowrap text-sm">{fmtDateTime(u.lastLoginAt)}</td>
                <td>{u.isActive ? <Badge color="green">Active</Badge> : <Badge color="red">Inactive</Badge>}</td>
                <td className="space-y-1">
                  {u.id !== me.id && (
                    <>
                      <form action={toggleActiveAction}><input type="hidden" name="id" value={u.id} /><button className="text-sm text-slate-600 hover:underline">{u.isActive ? "Deactivate" : "Activate"}</button></form>
                      <ActionForm action={resetPasswordAction} submit="Reset password" className="space-y-1"><input type="hidden" name="id" value={u.id} /></ActionForm>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
