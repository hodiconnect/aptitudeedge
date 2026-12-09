import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { topicBreakdown, type AttemptItem, type Answers } from "@/lib/assessment";
import { LEVEL_LABEL } from "@/lib/content-types";
import { Stat, Badge, Progress, fmtDuration, fmtDateTime } from "@/components/ui";

export const metadata = { title: "Assessment result" };

export default async function ResultPage({ params }: PageProps<"/student/result/[id]">) {
  const user = await requireUser(["STUDENT"]);
  const { id } = await params;
  const a = await db.assessmentAttempt.findUnique({ where: { id }, include: { chapter: true } });
  if (!a || a.studentId !== user.id) notFound();
  if (a.status === "IN_PROGRESS") redirect(`/student/assessment/${a.id}`);

  const items = a.items as AttemptItem[];
  const answers = a.answers as Answers;
  const topics = topicBreakdown(items, answers);
  const revise = topics.filter((t) => t.pct < 60);
  const progress = await db.chapterProgress.findUnique({ where: { studentId_chapterId: { studentId: user.id, chapterId: a.chapterId } } });

  return (
    <div className="mx-auto max-w-5xl">
      <Link href={`/student/chapter/${a.chapter.slug}`} className="text-sm text-brand hover:underline">← Back to {a.chapter.title}</Link>
      <div className={`mt-3 rounded-2xl p-6 text-white ${a.passed ? "bg-gradient-to-r from-emerald-600 to-emerald-500" : "bg-gradient-to-r from-red-600 to-rose-500"}`}>
        <div className="text-sm opacity-90">{a.chapter.title} · {LEVEL_LABEL[a.level]} assessment · {fmtDateTime(a.submittedAt)}</div>
        <div className="mt-2 flex flex-wrap items-end gap-4">
          <div className="text-5xl font-extrabold">{a.percentage}%</div>
          <div className="pb-2 text-2xl font-bold">{a.passed ? "✓ PASSED" : "✗ NOT PASSED"}</div>
        </div>
        <div className="mt-1 text-sm opacity-90">Pass mark {a.passMark}%{a.status === "AUTO_SUBMITTED" && " · submitted automatically when time ran out"}</div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Stat label="Questions" value={a.total} />
        <Stat label="Correct" value={a.correct} tone="good" />
        <Stat label="Incorrect" value={a.incorrect} tone="bad" />
        <Stat label="Unanswered" value={a.unanswered} tone="warn" />
        <Stat label="Time taken" value={fmtDuration(a.timeTakenSec)} />
        <Stat label="Chapter" value={progress?.qualified ? "Qualified" : "Not yet"} tone={progress?.qualified ? "good" : "warn"} />
      </div>

      {!progress?.qualified && (
        <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          {a.level === "EASY" && a.passed
            ? "Well done on Easy. To qualify this chapter, now pass the Intermediate assessment."
            : "To qualify this chapter, pass the Intermediate (or Hard) assessment. Review the explanations below and try again."}
        </p>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="h2 mb-3">Topic-wise performance</h2>
          <div className="space-y-3">
            {topics.map((t) => (
              <div key={t.topic}>
                <div className="mb-1 flex justify-between text-sm"><span>{t.topic}</span><span className="text-slate-500">{t.correct}/{t.total} · {t.pct}%</span></div>
                <Progress value={t.pct} />
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2 className="h2 mb-3">Recommended for revision</h2>
          {revise.length ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">{revise.map((t) => <li key={t.topic}>{t.topic} ({t.pct}%)</li>)}</ul>
          ) : <p className="text-sm text-slate-600">No weak topics in this attempt. Try the next level.</p>}
          <Link href={`/student/chapter/${a.chapter.slug}`} className="btn-secondary mt-4">Revise chapter notes</Link>
        </div>
      </div>

      <h2 className="h2 mb-3 mt-8">Answers and explanations</h2>
      <div className="space-y-3">
        {items.map((it, n) => {
          const sel = answers[it.questionId];
          const ok = sel === it.correctIndex;
          return (
            <div key={it.questionId} className="card">
              <div className="flex items-start justify-between gap-3">
                <p className="text-slate-900"><strong>Q{n + 1}.</strong> {it.text}</p>
                {sel == null ? <Badge color="amber">Unanswered</Badge> : ok ? <Badge color="green">Correct</Badge> : <Badge color="red">Incorrect</Badge>}
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {it.options.map((o, i) => (
                  <li key={i} className={`rounded-lg border px-3 py-2 text-sm ${i === it.correctIndex ? "border-emerald-300 bg-emerald-50 text-emerald-900" : i === sel ? "border-red-300 bg-red-50 text-red-900" : "border-slate-200"}`}>
                    {String.fromCharCode(65 + i)}. {o}{i === it.correctIndex ? " ✓" : i === sel ? " (your answer)" : ""}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate-700"><strong>Explanation:</strong> {it.explanation}</p>
              {it.shortcut && <p className="mt-1 text-sm text-blue-800"><strong>Shortcut:</strong> {it.shortcut}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
