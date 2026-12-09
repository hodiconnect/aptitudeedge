import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { publicItems, finalizeExpiredAttempts, type AttemptItem, type Answers } from "@/lib/assessment";
import { LEVEL_LABEL } from "@/lib/content-types";
import { Runner } from "./Runner";
import { nowMs } from "@/lib/time";

export const metadata = { title: "Assessment" };

export default async function AssessmentPage({ params }: PageProps<"/student/assessment/[id]">) {
  const user = await requireUser(["STUDENT"]);
  const { id } = await params;
  await finalizeExpiredAttempts(user.id);
  const a = await db.assessmentAttempt.findUnique({ where: { id }, include: { chapter: { select: { title: true, slug: true } } } });
  if (!a || a.studentId !== user.id) notFound();
  if (a.status !== "IN_PROGRESS") redirect(`/student/result/${a.id}`);

  return (
    <Runner
      attemptId={a.id}
      title={`${a.chapter.title} · ${LEVEL_LABEL[a.level]}`}
      items={publicItems(a.items as AttemptItem[])}
      saved={a.answers as Answers}
      expiresAt={a.expiresAt.getTime()}
      serverNow={nowMs()}
      passMark={a.passMark}
    />
  );
}
