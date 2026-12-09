import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, Badge } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { LEVEL_LABEL } from "@/lib/content-types";
import { importQuestionsAction, reviewQuestionsAction } from "./actions";
import { formData } from "./data";
import type { Prisma } from "@/generated/prisma/client";

export const metadata = { title: "Question Bank" };
const PAGE = 50;
const STATUS = { DRAFT: ["Draft", "slate"], PENDING_REVIEW: ["Awaiting review", "amber"], APPROVED: ["Approved", "green"], REJECTED: ["Rejected", "red"] } as const;

export default async function QuestionsPage({ searchParams }: PageProps<"/admin/questions">) {
  await requireAdmin();
  const sp = await searchParams;
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const [q, chapter, level, status, company] = ["q", "chapter", "level", "status", "company"].map(get);
  const page = Math.max(1, Number.parseInt(get("page") || "1", 10) || 1);
  const where: Prisma.QuestionWhereInput = {
    ...(q ? { text: { contains: q, mode: "insensitive" } } : {}),
    ...(chapter === "none" ? { chapterId: null } : chapter ? { chapterId: chapter } : {}),
    ...(level ? { difficulty: level as "EASY" } : {}),
    ...(status ? { status: status as "APPROVED" } : {}),
    ...(company ? { companies: { some: { companyId: company } } } : {}),
  };
  const [{ chapters, companies }, total, rows, counts] = await Promise.all([
    formData(),
    db.question.count({ where }),
    db.question.findMany({
      where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE, take: PAGE,
      include: { chapter: { select: { title: true } }, companies: { include: { company: { select: { name: true } } } } },
    }),
    db.question.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  const c = Object.fromEntries(counts.map((x) => [x.status, x._count._all]));
  const qs = (p: number) => "?" + new URLSearchParams({ ...Object.fromEntries(["q", "chapter", "level", "status", "company"].map((k) => [k, get(k)]).filter(([, v]) => v)), page: String(p) }).toString();

  return (
    <>
      <PageHeader title="Question Bank" subtitle={`${c.APPROVED ?? 0} approved · ${c.PENDING_REVIEW ?? 0} awaiting review · ${c.DRAFT ?? 0} drafts · ${c.REJECTED ?? 0} rejected`}
        actions={<Link href="/admin/questions/new" className="btn-primary">Add question</Link>} />
      <details className="card mb-6">
        <summary className="h2 cursor-pointer">Import questions from Excel / CSV</summary>
        <p className="mt-3 text-sm text-slate-600">
          Columns: <code>chapter, difficulty, question, optionA, optionB, optionC, optionD, optionE, correct, explanation, shortcut, tags, companies, category</code>.
          <br />Chapter is the chapter title, difficulty is Easy / Intermediate / Hard, correct is a letter (A–F). Separate multiple tags or companies with semicolons. Imported questions wait for review before students see them.{" "}
          <a className="text-brand underline" href="/templates/questions-template.csv" download>Download template</a>
        </p>
        <ActionForm action={importQuestionsAction} submit="Import questions" className="mt-3 space-y-3">
          <input name="file" type="file" accept=".csv,.xlsx" className="input" required />
        </ActionForm>
      </details>

      <form className="card mb-4 grid gap-3 md:grid-cols-6">
        <input name="q" defaultValue={q} placeholder="Search question text" className="input md:col-span-2" />
        <select name="chapter" defaultValue={chapter} className="input"><option value="">All chapters</option><option value="none">No chapter</option>{chapters.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</select>
        <select name="level" defaultValue={level} className="input"><option value="">All levels</option><option value="EASY">Easy</option><option value="INTERMEDIATE">Intermediate</option><option value="HARD">Hard</option></select>
        <select name="status" defaultValue={status} className="input"><option value="">Any status</option>{Object.entries(STATUS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
        <div className="flex gap-2"><select name="company" defaultValue={company} className="input"><option value="">Any company</option>{companies.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select><button className="btn-secondary">Filter</button></div>
      </form>

      <form action={reviewQuestionsAction} className="card overflow-x-auto p-0">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 p-3 text-sm">
          <span className="text-slate-600">{total} question(s). With selected:</span>
          <button name="decision" value="approve" className="btn-secondary py-1">Approve</button>
          <button name="decision" value="reject" className="btn-secondary py-1">Reject</button>
          <button name="decision" value="pending" className="btn-secondary py-1">Send back to review</button>
          <button name="decision" value="delete" className="btn-secondary py-1 text-red-600">Delete</button>
        </div>
        <table className="table">
          <thead><tr><th></th><th>Question</th><th>Chapter</th><th>Level</th><th>Companies</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td><input type="checkbox" name="ids" value={r.id} aria-label="Select question" /></td>
                <td className="max-w-xl"><Link href={`/admin/questions/${r.id}`} className="text-slate-900 hover:text-brand hover:underline">{r.text.length > 140 ? r.text.slice(0, 140) + "…" : r.text}</Link>
                  {r.tags.length > 0 && <div className="mt-1 text-xs text-slate-500">{r.tags.join(" · ")}</div>}</td>
                <td className="text-sm">{r.chapter?.title ?? "—"}</td>
                <td>{LEVEL_LABEL[r.difficulty]}</td>
                <td className="text-xs">{r.companies.map((x) => x.company.name).join(", ") || "—"}</td>
                <td><Badge color={STATUS[r.status][1]}>{STATUS[r.status][0]}</Badge></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="text-slate-500">No questions match.</td></tr>}
          </tbody>
        </table>
        <div className="flex justify-between p-3 text-sm">
          {page > 1 ? <Link className="text-brand" href={qs(page - 1)}>← Previous</Link> : <span />}
          <span className="text-slate-500">Page {page} of {Math.max(1, Math.ceil(total / PAGE))}</span>
          {page * PAGE < total ? <Link className="text-brand" href={qs(page + 1)}>Next →</Link> : <span />}
        </div>
      </form>
    </>
  );
}
