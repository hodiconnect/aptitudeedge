import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, Badge, fmtDate } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { saveBatchAction } from "../actions";
import { BatchFields } from "./BatchFields";

export const metadata = { title: "Batches" };

export default async function BatchesPage({ searchParams }: PageProps<"/admin/batches">) {
  await requireAdmin();
  const showArchived = (await searchParams).archived === "1";
  const [batches, years] = await Promise.all([
    db.batch.findMany({
      where: showArchived ? {} : { archived: false },
      orderBy: { createdAt: "desc" },
      include: { academicYear: true, _count: { select: { students: true, groups: true } }, mentors: { include: { mentor: { select: { name: true } } } } },
    }),
    db.academicYear.findMany({ orderBy: { name: "desc" } }),
  ]);
  return (
    <>
      <PageHeader title="Batches & Groups" actions={<Link className="btn-secondary" href={showArchived ? "/admin/batches" : "/admin/batches?archived=1"}>{showArchived ? "Hide archived" : "Show archived"}</Link>} />
      <details className="card mb-6">
        <summary className="h2 cursor-pointer">Create a batch</summary>
        <ActionForm action={saveBatchAction} submit="Create batch" className="mt-4 grid gap-3 sm:grid-cols-2"><BatchFields years={years} /></ActionForm>
      </details>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {batches.map((b) => (
          <Link key={b.id} href={`/admin/batches/${b.id}`} className="card transition hover:border-brand">
            <div className="flex items-start justify-between gap-2"><div className="font-semibold text-navy">{b.name}</div>{b.archived && <Badge>Archived</Badge>}</div>
            <div className="mt-1 text-sm text-slate-600">{[b.academicYear?.name, b.department, b.semester && `S${b.semester}`].filter(Boolean).join(" · ") || "—"}</div>
            <div className="mt-3 text-sm">{b._count.students}/{b.maxStrength} students · {b._count.groups} groups</div>
            <div className="text-xs text-slate-500">Mentors: {b.mentors.map((m) => m.mentor.name).join(", ") || "none"}</div>
            <div className="text-xs text-slate-500">{fmtDate(b.startDate)} – {fmtDate(b.endDate)}</div>
          </Link>
        ))}
        {batches.length === 0 && <p className="text-sm text-slate-500">No batches yet.</p>}
      </div>
    </>
  );
}
