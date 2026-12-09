import { nums, fmt } from "../core";

// Independent solvers for Logical Reasoning set 2 (path composition, brute-force rows/sets, Venn-model enumeration).
type S = (t: string) => string;
const n = nums;
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
const agree = (xs: string[]) => (xs.length && xs.every((x) => x === xs[0]) ? xs[0] : xs.length ? "ambiguous" : "none");

// ---- blood relations: compose the chain of statements by signature ----
const KIND: Record<string, [string, boolean]> = { son: ["up", true], daughter: ["up", false], father: ["down", true], mother: ["down", false], brother: ["sib", true], sister: ["sib", false], husband: ["sp", true], wife: ["sp", false] };
const SIG: Record<string, [string, string]> = {
  up: ["Son", "Daughter"], down: ["Father", "Mother"], sib: ["Brother", "Sister"], sp: ["Husband", "Wife"],
  "up,up": ["Grandson", "Granddaughter"], "down,down": ["Grandfather", "Grandmother"], "sib,down": ["Uncle", "Aunt"], "up,sib": ["Nephew", "Niece"],
  "up,sib,down": ["Cousin", "Cousin"], "sp,down": ["Father", "Mother"], "down,sp": ["Father-in-law", "Mother-in-law"], "sp,up": ["Son-in-law", "Daughter-in-law"],
  "sib,sp": ["Brother-in-law", "Sister-in-law"], "sp,sib": ["Brother-in-law", "Sister-in-law"], "up,sp": ["Son", "Daughter"], "down,sib": ["Father", "Mother"],
  "sib,sib": ["Brother", "Sister"], "sib,up": ["Son", "Daughter"], "up,down": ["Brother", "Sister"], "down,down,sp": ["", ""],
  "sib,sib,down": ["Uncle", "Aunt"], "up,sib,sib": ["Nephew", "Niece"], "sib,down,down": ["", ""], "up,up,sp": ["Grandson", "Granddaughter"],
  "sp,down,down": ["Grandfather", "Grandmother"], "down,down,sib": ["Grandfather", "Grandmother"], "sib,up,up": ["Grandson", "Granddaughter"], "up,up,sib": ["", ""],
  "sp,sib,down": ["Uncle", "Aunt"], "up,sib,sp": ["Nephew", "Niece"], "sib,sp,up": ["", ""], "up,sp,sib": ["", ""], "sp,up,sib": ["", ""],
  "sib,down,sp": ["", ""], "up,down,down": ["Uncle", "Aunt"], "down,sib,sib": ["Father", "Mother"], "sp,sib,sib": ["Brother-in-law", "Sister-in-law"],
  "sib,sib,sp": ["Brother-in-law", "Sister-in-law"], "sp,up,up": ["", ""], "down,sp,up": ["", ""], "up,sib,up": ["", ""], "sib,up,sib": ["", ""],
};
export function bloodSolve(t: string) {
  const st = [...t.matchAll(/(\w+) is the (\w+) of (\w+)\./g)];
  const ask = t.match(/How is (\w+) related to (\w+)\?/)!;
  if (st[0][1] !== ask[1] || st[st.length - 1][3] !== ask[2]) return "none";
  for (let i = 1; i < st.length; i++) if (st[i][1] !== st[i - 1][3]) return "none";
  const sig = st.map((m) => KIND[m[2]][0]);
  // reduce "sib,sib" chains: sibling of a sibling is a sibling
  const key = sig.join(",");
  const male = KIND[st[0][2]][1];
  const r = SIG[key]; if (!r || !r[0]) return "none";
  return r[male ? 0 : 1];
}

