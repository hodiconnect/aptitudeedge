"use client";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { practiceQuestion, checkPractice, type PracticeQ, type PracticeResult } from "../../practice-actions";
import type { Level } from "@/generated/prisma/enums";

export function Practice({ chapterId, level }: { chapterId: string; level: Level }) {
  const [q, setQ] = useState<PracticeQ | null>(null);
  const [done, setDone] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const [result, setResult] = useState<PracticeResult | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const seen = useRef<string[]>([]);
  const [pending, start] = useTransition();

  const next = useCallback(() => {
    start(async () => {
      const nq = await practiceQuestion(chapterId, level, seen.current);
      setChosen(null); setResult(null);
      if (!nq) { setDone(true); setQ(null); return; }
      seen.current.push(nq.id);
      setQ(nq);
    });
  }, [chapterId, level]);

  useEffect(() => { next(); }, [next]);

  const answer = (i: number) => {
    if (!q || chosen != null) return;
    setChosen(i);
    start(async () => {
      const r = await checkPractice(q.id);
      if (!r) return;
      setResult(r);
      setScore((s) => ({ right: s.right + (r.correctIndex === i ? 1 : 0), total: s.total + 1 }));
    });
  };

  const restart = () => { seen.current = []; setDone(false); setScore({ right: 0, total: 0 }); next(); };

  if (done) return (
    <div className="card text-sm">
      <p className="font-semibold text-navy">You have practised every question at this level.</p>
      <p className="mt-1 text-slate-600">This session: {score.right} of {score.total} correct.</p>
      <button onClick={restart} className="btn-primary mt-3">Practise again</button>
    </div>
  );
  if (!q) return <div className="card text-sm text-slate-500">Loading question…</div>;

  return (
    <div className="card">
      <div className="mb-3 flex justify-between text-xs text-slate-500">
        <span>Score this session: {score.right} / {score.total}</span>
        <span>{q.remaining} more at this level</span>
      </div>
      <p className="text-slate-900">{q.text}</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {q.options.map((o, n) => {
          const isRight = result && o.i === result.correctIndex, isMine = chosen === o.i;
          const cls = result ? (isRight ? "border-emerald-300 bg-emerald-50 text-emerald-900" : isMine ? "border-red-300 bg-red-50 text-red-900" : "border-slate-200 text-slate-500")
            : isMine ? "border-brand bg-blue-50" : "border-slate-200 hover:border-brand";
          return (
            <li key={o.i}>
              <button disabled={chosen != null} onClick={() => answer(o.i)} className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${cls}`}>
                {String.fromCharCode(65 + n)}. {o.text}{result && isRight ? " ✓" : result && isMine ? " (your answer)" : ""}
              </button>
            </li>
          );
        })}
      </ul>
      {result && (
        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm">
          <p className={`font-semibold ${result.correctIndex === chosen ? "text-emerald-700" : "text-red-700"}`}>{result.correctIndex === chosen ? "Correct!" : "Not quite. Here is the solution:"}</p>
          <p className="mt-1 text-slate-700"><strong>Explanation:</strong> {result.explanation}</p>
          {result.shortcut && <p className="mt-1 text-blue-800"><strong>Shortcut:</strong> {result.shortcut}</p>}
        </div>
      )}
      <div className="mt-4 flex justify-end">
        <button onClick={next} disabled={pending || (chosen != null && !result)} className="btn-primary">{chosen == null ? "Skip" : "Next question"}</button>
      </div>
    </div>
  );
}
