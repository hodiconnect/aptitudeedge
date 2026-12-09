import { db } from "@/lib/db";
import { ActionForm } from "./ActionForm";
import { Badge, Empty, fmtDateTime } from "./ui";
import { postAnnouncementAction, deleteAnnouncementAction } from "@/app/mentor/actions";
import type { Prisma } from "@/generated/prisma/client";

export async function AnnouncementsPanel({ batchIds, allowAll, userId, canDeleteAny }: { batchIds: string[] | null; allowAll: boolean; userId: string; canDeleteAny: boolean }) {
  const batchWhere: Prisma.BatchWhereInput = { archived: false, ...(batchIds ? { id: { in: batchIds } } : {}) };
  const [batches, list] = await Promise.all([
    db.batch.findMany({ where: batchWhere, orderBy: { name: "asc" }, include: { groups: { orderBy: { name: "asc" } } } }),
    db.announcement.findMany({
      where: batchIds ? { batchId: { in: batchIds } } : {},
      orderBy: { createdAt: "desc" }, take: 100,
      include: { author: { select: { name: true } }, batch: { select: { name: true } }, group: { select: { name: true } } },
    }),
  ]);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="card h-fit">
        <h2 className="h2 mb-3">New announcement</h2>
        <ActionForm action={postAnnouncementAction} submit="Post announcement" resetOnSuccess>
          <div><label className="label">Send to</label>
            <select name="target" className="input" required>
              {allowAll && <option value="all">All students</option>}
              {batches.map((b) => (
                <optgroup key={b.id} label={b.name}>
                  <option value={`batch:${b.id}`}>Whole batch: {b.name}</option>
                  {b.groups.map((g) => <option key={g.id} value={`group:${g.id}`}>Group: {g.name}</option>)}
                </optgroup>
              ))}
            </select></div>
          <div><label className="label">Title</label><input name="title" className="input" required maxLength={200} /></div>
          <div><label className="label">Message / academic instructions</label><textarea name="body" className="input" rows={6} required maxLength={5000} /></div>
        </ActionForm>
      </div>
      <div className="space-y-3">
        {list.length === 0 && <Empty>No announcements yet.</Empty>}
        {list.map((a) => (
          <div key={a.id} className="card">
            <div className="flex items-start justify-between gap-2">
              <div className="font-semibold text-navy">{a.title}</div>
              <Badge color="blue">{a.group ? `Group: ${a.group.name}` : a.batch ? a.batch.name : "All students"}</Badge>
            </div>
            <div className="text-xs text-slate-500">{a.author.name} · {fmtDateTime(a.createdAt)}</div>
            <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{a.body}</p>
            {(canDeleteAny || a.authorId === userId) && (
              <form action={deleteAnnouncementAction} className="mt-2"><input type="hidden" name="id" value={a.id} /><button className="text-xs text-red-600 hover:underline">Delete</button></form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
