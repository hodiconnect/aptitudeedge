import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader } from "@/components/ui";
import { emptyContent, type ChapterContent } from "@/lib/content-types";
import { ChapterEditor } from "./ChapterEditor";

export const metadata = { title: "Edit chapter" };

export default async function ChapterEdit({ params }: PageProps<"/admin/chapters/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const c = await db.chapter.findUnique({ where: { id }, include: { phase: { include: { programme: { include: { phases: { orderBy: { order: "asc" } } } } } } } });
  if (!c) notFound();
  const content = { ...emptyContent(), ...(c.content as Partial<ChapterContent>) };
  return (
    <>
      <Link href={`/admin/programmes/${c.phase.programmeId}`} className="text-sm text-brand hover:underline">← {c.phase.programme.name}</Link>
      <PageHeader title={c.title} subtitle={`${c.phase.title} · /student/chapter/${c.slug}`}
        actions={<Link className="btn-secondary" href={`/admin/questions?chapter=${c.id}`}>Questions for this chapter</Link>} />
      <ChapterEditor
        chapter={{ id: c.id, title: c.title, summary: c.summary ?? "", estimatedMinutes: c.estimatedMinutes, phaseId: c.phaseId }}
        phases={c.phase.programme.phases.map((p) => ({ id: p.id, title: p.title }))}
        initial={content}
      />
    </>
  );
}
