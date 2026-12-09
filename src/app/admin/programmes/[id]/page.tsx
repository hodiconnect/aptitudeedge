import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, Badge } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { availableSections } from "@/lib/progress";
import type { ChapterContent } from "@/lib/content-types";
import {
  saveProgrammeAction, toggleProgrammeAction, savePhaseAction, movePhaseAction, togglePhaseAction, deletePhaseAction,
  addChapterAction, moveChapterAction, toggleChapterAction, deleteChapterAction,
} from "../actions";

function Btn({ action, id, children, extra }: { action: (fd: FormData) => Promise<void>; id: string; children: React.ReactNode; extra?: Record<string, string> }) {
  return (
    <form action={action} className="inline">
      <input type="hidden" name="id" value={id} />
      {extra && Object.entries(extra).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button className="rounded px-1.5 py-0.5 text-xs text-slate-600 hover:bg-slate-100">{children}</button>
    </form>
  );
}

export default async function ProgrammeDetail({ params }: PageProps<"/admin/programmes/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const p = await db.programme.findUnique({
    where: { id },
    include: {
      phases: {
        orderBy: { order: "asc" },
        include: { chapters: { orderBy: { order: "asc" }, include: { _count: { select: { questions: { where: { status: "APPROVED" } }, attempts: true, progress: true } } } } },
      },
    },
  });
  if (!p) notFound();
  return (
    <>
      <Link href="/admin/programmes" className="text-sm text-brand hover:underline">← Programmes</Link>
      <PageHeader title={p.name} actions={<form action={toggleProgrammeAction}><input type="hidden" name="id" value={p.id} /><button className="btn-secondary">{p.isActive ? "Deactivate programme" : "Activate programme"}</button></form>} />
      <details className="card mb-6">
        <summary className="h2 cursor-pointer">Programme details</summary>
        <ActionForm action={saveProgrammeAction} className="mt-4 space-y-3">
          <input type="hidden" name="id" value={p.id} />
          <div><label className="label">Name</label><input name="name" defaultValue={p.name} className="input" required /></div>
          <div><label className="label">Description</label><textarea name="description" defaultValue={p.description ?? ""} className="input" rows={2} /></div>
        </ActionForm>
      </details>

      <p className="mb-3 text-xs text-slate-500">Chapters or phases that students have started can be deactivated but not deleted, so their history is kept. A chapter needs approved questions at each level before its assessments open.</p>
      <div className="space-y-4">
        {p.phases.map((ph, i) => {
          const used = ph.chapters.some((c) => c._count.attempts || c._count.progress);
          return (
            <div key={ph.id} className={`card ${ph.isActive ? "" : "opacity-60"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase text-brand">Phase {i + 1}</span>
                  <h2 className="h2">{ph.title} {!ph.isActive && <Badge>Inactive</Badge>}</h2>
                </div>
                <div className="flex items-center gap-1">
                  <Btn action={movePhaseAction} id={ph.id} extra={{ dir: "up" }}>↑ Up</Btn>
                  <Btn action={movePhaseAction} id={ph.id} extra={{ dir: "down" }}>↓ Down</Btn>
                  <Btn action={togglePhaseAction} id={ph.id}>{ph.isActive ? "Deactivate" : "Activate"}</Btn>
                  {!used && <Btn action={deletePhaseAction} id={ph.id}><span className="text-red-600">Delete</span></Btn>}
                </div>
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer text-xs text-brand">Rename / describe phase</summary>
                <ActionForm action={savePhaseAction} className="mt-2 space-y-2">
                  <input type="hidden" name="programmeId" value={p.id} /><input type="hidden" name="id" value={ph.id} />
                  <input name="title" defaultValue={ph.title} className="input" required />
                  <textarea name="description" defaultValue={ph.description ?? ""} className="input" rows={2} />
                </ActionForm>
              </details>
              <table className="table mt-3">
                <thead><tr><th>#</th><th>Chapter</th><th>Content</th><th>Approved questions</th><th>Actions</th></tr></thead>
                <tbody>
                  {ph.chapters.map((c, k) => {
                    const sections = availableSections(c.content as ChapterContent).length;
                    return (
                      <tr key={c.id} className={c.isActive ? "" : "opacity-60"}>
                        <td>{k + 1}</td>
                        <td><Link href={`/admin/chapters/${c.id}`} className="font-medium text-brand hover:underline">{c.title}</Link> {!c.isActive && <Badge>Inactive</Badge>}</td>
                        <td>{sections ? <Badge color={sections === 9 ? "green" : "amber"}>{sections}/9 sections</Badge> : <Badge>Empty</Badge>}</td>
                        <td><Link className="hover:underline" href={`/admin/questions?chapter=${c.id}`}>{c._count.questions}</Link></td>
                        <td className="whitespace-nowrap">
                          <Btn action={moveChapterAction} id={c.id} extra={{ dir: "up" }}>↑</Btn>
                          <Btn action={moveChapterAction} id={c.id} extra={{ dir: "down" }}>↓</Btn>
                          <Btn action={toggleChapterAction} id={c.id}>{c.isActive ? "Deactivate" : "Activate"}</Btn>
                          {!c._count.attempts && !c._count.progress && <Btn action={deleteChapterAction} id={c.id}><span className="text-red-600">Delete</span></Btn>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <ActionForm action={addChapterAction} submit="Add chapter" className="mt-3 flex flex-wrap items-center gap-2" resetOnSuccess>
                <input type="hidden" name="phaseId" value={ph.id} />
                <input name="title" placeholder="New chapter title" className="input max-w-sm" required />
              </ActionForm>
            </div>
          );
        })}
      </div>
      <div className="card mt-6">
        <h2 className="h2 mb-3">Add a phase</h2>
        <ActionForm action={savePhaseAction} submit="Add phase" className="space-y-2" resetOnSuccess>
          <input type="hidden" name="programmeId" value={p.id} />
          <input name="title" placeholder="Phase title" className="input" required />
          <textarea name="description" placeholder="Short description (optional)" className="input" rows={2} />
        </ActionForm>
      </div>
    </>
  );
}
