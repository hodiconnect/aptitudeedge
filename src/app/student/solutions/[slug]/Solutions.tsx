"use client";
import { useState } from "react";

type Q = { id: string; text: string; options: string[]; correctIndex: number; explanation: string; shortcut: string | null };

export function Solutions({ questions, startNumber }: { questions: Q[]; startNumber: number }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const allOpen = questions.every((q) => open.has(q.id));
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <>
      <div className="mb-3 flex justify-end">
        <button onClick={() => setOpen(allOpen ? new Set() : new Set(questions.map((q) => q.id)))} className="btn-secondary">
          {allOpen ? "Hide all answers" : "Show all answers"}
        </button>
      </div>
      <ol className="space-y-4">
        {questions.map((q, n) => {
          const shown = open.has(q.id);
          return (
            <li key={q.id} className="card">
              <p className="text-slate-900"><span className="mr-2 font-semibold text-navy">Q{startNumber + n}.</span>{q.text}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, i) => {
                  const right = shown && i === q.correctIndex;
                  return (
                    <li key={i} className={`rounded-lg border px-3 py-2 text-sm ${right ? "border-emerald-300 bg-emerald-50 font-medium text-emerald-900" : "border-slate-200 text-slate-700"}`}>
                      {String.fromCharCode(65 + i)}. {o}{right ? " ✓" : ""}
                    </li>
                  );
                })}
              </ul>
              {shown ? (
                <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                  <p className="font-semibold text-emerald-700">Answer: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}</p>
                  <p className="mt-1 whitespace-pre-line text-slate-700"><strong>Solution:</strong> {q.explanation}</p>
                  {q.shortcut && <p className="mt-1 whitespace-pre-line text-blue-800"><strong>Shortcut:</strong> {q.shortcut}</p>}
                </div>
              ) : null}
              <div className="mt-3 flex justify-end">
                <button onClick={() => toggle(q.id)} className="btn-secondary">{shown ? "Hide answer" : "Show answer & solution"}</button>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
