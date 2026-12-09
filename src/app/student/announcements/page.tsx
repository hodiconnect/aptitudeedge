import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { PageHeader, Empty, fmtDateTime } from "@/components/ui";

export const metadata = { title: "Announcements" };

export default async function StudentAnnouncements() {
  const user = await requireUser(["STUDENT"]);
  const list = await db.announcement.findMany({
    where: {
      OR: [
        { batchId: null, groupId: null },
        ...(user.batchId ? [{ batchId: user.batchId, groupId: null }] : []),
        ...(user.groupId ? [{ groupId: user.groupId }] : []),
      ],
    },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { author: { select: { name: true } } },
  });
  return (
    <>
      <PageHeader title="Announcements" />
      {list.length === 0 ? <Empty>No announcements yet.</Empty> : (
        <div className="space-y-3">{list.map((a) => (
          <div key={a.id} className="card">
            <div className="font-semibold text-navy">{a.title}</div>
            <div className="text-xs text-slate-500">{a.author.name} · {fmtDateTime(a.createdAt)}</div>
            <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{a.body}</p>
          </div>
        ))}</div>
      )}
    </>
  );
}
