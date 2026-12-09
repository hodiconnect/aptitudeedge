import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { studentChapterIds } from "@/lib/assessment";
import { LEVELS, LEVEL_LABEL } from "@/lib/content-types";
import type { Level } from "@/generated/prisma/enums";
import { Practice } from "./Practice";

export default async function PracticePage({ params, searchParams }: PageProps<"/student/practice/[slug]">) {
  const user = await requireUser(["STUDENT"]);
  const { slug } = await params;
  const raw = (await searchParams).level;
  const level: Level = (LEVELS as readonly string[]).includes(String(raw)) ? (raw as Level) : "EASY";
  const ch = await db.chapter.findUnique({ where: { slug } });
  if (!ch || !(await studentChapterIds(user.id)).has(ch.id)) notFound();
  const counts = await Promise.all(LEVELS.map((l) => db.question.count({ where: { chapterId: ch.id, difficulty: l, status: "APPROVED" } })));

  return (
    <>
      <div className="mb-6">
        <Link href={`/student/chapter/${slug}`} className="text-sm text-brand hover:underline">← {ch.title}</Link>
        <h1 className="h1 mt-2">Practice mode</h1>
        <p className="text-sm text-slate-500">Answer one question at a time and see the solution straight away. Practice is not timed and does not count towards qualification.</p>
      </div>
      <div className="mb-4 flex gap-2">
        {LEVELS.map((l, i) => counts[i] > 0 && (
          <Link key={l} href={`/student/practice/${slug}?level=${l}`} className={l === level ? "btn-primary" : "btn-secondary"}>{LEVEL_LABEL[l]}</Link>
        ))}
      </div>
      {counts[LEVELS.indexOf(level)] === 0
        ? <div className="card text-sm text-slate-600">No questions are published at this level yet.</div>
        : <Practice key={level} chapterId={ch.id} level={level} />}
    </>
  );
}
