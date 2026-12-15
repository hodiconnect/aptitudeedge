import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { studentChapterIds } from "@/lib/assessment";
import { LEVELS, LEVEL_LABEL } from "@/lib/content-types";
import type { Level } from "@/generated/prisma/enums";
import { Solutions } from "./Solutions";

const PER_PAGE = 20;

export default async function SolutionsPage({ params, searchParams }: PageProps<"/student/solutions/[slug]">) {
  const user = await requireUser(["STUDENT"]);
  const { slug } = await params;
  const sp = await searchParams;
  const ch = await db.chapter.findUnique({ where: { slug } });
  if (!ch || !(await studentChapterIds(user.id)).has(ch.id)) notFound();

  const counts = await Promise.all(LEVELS.map((l) => db.question.count({ where: { chapterId: ch.id, difficulty: l, status: "APPROVED" } })));
  const firstWithQs = LEVELS.find((_, i) => counts[i] > 0) ?? "EASY";
  const level: Level = (LEVELS as readonly string[]).includes(String(sp.level)) ? (sp.level as Level) : firstWithQs;
  const total = counts[LEVELS.indexOf(level)];
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number.parseInt(String(sp.page ?? "1"), 10) || 1));

  // Answers stay hidden while an assessment on this chapter is in progress.
  const open = await db.assessmentAttempt.findFirst({ where: { studentId: user.id, chapterId: ch.id, status: "IN_PROGRESS" }, select: { id: true } });

  const questions = open || total === 0 ? [] : await db.question.findMany({
    where: { chapterId: ch.id, difficulty: level, status: "APPROVED" },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    skip: (page - 1) * PER_PAGE,
    take: PER_PAGE,
    select: { id: true, text: true, options: true, correctIndex: true, explanation: true, shortcut: true },
  });
  const href = (l: Level, p = 1) => `/student/solutions/${slug}?level=${l}${p > 1 ? `&page=${p}` : ""}`;

  return (
    <>
      <div className="mb-6">
        <Link href={`/student/chapter/${slug}`} className="text-sm text-brand hover:underline">← {ch.title}</Link>
        <h1 className="h1 mt-2">Answers &amp; Solutions</h1>
        <p className="text-sm text-slate-500">Every published question in this chapter with its correct answer and worked solution. Try each one first, then reveal the answer.</p>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {LEVELS.map((l, i) => counts[i] > 0 && (
          <Link key={l} href={href(l)} className={l === level ? "btn-primary" : "btn-secondary"}>{LEVEL_LABEL[l]} ({counts[i]})</Link>
        ))}
      </div>
      {open ? (
        <div className="card text-sm text-slate-600">
          You have an assessment in progress for this chapter. Answers are hidden until you submit it.{" "}
          <Link href={`/student/assessment/${open.id}`} className="text-brand hover:underline">Return to the assessment</Link>
        </div>
      ) : total === 0 ? (
        <div className="card text-sm text-slate-600">No questions are published at this level yet.</div>
      ) : (
        <>
          <Solutions key={`${level}-${page}`} startNumber={(page - 1) * PER_PAGE + 1} questions={questions} />
          {pages > 1 && (
            <nav className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
              {page > 1 && <Link href={href(level, page - 1)} className="btn-secondary">← Previous</Link>}
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <Link key={p} href={href(level, p)} className={p === page ? "btn-primary" : "btn-secondary"}>{p}</Link>
              ))}
              {page < pages && <Link href={href(level, page + 1)} className="btn-secondary">Next →</Link>}
            </nav>
          )}
        </>
      )}
    </>
  );
}
