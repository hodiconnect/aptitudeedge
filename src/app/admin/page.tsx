import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { daysAgo } from "@/lib/time";
import { Stat, PageHeader, Badge, fmtDateTime } from "@/components/ui";
import { LEVEL_LABEL } from "@/lib/content-types";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const user = await requireAdmin();
  const week = daysAgo(7);
  const [students, active, batches, mentors, approved, pending, attemptsWeek, passedWeek, startedIds, certs, recent] = await Promise.all([
    db.user.count({ where: { role: "STUDENT" } }),
    db.user.count({ where: { role: "STUDENT", isActive: true } }),
    db.batch.count({ where: { archived: false } }),
    db.user.count({ where: { role: "MENTOR", isActive: true } }),
    db.question.count({ where: { status: "APPROVED" } }),
    db.question.count({ where: { status: "PENDING_REVIEW" } }),
    db.assessmentAttempt.count({ where: { startedAt: { gte: week }, status: { not: "IN_PROGRESS" } } }),
    db.assessmentAttempt.count({ where: { startedAt: { gte: week }, passed: true } }),
    db.chapterProgress.findMany({ distinct: ["studentId"], select: { studentId: true } }),
    db.certificate.count(),
    db.assessmentAttempt.findMany({
      where: { status: { not: "IN_PROGRESS" } }, orderBy: { submittedAt: "desc" }, take: 10,
      include: { student: { select: { name: true, id: true } }, chapter: { select: { title: true } } },
    }),
  ]);
  return (
    <>
      <PageHeader title="Placement Training Overview" subtitle={`Signed in as ${user.name}`} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Students" value={students} hint={`${active} active`} />
        <Stat label="Yet to start" value={Math.max(0, active - startedIds.length)} tone="warn" />
        <Stat label="Active batches" value={batches} />
        <Stat label="Faculty mentors" value={mentors} />
        <Stat label="Approved questions" value={approved} hint={pending ? `${pending} awaiting review` : undefined} />
        <Stat label="Assessments (7 days)" value={attemptsWeek} />
        <Stat label="Pass rate (7 days)" value={attemptsWeek ? `${Math.round((passedWeek / attemptsWeek) * 100)}%` : "—"} />
        <Stat label="Certificates issued" value={certs} tone="good" />
      </div>
      <div className="card mt-6 overflow-x-auto">
        <h2 className="h2 mb-3">Latest assessment results</h2>
        <table className="table">
          <thead><tr><th>Student</th><th>Chapter</th><th>Level</th><th>Score</th><th>Result</th><th>When</th></tr></thead>
          <tbody>
            {recent.map((a) => (
              <tr key={a.id}>
                <td><Link className="text-brand hover:underline" href={`/admin/students/${a.student.id}`}>{a.student.name}</Link></td>
                <td>{a.chapter.title}</td><td>{LEVEL_LABEL[a.level]}</td><td>{a.percentage}%</td>
                <td>{a.passed ? <Badge color="green">Pass</Badge> : <Badge color="red">Fail</Badge>}</td>
                <td className="whitespace-nowrap text-slate-500">{fmtDateTime(a.submittedAt)}</td>
              </tr>
            ))}
            {recent.length === 0 && <tr><td colSpan={6} className="text-slate-500">No assessments yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
