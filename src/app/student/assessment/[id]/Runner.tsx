"use client";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { autosaveAction, submitAssessmentAction } from "../../actions";

type Item = { questionId: string; text: string; options: string[] };
type Answers = Record<string, number | null>;

export function Runner({ attemptId, title, items, saved, expiresAt, serverNow, passMark }: {
  attemptId: string; title: string; items: Item[]; saved: Answers; expiresAt: number; serverNow: number; passMark: number;
}) {
  const [answers, setAnswers] = useState<Answers>(saved ?? {});
  const [i, setI] = useState(0);
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const skew = useRef(0); // corrects for client clock drift
  const [left, setLeft] = useState(() => Math.max(0, Math.floor((expiresAt - serverNow) / 1000)));
  const [pending, start] = useTransition();
  const submitted = useRef(false);
  const dirty = useRef(false);

  useEffect(() => {
    skew.current = serverNow - Date.now();
  }, [serverNow]);

  const submit = useCallback(() => {
    if (submitted.current) return;
    submitted.current = true;
    start(() => submitAssessmentAction(attemptId, answers));
  }, [attemptId, answers]);

  useEffect(() => {
    const t = setInterval(() => {
      const l = Math.max(0, Math.floor((expiresAt - (Date.now() + skew.current)) / 1000));
      setLeft(l);
      if (l === 0) submit();
    }, 500);
    return () => clearInterval(t);
  }, [expiresAt, submit]);

  // Autosave every 15 s when something changed, so answers survive a closed tab or lost connection.
  useEffect(() => {
    const t = setInterval(() => {
      if (dirty.current && !submitted.current) {
        dirty.current = false;
        autosaveAction(attemptId, answers);
      }
    }, 15_000);
    return () => clearInterval(t);
  }, [attemptId, answers]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (!submitted.current) e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const choose = (qid: string, idx: number) => {
    dirty.current = true;
    setAnswers((a) => ({ ...a, [qid]: a[qid] === idx ? null : idx }));
  };

  const q = items[i];
  const answered = items.filter((x) => answers[x.questionId] != null).length;
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  const low = left <= 60;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="sticky top-0 z-10 -mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <div>
          <div className="text-sm font-semibold text-navy">{title}</div>
          <div className="text-xs text-slate-500">{answered}/{items.length} answered · pass mark {passMark}%</div>
        </div>
        <div className={`rounded-xl px-4 py-2 font-mono text-xl font-bold ${low ? "animate-pulse bg-red-100 text-red-700" : "bg-blue-50 text-navy"}`} aria-live="polite">
          ⏱ {mm}:{ss}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
        <div className="card">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
            <span>Question {i + 1} of {items.length}</span>
            <button className="text-amber-700 hover:underline" onClick={() => setFlagged((f) => { const n = new Set(f); if (n.has(q.questionId)) n.delete(q.questionId); else n.add(q.questionId); return n; })}>
              {flagged.has(q.questionId) ? "★ Flagged" : "☆ Flag for review"}
            </button>
          </div>
          <p className="mb-5 text-lg text-slate-900">{q.text}</p>
          <div className="space-y-2">
            {q.options.map((o, idx) => {
              const sel = answers[q.questionId] === idx;
              return (
                <button key={idx} onClick={() => choose(q.questionId, idx)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${sel ? "border-brand bg-blue-50 ring-2 ring-brand/30" : "border-slate-200 hover:border-slate-400"}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${sel ? "bg-brand text-white" : "bg-slate-100 text-slate-600"}`}>{String.fromCharCode(65 + idx)}</span>
                  <span>{o}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex justify-between">
            <button className="btn-secondary" disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button>
            {i < items.length - 1
              ? <button className="btn-primary" onClick={() => setI(i + 1)}>Next →</button>
              : <button className="btn-primary" disabled={pending} onClick={() => { if (confirm(`Submit now? ${items.length - answered} unanswered.`)) submit(); }}>Submit</button>}
          </div>
        </div>
        <div className="card h-fit">
          <div className="mb-3 text-sm font-semibold text-navy">Questions</div>
          <div className="grid grid-cols-5 gap-2">
            {items.map((x, idx) => {
              const a = answers[x.questionId] != null;
              return (
                <button key={x.questionId} onClick={() => setI(idx)}
                  className={`relative h-9 rounded-lg text-sm font-semibold ${idx === i ? "ring-2 ring-brand" : ""} ${a ? "bg-brand text-white" : "bg-slate-100 text-slate-700"}`}>
                  {idx + 1}{flagged.has(x.questionId) && <span className="absolute -right-1 -top-1 text-xs text-amber-500">★</span>}
                </button>
              );
            })}
          </div>
          <button className="btn-primary mt-4 w-full" disabled={pending} onClick={() => { if (confirm(`Submit now? ${items.length - answered} unanswered.`)) submit(); }}>
            {pending ? "Submitting…" : "Submit assessment"}
          </button>
          <p className="mt-3 text-xs text-slate-500">Answers are saved automatically. The assessment submits itself when time runs out.</p>
        </div>
      </div>
    </div>
  );
}
