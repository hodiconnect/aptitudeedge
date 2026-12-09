"use client";
import { useActionState, useState } from "react";
import { SECTIONS, type ChapterContent, type SolvedExample } from "@/lib/content-types";
import { saveChapterAction } from "../../programmes/actions";

type Field = { key: string; label: string; area?: boolean; optional?: boolean };

function ListEditor<T extends Record<string, unknown>>({ items, onChange, fields, blank, noun }: {
  items: T[]; onChange: (v: T[]) => void; fields: Field[]; blank: T; noun: string;
}) {
  const set = (i: number, k: string, v: unknown) => onChange(items.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
  };
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={i} className="rounded-xl border border-slate-200 p-3">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
            <span>{noun} {i + 1}</span>
            <span className="space-x-2">
              <button type="button" onClick={() => move(i, -1)}>↑</button>
              <button type="button" onClick={() => move(i, 1)}>↓</button>
              <button type="button" className="text-red-600" onClick={() => onChange(items.filter((_, j) => j !== i))}>Remove</button>
            </span>
          </div>
          <div className="space-y-2">
            {fields.map((f) => {
              const v = it[f.key];
              const label = <label className="label text-xs">{f.label}{f.optional ? " (optional)" : ""}</label>;
              if (Array.isArray(v)) {
                return <div key={f.key}>{label}<textarea className="input" rows={Math.max(2, v.length)} value={v.join("\n")} onChange={(e) => set(i, f.key, e.target.value.split("\n"))} placeholder="One step per line" /></div>;
              }
              return (
                <div key={f.key}>{label}
                  {f.area
                    ? <textarea className="input" rows={3} value={String(v ?? "")} onChange={(e) => set(i, f.key, e.target.value)} />
                    : <input className="input" value={String(v ?? "")} onChange={(e) => set(i, f.key, e.target.value)} />}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <button type="button" className="btn-secondary" onClick={() => onChange([...items, { ...blank }])}>+ Add {noun.toLowerCase()}</button>
    </div>
  );
}

const exampleFields: Field[] = [
  { key: "question", label: "Question", area: true },
  { key: "understanding", label: "1. Understanding the question", area: true },
  { key: "concept", label: "2. Relevant concept" },
  { key: "method", label: "3. Formula or shortcut" },
  { key: "steps", label: "4. Step-by-step calculation" },
  { key: "answer", label: "5. Final answer" },
  { key: "alternative", label: "6. Alternative shortcut", area: true, optional: true },
];
const blankExample: SolvedExample = { question: "", understanding: "", concept: "", method: "", steps: [""], answer: "", alternative: "" };
const titled: Field[] = [{ key: "title", label: "Title" }, { key: "body", label: "Explanation", area: true }];

/** Drops empty optional fields and blank step lines before saving. */
function clean(c: ChapterContent): ChapterContent {
  const ex = (l: SolvedExample[]) => l.map((e) => ({ ...e, steps: e.steps.map((s) => s.trim()).filter(Boolean), alternative: e.alternative?.trim() || undefined }));
  return {
    ...c,
    objectives: c.objectives.map((o) => o.trim()).filter(Boolean),
    formulae: c.formulae.map((f) => ({ ...f, note: f.note?.trim() || undefined })),
    practice: c.practice.map((p) => ({ ...p, hint: p.hint?.trim() || undefined })),
    examples: { easy: ex(c.examples.easy), intermediate: ex(c.examples.intermediate), hard: ex(c.examples.hard) },
  };
}

export function ChapterEditor({ chapter, phases, initial }: {
  chapter: { id: string; title: string; summary: string; estimatedMinutes: number; phaseId: string };
  phases: { id: string; title: string }[];
  initial: ChapterContent;
}) {
  const [c, setC] = useState(initial);
  const [tab, setTab] = useState<string>("objectives");
  const [state, act, pending] = useActionState(saveChapterAction, undefined);
  const up = <K extends keyof ChapterContent>(k: K, v: ChapterContent[K]) => setC((x) => ({ ...x, [k]: v }));

  return (
    <form action={act} className="space-y-6">
      <input type="hidden" name="id" value={chapter.id} />
      <input type="hidden" name="content" value={JSON.stringify(clean(c))} />
      <div className="card grid gap-3 sm:grid-cols-4">
        <div className="sm:col-span-2"><label className="label">Chapter title</label><input name="title" defaultValue={chapter.title} className="input" required /></div>
        <div><label className="label">Phase</label><select name="phaseId" defaultValue={chapter.phaseId} className="input">{phases.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</select></div>
        <div><label className="label">Study time (minutes)</label><input name="estimatedMinutes" type="number" min={5} defaultValue={chapter.estimatedMinutes} className="input" /></div>
        <div className="sm:col-span-4"><label className="label">One-line summary</label><input name="summary" defaultValue={chapter.summary} className="input" /></div>
      </div>

      <div className="card p-0">
        <div className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2">
          {SECTIONS.map((s) => (
            <button type="button" key={s.key} onClick={() => setTab(s.key)} className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium ${tab === s.key ? "bg-brand text-white" : "text-slate-600 hover:bg-slate-100"}`}>{s.letter}. {s.label}</button>
          ))}
        </div>
        <div className="p-5">
          {tab === "objectives" && (
            <div><label className="label">Learning objectives (one per line)</label>
              <textarea className="input" rows={8} value={c.objectives.join("\n")} onChange={(e) => up("objectives", e.target.value.split("\n"))} /></div>
          )}
          {tab === "introduction" && (
            <div><label className="label">Concept introduction (leave a blank line between paragraphs)</label>
              <textarea className="input" rows={18} value={c.introduction} onChange={(e) => up("introduction", e.target.value)} /></div>
          )}
          {tab === "formulae" && <ListEditor noun="Formula" items={c.formulae} onChange={(v) => up("formulae", v)} blank={{ name: "", formula: "", note: "" }}
            fields={[{ key: "name", label: "Concept" }, { key: "formula", label: "Formula" }, { key: "note", label: "Note", optional: true }]} />}
          {tab === "shortcuts" && <ListEditor noun="Shortcut" items={c.shortcuts} onChange={(v) => up("shortcuts", v)} blank={{ title: "", body: "" }} fields={titled} />}
          {tab === "memory" && <ListEditor noun="Technique" items={c.memory} onChange={(v) => up("memory", v)} blank={{ title: "", body: "" }} fields={titled} />}
          {tab === "examples" && (
            <div className="space-y-8">
              {(["easy", "intermediate", "hard"] as const).map((l, i) => (
                <div key={l}>
                  <h3 className="h2 mb-3">Level {i + 1}: {l[0].toUpperCase() + l.slice(1)}</h3>
                  <ListEditor noun="Example" items={c.examples[l]} blank={blankExample} fields={exampleFields}
                    onChange={(v) => up("examples", { ...c.examples, [l]: v })} />
                </div>
              ))}
            </div>
          )}
          {tab === "mistakes" && <ListEditor noun="Mistake" items={c.mistakes} onChange={(v) => up("mistakes", v)} blank={{ mistake: "", fix: "" }}
            fields={[{ key: "mistake", label: "Typical mistake", area: true }, { key: "fix", label: "How to avoid it", area: true }]} />}
          {tab === "strategy" && <ListEditor noun="Strategy" items={c.strategy} onChange={(v) => up("strategy", v)} blank={{ title: "", body: "" }} fields={titled} />}
          {tab === "practice" && <ListEditor noun="Practice question" items={c.practice} onChange={(v) => up("practice", v)} blank={{ question: "", answer: "", hint: "" }}
            fields={[{ key: "question", label: "Question", area: true }, { key: "answer", label: "Answer" }, { key: "hint", label: "Hint", optional: true }]} />}
        </div>
      </div>

      <div className="sticky bottom-0 flex items-center gap-3 border-t border-slate-200 bg-white/95 py-3 backdrop-blur">
        <button className="btn-primary" disabled={pending}>{pending ? "Saving…" : "Save chapter"}</button>
        {state?.error && <span role="alert" className="text-sm text-red-600">{state.error}</span>}
        {state?.ok && <span className="text-sm text-emerald-700">{state.ok}</span>}
      </div>
    </form>
  );
}
