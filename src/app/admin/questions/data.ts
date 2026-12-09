import "server-only";
import { db } from "@/lib/db";

export async function formData() {
  const [chapters, companies] = await Promise.all([
    db.chapter.findMany({ orderBy: [{ phase: { order: "asc" } }, { order: "asc" }], select: { id: true, title: true, phase: { select: { title: true } } } }),
    db.company.findMany({ orderBy: { name: "asc" } }),
  ]);
  return { chapters: chapters.map((c) => ({ id: c.id, title: c.title, phase: c.phase.title })), companies };
}
