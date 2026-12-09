import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { PageHeader, fmtDateTime } from "@/components/ui";
import { QuestionForm } from "../QuestionForm";
import { formData } from "../data";
import { deleteQuestionAction } from "../actions";

export const metadata = { title: "Edit question" };

export default async function EditQuestion({ params, searchParams }: PageProps<"/admin/questions/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const created = (await searchParams).created;
  const q = await db.question.findUnique({
    where: { id },
    include: { companies: true, createdBy: { select: { name: true } }, reviewedBy: { select: { name: true } } },
  });
  if (!q) notFound();
  const d = await formData();
  return (
    <>
      <Link href="/admin/questions" className="text-sm text-brand hover:underline">← Question Bank</Link>
      <PageHeader title="Edit question"
        subtitle={`Added by ${q.createdBy?.name ?? "seed"} on ${fmtDateTime(q.createdAt)}${q.reviewedBy ? ` · reviewed by ${q.reviewedBy.name} on ${fmtDateTime(q.reviewedAt)}` : ""}`}
        actions={<form action={deleteQuestionAction}><input type="hidden" name="id" value={q.id} /><button className="btn-danger">Delete</button></form>} />
      {created && <p className="mb-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">Question added.</p>}
      <div className="card max-w-4xl"><QuestionForm q={{ ...q, companyIds: q.companies.map((c) => c.companyId) }} {...d} /></div>
    </>
  );
}
