import Link from "next/link";
import { requireAdmin } from "@/lib/guards";
import { PageHeader } from "@/components/ui";
import { QuestionForm } from "../QuestionForm";
import { formData } from "../data";

export const metadata = { title: "Add question" };

export default async function NewQuestion() {
  await requireAdmin();
  const d = await formData();
  return (
    <>
      <Link href="/admin/questions" className="text-sm text-brand hover:underline">← Question Bank</Link>
      <PageHeader title="Add question" />
      <div className="card max-w-4xl"><QuestionForm {...d} /></div>
    </>
  );
}
