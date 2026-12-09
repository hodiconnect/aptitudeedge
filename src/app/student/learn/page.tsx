import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { studentTraining } from "@/lib/progress";
import { Progress, Badge, PageHeader, Empty, fmtDate } from "@/components/ui";

export const metadata = { title: "My Training" };

export default async function Learn() {
  const user = await requireUser(["STUDENT"]);
  const { programmes } = await studentTraining(user.id);
  if (!programmes.length) return (<><PageHeader title="My Training" /><Empty>No training programme is assigned to your batch yet. Please contact your mentor or the placement cell.</Empty></>);

  return (
    <>
      <PageHeader title="My Training" subtitle="Study each chapter, then pass the Intermediate assessment to qualify it." />
      {programmes.map((p) => (
        <section key={p.id} className="mb-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-navy">{p.name}</h2>
            {p.deadline && <span className="text-sm text-slate-500">Complete by {fmtDate(p.deadline)}</span>}
          </div>
          <div className="space-y-6">
            {p.phases.map((ph, i) => {
              const done = ph.chapters.filter((c) => c.progress?.qualified).length;
              return (
                <div key={ph.id} className="card">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-brand">Phase {i + 1}</div>
                      <h3 className="text-lg font-semibold text-navy">{ph.title}</h3>
                    </div>
                    <span className="text-sm text-slate-600">{done}/{ph.chapters.length} qualified</span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {ph.chapters.map((c) => (
                      <Link key={c.id} href={`/student/chapter/${c.slug}`} className="rounded-xl border border-slate-200 p-4 transition hover:border-brand hover:shadow-sm">
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <span className="font-medium text-slate-800">{c.title}</span>
                          {c.progress?.completedAt ? <Badge color="green">Completed</Badge> : c.progress?.qualified ? <Badge color="blue">Qualified</Badge> : !c.hasContent ? <Badge>Coming soon</Badge> : null}
                        </div>
                        <Progress value={c.percent} />
                        <div className="mt-1 text-right text-xs text-slate-500">{c.percent}%</div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
