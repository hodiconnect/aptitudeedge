import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { studentStats } from "@/lib/progress";
import { LEVEL_LABEL } from "@/lib/content-types";
import { PageHeader, Badge, Stat, Progress, fmtDateTime } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { updateStudentAction, resetPasswordAction } from "../../actions";

export default async function StudentDetail({ params }: PageProps<"/admin/students/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const s = await db.user.findUnique({ where: { id } });
  if (!s || s.role !== "STUDENT") notFound();
  const [stats, batches, groups, attempts, remarks] = await Promise.all([
    studentStats(id),
    db.batch.findMany({ where: { OR: [{ archived: false }, { id: s.batchId ?? "" }] }, orderBy: { name: "asc" } }),
    db.group.findMany({ where: { batchId: s.batchId ?? "" }, orderBy: { name: "asc" } }),
    db.assessmentAttempt.findMany({ where: { studentId: id }, orderBy: { startedAt: "desc" }, include: { chapter: { select: { title: true } } } }),
    db.mentorRemark.findMany({ where: { studentId: id }, orderBy: { createdAt: "desc" }, include: { mentor: { select: { name: true } } } }),
  ]);
  const chapters = stats.programmes.flatMap((p) => p.phases.flatMap((ph) => ph.chapters));

  return (
    <>
      <Link href="/admin/students" className="text-sm text-brand hover:underline">← Students</Link>
      <PageHeader title={s.name} subtitle={`${s.email}${s.registerNo ? ` · ${s.registerNo}` : ""}`} actions={<Badge color={stats.readiness.color}>{stats.readiness.label}</Badge>} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <Stat label="Chapters completed" value={`${stats.completed}/${stats.totalChapters}`} />
        <Stat label="Qualified" value={stats.qualified} tone="good" />
        <Stat label="Accuracy" value={stats.overallAccuracy == null ? "—" : `${stats.overallAccuracy}%`} />
        <Stat label="Learning hours" value={stats.learningHours} />
        <Stat label="Certificates" value={stats.certificates} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="h2 mb-3">Profile and batch</h2>
          <ActionForm action={updateStudentAction} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="id" value={s.id} />
            <div><label className="label">Name</label><input name="name" defaultValue={s.name} className="input" required /></div>
            <div><label className="label">Email</label><input name="email" type="email" defaultValue={s.email} className="input" required /></div>
            <div><label className="label">Register no.</label><input name="registerNo" defaultValue={s.registerNo ?? ""} className="input" /></div>
            <div><label className="label">Department</label><input name="department" defaultValue={s.department ?? ""} className="input" /></div>
            <div><label className="label">Semester</label><input name="semester" type="number" min={1} max={8} defaultValue={s.semester ?? ""} className="input" /></div>
            <div><label className="label">Phone</label><input name="phone" defaultValue={s.phone ?? ""} className="input" /></div>
            <div><label className="label">Batch (transfer)</label>
              <select name="batchId" defaultValue={s.batchId ?? ""} className="input"><option value="">— None —</option>{batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
            <div><label className="label">Group</label>
              <select name="groupId" defaultValue={s.groupId ?? ""} className="input"><option value="">— None —</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select>
              <p className="mt-1 text-xs text-slate-500">After a batch transfer, save once, then pick a group of the new batch.</p></div>
          </ActionForm>
        </div>
        <div className="space-y-6">
          <div className="card">
            <h2 className="h2 mb-2">Account</h2>
            <p className="text-sm text-slate-600">Status: {s.isActive ? "Active" : "Inactive"} · Last sign-in {fmtDateTime(s.lastLoginAt)}</p>
            <ActionForm action={resetPasswordAction} submit="Reset password" className="mt-3 space-y-2"><input type="hidden" name="id" value={s.id} /></ActionForm>
          </div>
          <div className="card">
            <h2 className="h2 mb-2">Mentor remarks</h2>
            {remarks.length ? <ul className="space-y-2 text-sm">{remarks.map((r) => <li key={r.id}><span className="text-slate-500">{fmtDateTime(r.createdAt)} · {r.mentor.name}:</span> {r.text}</li>)}</ul> : <p className="text-sm text-slate-500">No remarks yet.</p>}
          </div>
        </div>
      </div>

      <div className="card mt-6 overflow-x-auto">
        <h2 className="h2 mb-3">Chapter progress</h2>
        <table className="table">
          <thead><tr><th>Chapter</th><th className="w-40">Progress</th><th>Easy</th><th>Intermediate</th><th>Hard</th><th>Status</th></tr></thead>
          <tbody>
            {chapters.filter((c) => c.progress).map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td><td><Progress value={c.percent} /></td>
                <td>{c.progress?.bestEasy != null ? `${Math.round(c.progress.bestEasy)}%` : "—"}</td>
                <td>{c.progress?.bestIntermediate != null ? `${Math.round(c.progress.bestIntermediate)}%` : "—"}</td>
                <td>{c.progress?.bestHard != null ? `${Math.round(c.progress.bestHard)}%` : "—"}</td>
                <td>{c.progress?.completedAt ? <Badge color="green">Completed</Badge> : c.progress?.qualified ? <Badge color="blue">Qualified</Badge> : <Badge>In progress</Badge>}</td>
              </tr>
            ))}
            {!chapters.some((c) => c.progress) && <tr><td colSpan={6} className="text-slate-500">Not started any chapter yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="card mt-6 overflow-x-auto">
        <h2 className="h2 mb-3">All assessment attempts</h2>
        <table className="table">
          <thead><tr><th>Date</th><th>Chapter</th><th>Level</th><th>Score</th><th>Result</th></tr></thead>
          <tbody>
            {attempts.map((a) => (
              <tr key={a.id}><td>{fmtDateTime(a.startedAt)}</td><td>{a.chapter.title}</td><td>{LEVEL_LABEL[a.level]}</td>
                <td>{a.percentage != null ? `${a.percentage}% (${a.correct}/${a.total})` : "—"}</td>
                <td>{a.status === "IN_PROGRESS" ? <Badge color="blue">In progress</Badge> : a.passed ? <Badge color="green">Pass</Badge> : <Badge color="red">Fail</Badge>}</td></tr>
            ))}
            {attempts.length === 0 && <tr><td colSpan={5} className="text-slate-500">No attempts.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
