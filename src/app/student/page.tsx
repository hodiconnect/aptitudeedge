import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { studentStats } from "@/lib/progress";
import { Stat, Progress, Badge, PageHeader, Empty, fmtDateTime } from "@/components/ui";
import { LEVEL_LABEL } from "@/lib/content-types";

export const metadata = { title: "Dashboard" };

export default async function StudentDashboard() {
  const user = await requireUser(["STUDENT"]);
  const s = await studentStats(user.id);
  const lv = (x: typeof s.easy) => (x.avg == null ? "—" : `${x.avg}%`);
  const overall = s.totalChapters ? Math.round((s.completed / s.totalChapters) * 100) : 0;

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(" ")[0]}`}
        subtitle={[s.student.batch?.name && `Batch: ${s.student.batch.name}`, s.mentor && `Mentor: ${s.mentor.name}`].filter(Boolean).join(" · ") || "You have not been assigned to a batch yet."}
        actions={<Badge color={s.readiness.color}>{s.readiness.label}</Badge>}
      />

      <div className="card mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold text-navy">Overall training progress</span>
          <span className="text-slate-600">{s.completed} of {s.totalChapters} chapters completed</span>
        </div>
        <Progress value={overall} className="h-3" />
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Assigned chapters" value={s.totalChapters} />
        <Stat label="Completed" value={s.completed} tone="good" hint={`${s.qualified} qualified`} />
        <Stat label="Pending" value={s.pending} tone={s.pending ? "warn" : "good"} />
        <Stat label="Certificates" value={s.certificates} />
        <Stat label="Easy average" value={lv(s.easy)} hint={`${s.easy.passed}/${s.easy.attempts} passed`} />
        <Stat label="Intermediate average" value={lv(s.intermediate)} hint={`${s.intermediate.passed}/${s.intermediate.attempts} passed`} />
        <Stat label="Hard average" value={lv(s.hard)} hint={`${s.hard.passed}/${s.hard.attempts} passed`} />
        <Stat label="Overall accuracy" value={s.overallAccuracy == null ? "—" : `${s.overallAccuracy}%`} hint={`${s.learningHours} learning hours`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="h2">Recent assessments</h2>
            <Link href="/student/history" className="text-sm text-brand hover:underline">View all</Link>
          </div>
          {s.recent.length === 0 ? (
            <Empty>No assessments yet. Open a chapter from <Link className="text-brand underline" href="/student/learn">My Training</Link> to begin.</Empty>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead><tr><th>Chapter</th><th>Level</th><th>Score</th><th>Result</th><th>Date</th></tr></thead>
                <tbody>
                  {s.recent.map((a) => (
                    <tr key={a.id}>
                      <td><Link className="hover:underline" href={`/student/result/${a.id}`}>{a.chapter.title}</Link></td>
                      <td>{LEVEL_LABEL[a.level]}</td>
                      <td>{a.percentage}%</td>
                      <td>{a.passed ? <Badge color="green">Pass</Badge> : <Badge color="red">Fail</Badge>}</td>
                      <td className="whitespace-nowrap text-slate-500">{fmtDateTime(a.submittedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="space-y-6">
          <div className="card">
            <h2 className="h2 mb-3">Strengths</h2>
            {s.strengths.length ? (
              <ul className="space-y-2 text-sm">{s.strengths.map((x) => <li key={x.slug} className="flex justify-between"><span>{x.title}</span><Badge color="green">{Math.round(x.score)}%</Badge></li>)}</ul>
            ) : <p className="text-sm text-slate-500">Score 75% or more in a chapter to see it here.</p>}
          </div>
          <div className="card">
            <h2 className="h2 mb-3">Needs work</h2>
            {s.weaknesses.length ? (
              <ul className="space-y-2 text-sm">{s.weaknesses.map((x) => <li key={x.slug} className="flex justify-between"><Link className="hover:underline" href={`/student/chapter/${x.slug}`}>{x.title}</Link><Badge color="red">{Math.round(x.score)}%</Badge></li>)}</ul>
            ) : <p className="text-sm text-slate-500">No weak chapters so far.</p>}
          </div>
        </div>
      </div>
    </>
  );
}
