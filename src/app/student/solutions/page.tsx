import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { studentTraining } from "@/lib/progress";
import { PageHeader, Empty } from "@/components/ui";

export const metadata = { title: "Answers & Solutions" };

export default async function SolutionsIndex() {
  const user = await requireUser(["STUDENT"]);
  const { programmes } = await studentTraining(user.id);
  const ids = programmes.flatMap((p) => p.phases.flatMap((ph) => ph.chapters.map((c) => c.id)));
  const grouped = ids.length
    ? await db.question.groupBy({ by: ["chapterId"], where: { chapterId: { in: ids }, status: "APPROVED" }, _count: { _all: true } })
    : [];
  const count = new Map(grouped.map((g) => [g.chapterId, g._count._all]));

  const header = <PageHeader title="Answers & Solutions" subtitle="Browse every published question with its correct answer, worked solution and shortcut. Use it to revise after you practise." />;
  if (!count.size) return (<>{header}<Empty>No questions with solutions are published for your chapters yet.</Empty></>);

  return (
    <>
      {header}
      <div className="space-y-6">
        {programmes.flatMap((p) => p.phases).map((ph) => {
          const chapters = ph.chapters.filter((c) => count.get(c.id));
          if (!chapters.length) return null;
          return (
            <div key={ph.id} className="card">
              <h2 className="h2 mb-3">{ph.title}</h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {chapters.map((c) => (
                  <Link key={c.id} href={`/student/solutions/${c.slug}`} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-4 transition hover:border-brand hover:shadow-sm">
                    <span className="font-medium text-slate-800">{c.title}</span>
                    <span className="shrink-0 text-xs text-slate-500">{count.get(c.id)} questions</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
