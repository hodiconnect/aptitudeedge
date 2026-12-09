import "server-only";
import { db } from "./db";

/** Batches a mentor may see: ones they are assigned to directly (group mentors are added to the batch too). */
export async function mentorBatchIds(mentorId: string) {
  const rows = await db.batchMentor.findMany({ where: { mentorId, batch: { archived: false } }, select: { batchId: true } });
  return rows.map((r) => r.batchId);
}

export async function mentorCanSeeStudent(mentorId: string, studentId: string) {
  const s = await db.user.findUnique({ where: { id: studentId }, select: { role: true, batchId: true } });
  if (!s || s.role !== "STUDENT" || !s.batchId) return false;
  return (await mentorBatchIds(mentorId)).includes(s.batchId);
}
