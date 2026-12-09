// Shared helpers for parameterised question generators.
// Every generated question carries a `kind`. An independent solver for that kind (see solvers/)
// re-reads ONLY the question text, solves it by a different method, and must land on exactly one
// option – the one marked correct. Anything else is dropped before seeding (see verify.ts).

export type Level = "EASY" | "INTERMEDIATE" | "HARD";
export type GenQ = {
  kind: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  shortcut?: string;
  tags: string[];
};
export type Gen = () => GenQ;
/** `company`, when set, links every question of the topic to that recruiter in the question bank. */
export type Topic = { slug: string; category: string; gens: Record<Level, Gen[]>; company?: string };

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let R = mulberry(1);
export const reseed = (s: string) => { R = mulberry([...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)); };
export const rand = () => R();
export const pick = <T,>(arr: readonly T[]) => arr[Math.floor(R() * arr.length)];
export const int = (lo: number, hi: number) => lo + Math.floor(R() * (hi - lo + 1));
export const shuffle = <T,>(arr: T[]) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;

/** Indian digit grouping, at most 2 decimals. Used by both generators and solvers so formatting can't differ. */
export function fmt(n: number) {
  const r = Math.round(n * 100) / 100;
  return (Object.is(r, -0) ? 0 : r).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}
export const unit = (u: string) => (n: number) => `${fmt(n)} ${u}`;
export const rupees = (n: number) => `₹${fmt(n)}`;
export const pct = (n: number) => `${fmt(n)}%`;
export const plain = (n: number) => fmt(n);
/** a/b in lowest terms. */
export const frac = (a: number, b: number) => { const g = gcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };

/** Numeric MCQ. Wrong answers come from `wrong` first, then nearby values. */
export function mcq(kind: string, correct: number, wrong: number[], render: (n: number) => string, text: string, explanation: string, tags: string[], shortcut?: string, allowNegative = false): GenQ {
  const seen = new Set([render(correct)]);
  const opts: string[] = [];
  const add = (v: number) => {
    if (!Number.isFinite(v) || (!allowNegative && v <= 0)) return;
    const s = render(v);
    if (!seen.has(s) && opts.length < 3) { seen.add(s); opts.push(s); }
  };
  wrong.forEach(add);
  const step = Math.max(1, Math.round(Math.abs(correct) * 0.1));
  for (let k = 1; opts.length < 3 && k < 60; k++) { add(correct + k * step); add(correct - k * step); }
  const pos = int(0, 3);
  opts.splice(pos, 0, render(correct));
  return { kind, text, options: opts, correctIndex: pos, explanation, tags, shortcut };
}

/** MCQ with string options (reasoning / verbal). */
export function choice(kind: string, correct: string, wrong: string[], text: string, explanation: string, tags: string[], shortcut?: string, filler?: () => string): GenQ {
  const uniq = [...new Set(wrong.filter((w) => w !== correct))].slice(0, 3);
  for (let g = 0; filler && uniq.length < 3 && g < 200; g++) { const f = filler(); if (f !== correct && !uniq.includes(f)) uniq.push(f); }
  const pos = int(0, uniq.length);
  uniq.splice(pos, 0, correct);
  return { kind, text, options: uniq, correctIndex: pos, explanation, tags, shortcut };
}

export function collect(gens: Gen[], count: number): GenQ[] {
  const out: GenQ[] = [];
  const texts = new Set<string>();
  for (let guard = 0; out.length < count && guard < count * 60; guard++) {
    const q = gens[guard % gens.length]();
    if (texts.has(q.text)) continue;
    texts.add(q.text);
    out.push(q);
  }
  return out;
}

/** Extracts all numbers from text (handles Indian grouping like 1,25,000 and decimals). */
export function nums(text: string): number[] {
  return [...text.replace(/(\d),(?=\d)/g, "$1").matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
}
