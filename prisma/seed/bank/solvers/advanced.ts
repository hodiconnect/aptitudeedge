import { nums, fmt, unit, frac, rupees, lcm } from "../core";

// Independent solvers for the advanced chapters: they read only the question text and
// count by brute-force enumeration or simulate the work, never reusing the generator's formula.
type S = (t: string) => string;
const n = nums;
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
function seqs(len: number, base: number): number[][] { let out: number[][] = [[]]; for (let i = 0; i < len; i++) out = out.flatMap((s) => range(0, base - 1).map((d) => [...s, d])); return out; }
const subsets = (size: number) => range(0, 2 ** size - 1).map((m) => range(0, size - 1).filter((i) => (m >> i) & 1));
const days = unit("days"), hours = unit("hours");

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const deck = ["spade", "heart", "diamond", "club"].flatMap((s) => RANKS.map((r) => ({ s, r, red: s === "heart" || s === "diamond", face: ["J", "Q", "K"].includes(r) })));
type Card = (typeof deck)[number];
function pairTest(t: string): (x: Card, y: Card) => boolean {
  if (/both are kings/.test(t)) return (x, y) => x.r === "K" && y.r === "K";
  if (/both are aces/.test(t)) return (x, y) => x.r === "A" && y.r === "A";
  if (/both are red/.test(t)) return (x, y) => x.red && y.red;
  if (/both are hearts/.test(t)) return (x, y) => x.s === "heart" && y.s === "heart";
  if (/both are face cards/.test(t)) return (x, y) => x.face && y.face;
  if (/one is a king and the other is a queen/.test(t)) return (x, y) => (x.r === "K" && y.r === "Q") || (x.r === "Q" && y.r === "K");
  throw new Error("unknown card event");
}
const isVowel = (c: string) => "AEIOU".includes(c);
const vowelsAdjacent = (p: string[]) => { const idx = p.map((c, i) => (isVowel(c) ? i : -1)).filter((i) => i >= 0); return idx[idx.length - 1] - idx[0] === idx.length - 1; };
const wordOf = (t: string) => (t.match(/the word ([A-Z]+)/) ?? [])[1] ?? "";
const TIMES: Record<string, number> = { twice: 2, "three times": 3, "four times": 4 };

export const advancedSolvers: Record<string, S> = {
  "apr.exact_heads": (t) => { const [c, k] = n(t); const all = seqs(c, 2); return frac(all.filter((s) => s.filter((x) => x === 1).length === k).length, all.length); },
  "apr.atleast_heads": (t) => { const [c, k] = n(t); const all = seqs(c, 2); return frac(all.filter((s) => s.filter((x) => x === 1).length >= k).length, all.length); },
  "apr.two_bags": (t) => { const [r1, b1, r2, b2] = n(t); const X = [...Array(r1).fill("R"), ...Array(b1).fill("B")], Y = [...Array(r2).fill("R"), ...Array(b2).fill("B")]; let g = 0; for (const x of X) for (const y of Y) if (x === y) g++; return frac(g, X.length * Y.length); },
  "apr.atleast_red": (t) => { const [r, b] = n(t); const all = subsets(r + b).filter((s) => s.length === 3); return frac(all.filter((s) => s.some((i) => i < r)).length, all.length); },
  "apr.product": (t) => { const even = /is even/.test(t); const all = seqs(2, 6).map((s) => s.map((x) => x + 1)); return frac(all.filter(([a, b]) => ((a * b) % 2 === 0) === even).length, all.length); },
  "apr.atleast_six": (t) => { const [times] = n(t); const all = seqs(times, 6); return frac(all.filter((s) => s.includes(5)).length, all.length); },
  "apr.seq": (t) => { const [r, b] = n(t); const balls = [...Array(r).fill("R"), ...Array(b).fill("B")]; let good = 0, tot = 0; balls.forEach((x, i) => balls.forEach((y, j) => { if (i !== j) { tot++; if (x === "R" && y === "B") good++; } })); return frac(good, tot); },
  "apr.cards2": (t) => { const ok = pairTest(t); let good = 0, tot = 0; for (let i = 0; i < 52; i++) for (let j = i + 1; j < 52; j++) { tot++; if (ok(deck[i], deck[j])) good++; } return frac(good, tot); },
  "apr.cond": (t) => { const [s, k] = n(t); const given = seqs(2, 6).map((x) => x.map((v) => v + 1)).filter(([a, b]) => a + b === s); return frac(given.filter((p) => p.includes(k)).length, given.length); },

  "apc.handshakes": (t) => { const [p] = n(t); let c = 0; for (let i = 0; i < p; i++) for (let j = 0; j < p; j++) if (i < j) c++; return fmt(c); },
  "apc.circle_not": (t) => { const [p] = n(t); // fix person 0 to remove rotations; 1 and 2 are the particular pair
    return fmt(perms(range(1, p - 1)).filter((rest) => { const ring = [0, ...rest]; const i = ring.indexOf(1), j = ring.indexOf(2); const d = Math.abs(i - j); return d !== 1 && d !== p - 1; }).length); },
  "apc.vowels_together": (t) => fmt(perms([...wordOf(t)]).filter(vowelsAdjacent).length),
  "apc.vowels_not_together": (t) => fmt(perms([...wordOf(t)]).filter((p) => !vowelsAdjacent(p)).length),
  "apc.lines": (t) => { const [p, k] = n(t); const ids = new Set<string>(); for (let i = 0; i < p; i++) for (let j = i + 1; j < p; j++) ids.add(i < k && j < k ? "common line" : `${i}-${j}`); return fmt(ids.size); },
  "apc.div5": (t) => { const ds = n(t.split("digits")[1]); let c = 0; for (const a of ds) for (const b of ds) for (const d of ds) if (a !== 0 && a !== b && b !== d && a !== d && (d === 0 || d === 5)) c++; return fmt(c); },
  "apc.atmost": (t) => { const [r, m, w, k] = n(t); const people = [...Array(m).fill("M"), ...Array(w).fill("W")]; return fmt(subsets(m + w).filter((s) => s.length === r && s.filter((i) => people[i] === "W").length <= k).length); },

  // Measure work in "B-days": B does 1 unit a day, A does k units.
  "atw.efficiency": (t) => { const k = TIMES[(t.match(/is (twice|three times|four times)/) ?? [])[1] ?? ""]; const [T] = n(t); let work = 0; for (let d = 0; d < T; d++) work += 1 + k; return days(work / 1); },
  // Run both together in unit-days, track A's units, split the pay by work done.
  "atw.wages": (t) => { const [a, b, W] = n(t); const J = lcm(a, b); let done = 0, doneA = 0; while (done < J) { const f = Math.min(1, (J - done) / (J / a + J / b)); doneA += (J / a) * f; done += (J / a + J / b) * f; } return rupees((W * doneA) / J); },
  "atw.alternate": (t) => { const [a, b] = n(t); const J = lcm(a, b); let done = 0, d = 0; for (;;) { const rate = d % 2 === 0 ? J / a : J / b; if (done + rate >= J) return days(d + (J - done) / rate); done += rate; d++; } },
  "atw.men_women": (t) => { const [m1, w1, D, m2, w2] = n(t); const manDays = m1 * D, crew = m2 + (w2 * m1) / w1; return days(manDays / crew); },
  "atw.leave_before": (t) => { const [a, b, k] = n(t); const lastK = k / b, together = (1 - lastK) / (1 / a + 1 / b); return days(together + k); },
  "atw.with_leak": (t) => { const [a, b, c] = n(t); const J = lcm(lcm(a, b), c); return hours(J / (J / a + J / b - J / c)); },
};
