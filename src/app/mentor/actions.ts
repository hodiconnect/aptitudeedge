"use server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser, logActivity, isAdmin } from "@/lib/auth";
import { mentorBatchIds, mentorCanSeeStudent } from "@/lib/mentor";
import type { ActionState } from "@/app/admin/actions";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function addRemarkAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser(["MENTOR"]);
  const studentId = s(fd, "studentId");
  const text = s(fd, "text");
  if (!text) return { error: "Write a remark first." };
  if (text.length > 2000) return { error: "Keep remarks under 2,000 characters." };
  if (!(await mentorCanSeeStudent(me.id, studentId))) return { error: "This student is not in your batches." };
  await db.mentorRemark.create({ data: { mentorId: me.id, studentId, text } });
  await logActivity(me.id, "mentor.remark_added", { studentId });
  revalidatePath(`/mentor/students/${studentId}`);
  return { ok: "Remark saved." };
}

/** Mentors post to their own batches / groups; admins can also post to everyone. */
export async function postAnnouncementAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser(["MENTOR", "PLACEMENT_ADMIN", "SUPER_ADMIN"]);
  const title = s(fd, "title"), body = s(fd, "body");
  if (!title || !body) return { error: "Add a title and a message." };
  const [kind, id] = s(fd, "target").split(":");
  let batchId: string | null = null, groupId: string | null = null;
  if (kind === "batch") batchId = id;
  else if (kind === "group") {
    const g = await db.group.findUnique({ where: { id } });
    if (!g) return { error: "Group not found." };
    groupId = g.id;
    batchId = g.batchId;
  } else if (!isAdmin(me.role)) return { error: "Choose one of your batches or groups." };
  if (!isAdmin(me.role) && (!batchId || !(await mentorBatchIds(me.id)).includes(batchId))) return { error: "You can only post to your own batches." };
  await db.announcement.create({ data: { authorId: me.id, title, body, batchId, groupId } });
  await logActivity(me.id, "announcement.posted", { batchId, groupId });
  revalidatePath("/mentor/announcements");
  revalidatePath("/admin/announcements");
  return { ok: "Announcement posted. Students see it under Announcements." };
}

export async function deleteAnnouncementAction(fd: FormData) {
  const me = await requireUser(["MENTOR", "PLACEMENT_ADMIN", "SUPER_ADMIN"]);
  const a = await db.announcement.findUnique({ where: { id: s(fd, "id") } });
  if (!a || (a.authorId !== me.id && !isAdmin(me.role))) return;
  await db.announcement.delete({ where: { id: a.id } });
  await logActivity(me.id, "announcement.deleted", { id: a.id });
  revalidatePath("/mentor/announcements");
  revalidatePath("/admin/announcements");
}