// ---- syllogisms: enumerate every Venn model ----
type St = { t: "All" | "Some" | "No" | "SomeNot"; a: string; b: string };
function parseSt(s: string): St { let m; if ((m = s.match(/^All (.+) are (.+)$/))) return { t: "All", a: m[1], b: m[2] }; if ((m = s.match(/^Some (.+) are not (.+)$/))) return { t: "SomeNot", a: m[1], b: m[2] }; if ((m = s.match(/^Some (.+) are (.+)$/))) return { t: "Some", a: m[1], b: m[2] }; if ((m = s.match(/^No (.+) are (.+)$/))) return { t: "No", a: m[1], b: m[2] }; throw new Error(`bad statement: ${s}`); }
export function sylSolve(t: string) {
  const [prem, concl] = t.replace(/^Statements: /, "").split(" Conclusions: ");
  const S = prem.split(".").map((x) => x.trim()).filter(Boolean).map(parseSt);
  const [c1, c2] = concl.replace(/ Which.*$/, "").split(/ ?II\. /).map((x) => x.replace(/^I\. /, "").replace(/\.$/, "").trim()).map(parseSt);
  const terms = [...new Set([...S, c1, c2].flatMap((s) => [s.a, s.b]))];
  const R = 2 ** terms.length - 1; // regions = non-empty membership patterns
  const holds = (s: St, model: number) => { const ia = terms.indexOf(s.a), ib = terms.indexOf(s.b); let inAB = false, inAnotB = false; for (let r = 1; r <= R; r++) if (model & (1 << (r - 1))) { const A = (r >> ia) & 1, B = (r >> ib) & 1; if (A && B) inAB = true; if (A && !B) inAnotB = true; } return s.t === "All" ? !inAnotB : s.t === "Some" ? inAB : s.t === "No" ? !inAB : inAnotB; };
  const models: number[] = [];
  for (let m = 1; m < 1 << R; m++) { const nonEmpty = terms.every((_, i) => { for (let r = 1; r <= R; r++) if (m & (1 << (r - 1)) && (r >> i) & 1) return true; return false; }); if (nonEmpty && S.every((s) => holds(s, m))) models.push(m); }
  const f1 = models.every((m) => holds(c1, m)), f2 = models.every((m) => holds(c2, m));
  if (f1 && f2) return "Both I and II follow"; if (f1) return "Only conclusion I follows"; if (f2) return "Only conclusion II follows";
  const sameTerms = c1.a === c2.a && c1.b === c2.b;
  if (sameTerms && models.every((m) => holds(c1, m) !== holds(c2, m))) return "Either I or II follows";
  return "Neither I nor II follows";
}

// ---- analogies / classification ----
const FAM: ((x: number) => number)[] = [(x) => x * x, (x) => x ** 3, (x) => x * x - 1, (x) => x * x + 1, (x) => x ** 3 + 1, (x) => x ** 3 - 1, (x) => x * (x + 1), (x) => x * (x - 1), (x) => x * x + 2 * x, (x) => 2 * x, (x) => 3 * x, (x) => x + 10];
const P = (c: string) => c.charCodeAt(0) - 64, L = (p: number) => String.fromCharCode(64 + p);
const isSq = (x: number) => Number.isInteger(Math.sqrt(x)), isCube = (x: number) => Math.abs(Math.round(Math.cbrt(x)) ** 3 - x) < 1e-9;
const isPrime = (x: number) => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
const PROPS: ((x: number) => boolean)[] = [isSq, isCube, isPrime, (x) => x % 2 === 0, ...[3, 4, 5, 6, 7, 8, 9, 11, 13].map((k) => (x: number) => x % k === 0)];
function oddOne<T>(items: T[], keys: ((x: T) => unknown)[]) { const outs = new Set<T>(); for (const k of keys) { const v = items.map(k); for (let i = 0; i < items.length; i++) { const others = v.filter((_, j) => j !== i); if (others.every((o) => JSON.stringify(o) === JSON.stringify(others[0])) && JSON.stringify(v[i]) !== JSON.stringify(others[0])) outs.add(items[i]); } } return outs.size === 1 ? String([...outs][0]) : outs.size ? "ambiguous" : "none"; }

