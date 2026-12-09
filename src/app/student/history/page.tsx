import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { finalizeExpiredAttempts } from "@/lib/assessment";
import { LEVEL_LABEL } from "@/lib/content-types";
import { Badge, PageHeader, Empty, fmtDateTime, fmtDuration } from "@/components/ui";

export const metadata = { title: "Assessment History" };

export default async function History() {
  const user = await requireUser(["STUDENT"]);
  await finalizeExpiredAttempts(user.id);
  const attempts = await db.assessmentAttempt.findMany({
    where: { studentId: user.id },
    orderBy: { startedAt: "desc" },
    include: { chapter: { select: { title: true } } },
  });
  return (
    <>
      <PageHeader title="Assessment History" subtitle="Every attempt is stored permanently." />
      {attempts.length === 0 ? <Empty>No attempts yet.</Empty> : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead><tr><th>Date</th><th>Chapter</th><th>Level</th><th>Score</th><th>Correct</th><th>Time</th><th>Result</th></tr></thead>
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id}>
                  <td className="whitespace-nowrap">{fmtDateTime(a.startedAt)}</td>
                  <td><Link className="text-brand hover:underline" href={a.status === "IN_PROGRESS" ? `/student/assessment/${a.id}` : `/student/result/${a.id}`}>{a.chapter.title}</Link></td>
                  <td>{LEVEL_LABEL[a.level]}</td>
                  <td>{a.percentage != null ? `${a.percentage}%` : "—"}</td>
                  <td>{a.correct != null ? `${a.correct}/${a.total}` : "—"}</td>
                  <td>{fmtDuration(a.timeTakenSec)}</td>
                  <td>{a.status === "IN_PROGRESS" ? <Badge color="blue">In progress</Badge> : a.passed ? <Badge color="green">Pass</Badge> : <Badge color="red">Fail</Badge>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
