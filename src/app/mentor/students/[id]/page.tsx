import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { mentorCanSeeStudent } from "@/lib/mentor";
import { PageHeader, fmtDateTime } from "@/components/ui";
import { StudentReport } from "@/components/StudentReport";
import { ActionForm } from "@/components/ActionForm";
import { addRemarkAction } from "../../actions";

export default async function MentorStudent({ params }: PageProps<"/mentor/students/[id]">) {
  const me = await requireUser(["MENTOR"]);
  const { id } = await params;
  if (!(await mentorCanSeeStudent(me.id, id))) notFound();
  const [s, remarks] = await Promise.all([
    db.user.findUniqueOrThrow({ where: { id }, include: { batch: true, group: true } }),
    db.mentorRemark.findMany({ where: { studentId: id }, orderBy: { createdAt: "desc" }, include: { mentor: { select: { name: true } } } }),
  ]);
  return (
    <>
      <Link href="/mentor/students" className="text-sm text-brand hover:underline">← My Students</Link>
      <PageHeader title={s.name} subtitle={[s.registerNo, s.department, s.batch?.name, s.group?.name].filter(Boolean).join(" · ")} />
      <div className="card mb-6">
        <h2 className="h2 mb-3">Mentor remarks</h2>
        <ActionForm action={addRemarkAction} submit="Add remark" resetOnSuccess>
          <input type="hidden" name="studentId" value={s.id} />
          <textarea name="text" rows={3} className="input" placeholder="e.g. Discussed weak areas in Time and Work; asked to retake Intermediate by Friday." required />
        </ActionForm>
        <ul className="mt-4 space-y-2 text-sm">
          {remarks.map((r) => <li key={r.id} className="rounded-lg bg-slate-50 p-3"><div className="text-xs text-slate-500">{fmtDateTime(r.createdAt)} · {r.mentor.name}</div>{r.text}</li>)}
        </ul>
      </div>
      <StudentReport studentId={s.id} />
    </>
  );
}