export const lr2Solvers: Record<string, S> = {
  "blood.rel": bloodSolve,
  "syl.two": sylSolve,

  "rank.total": (t) => { const [k, m] = n(t); for (let N = 1; N < 500; N++) { const row = Array(N).fill(0); if (k - 1 < N) { row[k - 1] = 1; if (row[N - m] === 1) return fmt(N); } } return "none"; },
  "rank.other_end": (t) => { const [N, r] = n(t); const row = Array.from({ length: N }, (_, i) => i + 1); return fmt(row.reverse().indexOf(r) + 1); },
  "rank.between": (t) => { const [N, p, q] = n(t); const row = Array(N).fill("."); row[p - 1] = "A"; row[N - q] = "B"; const a = row.indexOf("A"), b = row.indexOf("B"); return fmt(Math.abs(b - a) - 1); },
  "rank.order": (t) => { const people = [...new Set([...t.matchAll(/([A-Z][a-z]+) is (?:taller|shorter) than ([A-Z][a-z]+)/g)].flatMap((m) => [m[1], m[2]]))]; const rel = [...t.matchAll(/([A-Z][a-z]+) is (taller|shorter) than ([A-Z][a-z]+)/g)]; const ok = perms(people).filter((p) => rel.every((m) => (m[2] === "taller" ? p.indexOf(m[1]) < p.indexOf(m[3]) : p.indexOf(m[1]) > p.indexOf(m[3])))); return agree(ok.map((p) => (/tallest/.test(t) ? p[0] : p[p.length - 1]))); },
  "rank.kth": (t) => { const rel = [...t.matchAll(/([A-Z][a-z]+) scored (more|less) than ([A-Z][a-z]+)/g)]; const people = [...new Set(rel.flatMap((m) => [m[1], m[3]]))]; const k = { second: 2, third: 3, fourth: 4 }[t.match(/the (second|third|fourth) highest/)![1] as "second"]!; const ok = perms(people).filter((p) => rel.every((m) => (m[2] === "more" ? p.indexOf(m[1]) < p.indexOf(m[3]) : p.indexOf(m[1]) > p.indexOf(m[3])))); return agree(ok.map((p) => p[k - 1])); },
  "rank.shift": (t) => { const [k, m, s] = n(t); const N = k + m - 1; const row = Array(N).fill(0); row[k - 1] = 1; const i = row.indexOf(1) + s; return fmt(N - i); },

  "venn.union": (t) => { const [a, b, both] = n(t); const A = new Set(Array.from({ length: a }, (_, i) => i)); const B = new Set(Array.from({ length: b }, (_, i) => i + a - both)); return fmt(new Set([...A, ...B]).size); },
  "venn.only": (t) => { const [a, both] = n(t); const A = Array.from({ length: a }, (_, i) => i), B = new Set(A.slice(0, both)); return fmt(A.filter((x) => !B.has(x)).length); },
  "venn.both": (t) => { const [T, a, b, none] = n(t); const hits: number[] = []; for (let x = 0; x <= Math.min(a, b); x++) if (a + b - x + none === T) hits.push(x); return hits.length === 1 ? fmt(hits[0]) : "ambiguous"; },
  "venn.neither": (t) => { const [T, a, b, both] = n(t); const A = new Set(Array.from({ length: a }, (_, i) => i)); const B = new Set(Array.from({ length: b }, (_, i) => i + a - both)); return fmt(T - new Set([...A, ...B]).size); },
  "venn.three": (t) => { const [A, B, C, ab, bc, ac, abc] = n(t); const people: string[] = []; const add = (k: number, tag: string) => { for (let i = 0; i < k; i++) people.push(tag); }; add(abc, "ABC"); add(ab - abc, "AB"); add(bc - abc, "BC"); add(ac - abc, "AC"); add(A - ab - ac + abc, "A"); add(B - ab - bc + abc, "B"); add(C - ac - bc + abc, "C"); const cnt = (ch: string) => people.filter((p) => p.includes(ch)).length; return cnt("A") === A && cnt("B") === B && cnt("C") === C ? fmt(people.length) : "none"; },
  "venn.only_three": (t) => { const [A, ab, ac, abc] = n(t); for (let only = 0; only <= A; only++) if (only + (ab - abc) + (ac - abc) + abc === A) return fmt(only); return "none"; },

  "ana.num": (t) => { const [a, b, c] = n(t); return agree(FAM.filter((f) => f(a) === b).map((f) => fmt(f(c)))); },
  "ana.letters": (t) => { const [p1, p2, p3] = t.match(/^([A-Z]+) : ([A-Z]+) :: ([A-Z]+)/)!.slice(1); const d = [...p1].map((ch, i) => P(p2[i]) - P(ch)); return [...p3].map((ch, i) => L(P(ch) + d[i])).join(""); },
  // the odd one is the item lacking a property that all the others share (a lone item having a property is not enough)
  "cls.num": (t) => { const xs = n(t); const outs = new Set<number>(); for (const f of PROPS) { const lacking = xs.filter((x) => !f(x)); if (lacking.length === 1) outs.add(lacking[0]); } return outs.size === 1 ? fmt([...outs][0]) : outs.size ? "ambiguous" : "none"; },
  "cls.letters": (t) => { const gs = t.split(": ")[1].split(", "); return oddOne(gs, [(g: string) => [...g].slice(1).map((c, i) => P(c) - P(g[i])), (g: string) => [...g].reduce((a, c) => a + P(c), 0)]); },
};
