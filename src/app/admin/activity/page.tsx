import { db } from "@/lib/db";
import { requireSuper } from "@/lib/guards";
import { PageHeader, fmtDateTime } from "@/components/ui";

export const metadata = { title: "Activity Log" };

export default async function ActivityPage({ searchParams }: PageProps<"/admin/activity">) {
  await requireSuper();
  const q = (await searchParams).q;
  const action = typeof q === "string" ? q.trim() : "";
  const logs = await db.activityLog.findMany({
    where: action ? { action: { contains: action } } : {},
    orderBy: { createdAt: "desc" },
    take: 300,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <>
      <PageHeader title="Activity Log" subtitle="Latest 300 events" />
      <form className="mb-4 flex gap-2"><input name="q" defaultValue={action} placeholder="Filter by action, e.g. login" className="input max-w-xs" /><button className="btn-secondary">Filter</button></form>
      <div className="card overflow-x-auto p-0">
        <table className="table">
          <thead><tr><th>When</th><th>User</th><th>Action</th><th>Details</th><th>IP</th></tr></thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="whitespace-nowrap">{fmtDateTime(l.createdAt)}</td>
                <td>{l.user ? `${l.user.name}` : <span className="text-slate-400">—</span>}</td>
                <td className="font-mono text-xs">{l.action}</td>
                <td className="max-w-md truncate font-mono text-xs text-slate-500">{l.details ? JSON.stringify(l.details) : ""}</td>
                <td className="text-xs text-slate-500">{l.ip ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
