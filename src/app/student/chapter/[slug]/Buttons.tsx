"use client";
import { useActionState } from "react";
import { startAssessmentAction, markCompleteAction } from "../../actions";

export function StartButton({ chapterId, level, label }: { chapterId: string; level: string; label: string }) {
  const [s, act, pending] = useActionState(startAssessmentAction, undefined);
  return (
    <form action={act}>
      <input type="hidden" name="chapterId" value={chapterId} />
      <input type="hidden" name="level" value={level} />
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Preparing…" : label}</button>
      {s?.error && <p className="mt-2 text-xs text-red-600">{s.error}</p>}
    </form>
  );
}

export function CompleteButton({ chapterId }: { chapterId: string }) {
  const [s, act, pending] = useActionState(markCompleteAction, undefined);
  return (
    <form action={act} className="mt-3">
      <input type="hidden" name="chapterId" value={chapterId} />
      <button className="btn-secondary w-full" disabled={pending}>Mark chapter as completed</button>
      {s?.error && <p className="mt-2 text-xs text-red-600">{s.error}</p>}
      {s?.ok && <p className="mt-2 text-xs text-emerald-700">Chapter completed.</p>}
    </form>
  );
}
