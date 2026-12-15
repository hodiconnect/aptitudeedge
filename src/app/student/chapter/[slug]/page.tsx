import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { studentChapterIds, attemptsUsed } from "@/lib/assessment";
import { getAssessmentConfigs, getSettings } from "@/lib/settings";
import { availableSections, chapterPercent } from "@/lib/progress";
import { LEVELS, LEVEL_LABEL, type ChapterContent } from "@/lib/content-types";
import { Badge, Progress } from "@/components/ui";
import { ChapterReader } from "./ChapterReader";
import { StartButton, CompleteButton } from "./Buttons";

export default async function ChapterPage({ params }: PageProps<"/student/chapter/[slug]">) {
  const user = await requireUser(["STUDENT"]);
  const { slug } = await params;
  const ch = await db.chapter.findUnique({ where: { slug }, include: { phase: true } });
  if (!ch || !(await studentChapterIds(user.id)).has(ch.id)) notFound();

  const content = ch.content as ChapterContent;
  const avail = availableSections(content);
  const [progress, cfgs, settings] = await Promise.all([
    db.chapterProgress.findUnique({ where: { studentId_chapterId: { studentId: user.id, chapterId: ch.id } } }),
    getAssessmentConfigs(),
    getSettings(),
  ]);
  const levels = await Promise.all(
    LEVELS.map(async (level) => {
      const [used, pool, open] = await Promise.all([
        attemptsUsed(user.id, ch.id, level),
        db.question.count({ where: { chapterId: ch.id, difficulty: level, status: "APPROVED" } }),
        db.assessmentAttempt.findFirst({ where: { studentId: user.id, chapterId: ch.id, level, status: "IN_PROGRESS" }, select: { id: true } }),
      ]);
      const cfg = cfgs[level];
      const best = level === "EASY" ? progress?.bestEasy : level === "INTERMEDIATE" ? progress?.bestIntermediate : progress?.bestHard;
      const passed = level === "EASY" ? progress?.easyPassed : level === "INTERMEDIATE" ? progress?.intermediatePassed : progress?.hardPassed;
      return { level, cfg, used, pool, open: open?.id, best, passed: !!passed };
    }),
  );
  const pct = chapterPercent(progress ?? undefined, avail);
  const qualLabel = LEVEL_LABEL[settings.qualifyingLevel];

  return (
    <>
      <div className="mb-6">
        <Link href="/student/learn" className="text-sm text-brand hover:underline">← My Training</Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="h1">{ch.title}</h1>
          {progress?.completedAt ? <Badge color="green">Completed</Badge> : progress?.qualified ? <Badge color="blue">Qualified</Badge> : <Badge>In progress</Badge>}
        </div>
        <p className="text-sm text-slate-500">{ch.phase.title}</p>
        <div className="mt-3 max-w-md"><Progress value={pct} /><div className="mt-1 text-xs text-slate-500">{pct}% complete</div></div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          {avail.length ? (
            <ChapterReader chapterId={ch.id} content={content} available={avail} viewed={progress?.sectionsViewed ?? []} />
          ) : (
            <div className="card text-sm text-slate-600">Study notes for this chapter are being prepared by the placement cell.</div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="card">
            <h2 className="h2">Assessments</h2>
            <p className="mt-1 text-xs text-slate-500">
              Pass <strong>{qualLabel}</strong>{settings.qualifyingLevel === "INTERMEDIATE" ? " (or Hard)" : ""} to qualify this chapter. Easy is recommended first but does not qualify the chapter.
            </p>
            <div className="mt-4 space-y-3">
              {levels.map((l) => {
                const left = l.cfg.maxAttempts > 0 ? l.cfg.maxAttempts - l.used : null;
                return (
                  <div key={l.level} className="rounded-xl border border-slate-200 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-navy">{LEVEL_LABEL[l.level]}</span>
                      {l.passed ? <Badge color="green">Passed</Badge> : l.best != null ? <Badge color="red">Not passed</Badge> : <Badge>Not attempted</Badge>}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {l.cfg.questionCount} questions · {l.cfg.durationMinutes} min · pass {l.cfg.passMark}%
                      {l.best != null && <> · best {Math.round(l.best)}%</>}
                      <br />Attempts used: {l.used}{left != null && ` of ${l.cfg.maxAttempts}`}
                    </div>
                    <div className="mt-2">
                      {l.pool === 0 ? (
                        <p className="text-xs text-slate-500">Questions not published yet.</p>
                      ) : l.open ? (
                        <Link href={`/student/assessment/${l.open}`} className="btn-primary w-full">Resume attempt</Link>
                      ) : left === 0 ? (
                        <p className="text-xs text-red-600">No attempts left. Contact your mentor.</p>
                      ) : (
                        <StartButton chapterId={ch.id} level={l.level} label={l.used ? "Retake" : "Start"} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {levels.some((l) => l.pool > 0) && (
            <div className="card">
              <h2 className="h2">Practice mode</h2>
              <p className="mt-1 text-xs text-slate-500">One question at a time, with the solution after each answer. Untimed, and it does not count towards qualification.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {levels.filter((l) => l.pool > 0).map((l) => (
                  <Link key={l.level} href={`/student/practice/${ch.slug}?level=${l.level}`} className="btn-secondary">{LEVEL_LABEL[l.level]}</Link>
                ))}
              </div>
            </div>
          )}
          {levels.some((l) => l.pool > 0) && (
            <div className="card">
              <h2 className="h2">Answers &amp; Solutions</h2>
              <p className="mt-1 text-xs text-slate-500">See every question in this chapter with its correct answer, worked solution and shortcut.</p>
              <Link href={`/student/solutions/${ch.slug}`} className="btn-secondary mt-3 inline-block">View answers &amp; solutions</Link>
            </div>
          )}
          <div className="card">
            <h2 className="h2">Chapter completion</h2>
            {progress?.completedAt ? (
              <p className="mt-2 text-sm text-emerald-700">You completed this chapter. Your certificate is in Certificates.</p>
            ) : (
              <>
                <p className="mt-1 text-xs text-slate-500">
                  Requirements: pass {qualLabel}{settings.requireAllSections ? " and open every study section" : ""}.
                </p>
                <CompleteButton chapterId={ch.id} />
              </>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
