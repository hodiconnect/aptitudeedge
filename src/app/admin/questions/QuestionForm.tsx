import { ActionForm } from "@/components/ActionForm";
import { saveQuestionAction } from "./actions";

type Q = {
  id?: string; text?: string; options?: string[]; correctIndex?: number; explanation?: string; shortcut?: string | null;
  difficulty?: string; chapterId?: string | null; tags?: string[]; category?: string | null; shuffleOptions?: boolean;
  status?: string; companyIds?: string[];
};

export function QuestionForm({ q = {}, chapters, companies }: {
  q?: Q;
  chapters: { id: string; title: string; phase: string }[];
  companies: { id: string; name: string }[];
}) {
  const opts = [...(q.options ?? []), "", "", "", "", "", ""].slice(0, Math.max(4, (q.options?.length ?? 0) + 1, 4)).slice(0, 6);
  const phases = [...new Set(chapters.map((c) => c.phase))];
  return (
    <ActionForm action={saveQuestionAction} submit={q.id ? "Save question" : "Add question"} className="space-y-4">
      {q.id && <input type="hidden" name="id" value={q.id} />}
      <div><label className="label">Question *</label><textarea name="text" defaultValue={q.text} rows={4} className="input" required /></div>
      <div>
        <label className="label">Options (select the correct one) *</label>
        <div className="space-y-2">
          {opts.map((o, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="radio" name="correct" value={i} defaultChecked={q.correctIndex === i} aria-label={`Option ${String.fromCharCode(65 + i)} is correct`} />
              <span className="w-5 text-sm font-semibold text-slate-500">{String.fromCharCode(65 + i)}</span>
              <input name="options" defaultValue={o} className="input" placeholder={i < 2 ? "Required" : "Optional"} />
            </div>
          ))}
        </div>
        <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" name="shuffleOptions" defaultChecked={q.shuffleOptions ?? true} /> Shuffle options in assessments (untick for &quot;All of the above&quot; style questions)</label>
      </div>
      <div><label className="label">Detailed explanation *</label><textarea name="explanation" defaultValue={q.explanation} rows={3} className="input" required /></div>
      <div><label className="label">Shortcut method</label><textarea name="shortcut" defaultValue={q.shortcut ?? ""} rows={2} className="input" /></div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div><label className="label">Difficulty *</label>
          <select name="difficulty" defaultValue={q.difficulty ?? "EASY"} className="input"><option value="EASY">Easy</option><option value="INTERMEDIATE">Intermediate</option><option value="HARD">Hard</option></select></div>
        <div className="sm:col-span-2"><label className="label">Chapter</label>
          <select name="chapterId" defaultValue={q.chapterId ?? ""} className="input">
            <option value="">— Not linked to a chapter —</option>
            {phases.map((p) => <optgroup key={p} label={p}>{chapters.filter((c) => c.phase === p).map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</optgroup>)}
          </select></div>
        <div className="sm:col-span-2"><label className="label">Tags / topics (comma separated)</label><input name="tags" defaultValue={q.tags?.join(", ")} className="input" placeholder="e.g. Relative speed, Unit conversion" /></div>
        <div><label className="label">Category</label><input name="category" defaultValue={q.category ?? ""} className="input" placeholder="e.g. Quantitative Aptitude" /></div>
      </div>
      <div>
        <label className="label">Companies (asked in / pattern of)</label>
        <div className="flex flex-wrap gap-3">{companies.map((c) => (
          <label key={c.id} className="flex items-center gap-1 text-sm"><input type="checkbox" name="companyIds" value={c.id} defaultChecked={q.companyIds?.includes(c.id)} />{c.name}</label>
        ))}</div>
      </div>
      <div><label className="label">Status</label>
        <select name="status" defaultValue={q.status === "REJECTED" ? "PENDING_REVIEW" : (q.status ?? "PENDING_REVIEW")} className="input max-w-xs">
          <option value="DRAFT">Draft</option><option value="PENDING_REVIEW">Awaiting review</option><option value="APPROVED">Approved (published)</option>
        </select>
        <p className="mt-1 text-xs text-slate-500">Only approved questions are used in assessments.</p></div>
    </ActionForm>
  );
}
