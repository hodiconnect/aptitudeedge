"use client";
import { useEffect, useState } from "react";
import { SECTIONS, type ChapterContent, type SectionKey, type SolvedExample } from "@/lib/content-types";
import { markSectionViewed, heartbeat } from "../../actions";

function Paras({ text }: { text: string }) {
  return <>{text.split(/\n\s*\n/).map((p, i) => <p key={i} className="mb-3 leading-relaxed text-slate-700">{p}</p>)}</>;
}

function Example({ ex, n }: { ex: SolvedExample; n: number }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <div className="font-semibold text-navy">Example {n}</div>
      <p className="mt-1 text-slate-800">{ex.question}</p>
      <details className="mt-3">
        <summary className="cursor-pointer text-sm font-semibold text-brand">Show step-by-step solution</summary>
        <ol className="mt-3 space-y-2 text-sm text-slate-700">
          <li><strong>1. Understanding the question:</strong> {ex.understanding}</li>
          <li><strong>2. Relevant concept:</strong> {ex.concept}</li>
          <li><strong>3. Formula / shortcut:</strong> {ex.method}</li>
          <li><strong>4. Calculation:</strong><ul className="ml-5 mt-1 list-disc">{ex.steps.map((s, i) => <li key={i}>{s}</li>)}</ul></li>
          <li><strong>5. Final answer:</strong> <span className="font-semibold text-emerald-700">{ex.answer}</span></li>
          {ex.alternative && <li><strong>6. Alternative shortcut:</strong> {ex.alternative}</li>}
        </ol>
      </details>
    </div>
  );
}

export function ChapterReader({ chapterId, content, available, viewed }: { chapterId: string; content: ChapterContent; available: SectionKey[]; viewed: string[] }) {
  const sections = SECTIONS.filter((s) => available.includes(s.key));
  const [active, setActive] = useState<SectionKey>(sections[0].key);
  const [seen, setSeen] = useState(() => new Set([...viewed, sections[0].key]));

  // Record the first section as viewed when the page opens.
  useEffect(() => {
    if (!viewed.includes(sections[0].key)) markSectionViewed(chapterId, sections[0].key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  const open = (key: SectionKey) => {
    setActive(key);
    if (!seen.has(key)) {
      setSeen((s) => new Set(s).add(key));
      markSectionViewed(chapterId, key);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") heartbeat(chapterId);
    }, 60_000);
    return () => clearInterval(t);
  }, [chapterId]);

  const c = content;
  const body = (() => {
    switch (active) {
      case "objectives":
        return <ul className="list-disc space-y-2 pl-5 text-slate-700">{c.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>;
      case "introduction":
        return <Paras text={c.introduction} />;
      case "formulae":
        return (
          <div className="overflow-x-auto">
            <table className="table"><thead><tr><th>Concept</th><th>Formula</th></tr></thead>
              <tbody>{c.formulae.map((f, i) => (
                <tr key={i}><td className="font-medium">{f.name}</td><td><code className="rounded bg-blue-50 px-2 py-1 text-navy">{f.formula}</code>{f.note && <div className="mt-1 text-xs text-slate-500">{f.note}</div>}</td></tr>
              ))}</tbody></table>
          </div>
        );
      case "shortcuts":
      case "memory":
      case "strategy":
        return <div className="grid gap-3 md:grid-cols-2">{c[active].map((x, i) => (
          <div key={i} className="rounded-xl bg-slate-50 p-4"><div className="font-semibold text-navy">{x.title}</div><p className="mt-1 text-sm text-slate-700">{x.body}</p></div>
        ))}</div>;
      case "examples":
        return (
          <div className="space-y-6">
            {(["easy", "intermediate", "hard"] as const).map((lvl, li) => c.examples[lvl].length > 0 && (
              <div key={lvl}>
                <h3 className="mb-3 font-semibold text-navy">Level {li + 1}: {lvl[0].toUpperCase() + lvl.slice(1)}</h3>
                <div className="space-y-3">{c.examples[lvl].map((ex, i) => <Example key={i} ex={ex} n={i + 1} />)}</div>
              </div>
            ))}
          </div>
        );
      case "mistakes":
        return <div className="space-y-3">{c.mistakes.map((m, i) => (
          <div key={i} className="rounded-xl border border-red-100 bg-red-50/50 p-4 text-sm"><div className="font-semibold text-red-800">✗ {m.mistake}</div><div className="mt-1 text-emerald-800">✓ {m.fix}</div></div>
        ))}</div>;
      case "practice":
        return <ol className="space-y-3">{c.practice.map((p, i) => (
          <li key={i} className="rounded-xl border border-slate-200 p-4 text-sm">
            <div className="text-slate-800"><strong>Q{i + 1}.</strong> {p.question}</div>
            <details className="mt-2"><summary className="cursor-pointer text-brand">Show answer</summary>
              {p.hint && <div className="mt-1 text-slate-500">Hint: {p.hint}</div>}
              <div className="mt-1 font-semibold text-emerald-700">{p.answer}</div>
            </details>
          </li>
        ))}</ol>;
    }
  })();

  const idx = sections.findIndex((s) => s.key === active);
  return (
    <div className="card p-0">
      <div className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2">
        {sections.map((s) => (
          <button key={s.key} onClick={() => open(s.key)}
            className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium ${active === s.key ? "bg-brand text-white" : "text-slate-600 hover:bg-slate-100"}`}>
            {s.letter}. {s.label}{seen.has(s.key) && active !== s.key ? " ✓" : ""}
          </button>
        ))}
      </div>
      <div className="p-5">
        <h2 className="h2 mb-4">{sections[idx].letter}. {sections[idx].label}</h2>
        {body}
        <div className="mt-6 flex justify-between">
          <button className="btn-secondary" disabled={idx === 0} onClick={() => open(sections[idx - 1].key)}>← Previous</button>
          <button className="btn-primary" disabled={idx === sections.length - 1} onClick={() => open(sections[idx + 1].key)}>Next →</button>
        </div>
      </div>
    </div>
  );
}
