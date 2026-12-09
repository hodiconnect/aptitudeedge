import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, Badge } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { saveProgrammeAction } from "./actions";

export const metadata = { title: "Training Programmes" };

export default async function ProgrammesPage() {
  await requireAdmin();
  const list = await db.programme.findMany({
    orderBy: { createdAt: "asc" },
    include: { phases: { include: { _count: { select: { chapters: true } } } }, _count: { select: { batches: true } } },
  });
  return (
    <>
      <PageHeader title="Training Programmes" subtitle="Programmes contain phases; phases contain chapters. Assign programmes to batches from Batches & Groups." />
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <Link key={p.id} href={`/admin/programmes/${p.id}`} className="card transition hover:border-brand">
            <div className="flex items-start justify-between gap-2"><div className="font-semibold text-navy">{p.name}</div>{!p.isActive && <Badge>Inactive</Badge>}</div>
            {p.description && <p className="mt-1 text-sm text-slate-600">{p.description}</p>}
            <p className="mt-3 text-sm">{p.phases.length} phases · {p.phases.reduce((n, ph) => n + ph._count.chapters, 0)} chapters · {p._count.batches} batch(es)</p>
          </Link>
        ))}
      </div>
      <details className="card mt-6">
        <summary className="h2 cursor-pointer">Create a programme</summary>
        <ActionForm action={saveProgrammeAction} submit="Create programme" className="mt-4 space-y-3">
          <div><label className="label">Name *</label><input name="name" className="input" required placeholder="e.g. TCS NQT Crash Course" /></div>
          <div><label className="label">Description</label><textarea name="description" className="input" rows={2} /></div>
        </ActionForm>
      </details>
    </>
  );
}
