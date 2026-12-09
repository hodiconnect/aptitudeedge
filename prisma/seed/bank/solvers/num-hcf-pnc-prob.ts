import { nums, fmt, unit, frac } from "../core";

// Independent solvers: brute-force enumeration over the question text only.
type S = (t: string) => string;
const n = nums;
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const largest = (pred: (d: number) => boolean, hi: number) => { for (let d = hi; d >= 1; d--) if (pred(d)) return d; return NaN; };
const least = (pred: (x: number) => boolean, lo = 1) => { for (let x = lo; x < 1e7; x++) if (pred(x)) return x; return NaN; };
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
function count(nn: number, r: number, ordered: boolean) { let c = 0; const rec = (start: number, left: number, used: Set<number>) => { if (left === 0) { c++; return; } for (let i = ordered ? 0 : start; i < nn; i++) if (!used.has(i)) { used.add(i); rec(i + 1, left - 1, used); used.delete(i); } }; rec(0, r, new Set()); return c; }
const word = (t: string) => (t.match(/\b([A-Z]{3,})\?/) ?? [])[1] ?? "";
const NUMW: Record<string, number> = { Two: 2, Three: 3, Four: 4 };
const dice2 = range(1, 6).flatMap((a) => range(1, 6).map((b) => [a, b]));
const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const deck = ["spade", "heart", "diamond", "club"].flatMap((s) => RANKS.map((r) => ({ s, r, red: s === "heart" || s === "diamond", face: ["J", "Q", "K"].includes(r) })));

function dieTest(t: string): (x: number) => boolean {
  const g = t.match(/greater than (\d+)/), l = t.match(/less than (\d+)/);
  if (/even number/.test(t)) return (x) => x % 2 === 0;
  if (/odd number/.test(t)) return (x) => x % 2 === 1;
  if (/prime/.test(t)) return (x) => x > 1 && range(2, x - 1).every((d) => x % d);
  if (/multiple of 3/.test(t)) return (x) => x % 3 === 0;
  if (/perfect square/.test(t)) return (x) => Number.isInteger(Math.sqrt(x));
  if (g) return (x) => x > Number(g[1]);
  if (l) return (x) => x < Number(l[1]);
  return () => false;
}
function cardTest(t: string): (c: (typeof deck)[number]) => boolean {
  const e = t.split("that it is ")[1] ?? "";
  if (/queen of hearts/.test(e)) return (c) => c.r === "Q" && c.s === "heart";
  if (/black king/.test(e)) return (c) => c.r === "K" && !c.red;
  if (/red face card/.test(e)) return (c) => c.red && c.face;
  if (/face card/.test(e)) return (c) => c.face;
  if (/heart or a diamond/.test(e)) return (c) => c.s === "heart" || c.s === "diamond";
  if (/numbered card/.test(e)) return (c) => /^\d+$/.test(c.r);
  if (/king/.test(e)) return (c) => c.r === "K";
  if (/ace/.test(e)) return (c) => c.r === "A";
  if (/red card/.test(e)) return (c) => c.red;
  if (/spade/.test(e)) return (c) => c.s === "spade";
  return () => false;
}
const pairs = (r: number, b: number) => { const balls = [...Array(r).fill("R"), ...Array(b).fill("B")]; const out: string[][] = []; for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) out.push([balls[i], balls[j]]); return out; };

export const numHcfPncProbSolvers: Record<string, S> = {
  "ns.sum_n": (t) => { const [N] = n(t); let s = 0; for (let i = 1; i <= N; i++) s += i; return fmt(s); },
  "ns.rem_digit": (t) => { const [N, d] = n(t); let r = N; while (r >= d) r -= d; return fmt(r); },
  "ns.unit_prod": (t) => fmt(Number(n(t).reduce((a, x) => a * BigInt(x), BigInt(1)) % BigInt(10))),
  "ns.unit_pow": (t) => { const [b, e] = n(t); return fmt(Number(BigInt(b) ** BigInt(e) % BigInt(10))); },
  "ns.factors": (t) => { const [N] = n(t); return fmt(range(1, N).filter((d) => N % d === 0).length); },
  "ns.smallest_add": (t) => { const [N, d] = n(t); return fmt(least((k) => (N + k) % d === 0, 0)); },
  "ns.sum_sq": (t) => { const [N] = n(t); return fmt(range(1, N).reduce((a, x) => a + x * x, 0)); },
  "ns.rem_power_of_n": (t) => { const [r, d] = n(t); const k = /cube/.test(t) ? 3 : 2; const rs = new Set(range(0, 30).map((q) => Number(BigInt(d * q + r) ** BigInt(k) % BigInt(d)))); return rs.size === 1 ? fmt([...rs][0]) : "ambiguous"; },
  "ns.trailing_zeros": (t) => { const [N] = n(t); let f = BigInt(1); for (let i = BigInt(2); i <= BigInt(N); i++) f *= i; const s = f.toString(); return fmt(s.length - s.replace(/0+$/, "").length); },
  "ns.pow_rem": (t) => { const [a, e, m] = n(t); return fmt(Number(BigInt(a) ** BigInt(e) % BigInt(m))); },

  "hcf.two": (t) => { const [a, b] = n(t); return fmt(largest((d) => a % d === 0 && b % d === 0, Math.min(a, b))); },
  "hcf.lcm_two": (t) => { const [a, b] = n(t); return fmt(least((x) => x % a === 0 && x % b === 0)); },
  "hcf.product_rule": (t) => { const [h, L, a] = n(t); const hits = range(1, L).filter((b) => largest((d) => a % d === 0 && b % d === 0, Math.min(a, b)) === h && least((x) => x % a === 0 && x % b === 0) === L); return hits.length === 1 ? fmt(hits[0]) : "ambiguous"; },
  "hcf.bells": (t) => { const xs = n(t); return unit("minutes")(least((m) => xs.every((x) => m % x === 0))); },
  "hcf.tape": (t) => { const xs = n(t); return unit("cm")(largest((d) => xs.every((x) => x % d === 0), Math.min(...xs))); },
  "hcf.same_rem": (t) => { const v = n(t); const r = v[v.length - 1], xs = v.slice(0, -1); return fmt(least((m) => xs.every((x) => m % x === r), r + 1)); },
  "hcf.diff_rem": (t) => { const xs = n(t); return fmt(largest((d) => xs.every((x) => x % d === xs[0] % d), Math.max(...xs) - 1)); },
  "hcf.two_rem": (t) => { const [x, y, r1, r2] = n(t); return fmt(largest((d) => x % d === r1 && y % d === r2, Math.min(x, y))); },

  "pc.row": (t) => { const [N] = n(t); return fmt(perms(range(1, N)).length); },
  "pc.choose": (t) => { const [r, N] = n(t); return fmt(count(N, r, false)); },
  "pc.npr": (t) => { const [N] = n(t); return fmt(count(N, /third/.test(t) ? 3 : 2, true)); },
  "pc.word": (t) => fmt(new Set(perms([...word(t)]).map((p) => p.join(""))).size),
  "pc.circle": (t) => { const [N] = n(t); return fmt(new Set(perms(range(1, N)).map((p) => { const i = p.indexOf(1); return [...p.slice(i), ...p.slice(0, i)].join(); })).size); },
  "pc.digits": (t) => { const [d, , k] = n(t); return fmt(range(10 ** (d - 1), 10 ** d - 1).filter((x) => { const s = String(x); return [...s].every((c) => Number(c) >= 1 && Number(c) <= k) && new Set(s).size === d; }).length); },
  "pc.digits_rep": (t) => { const [d, , k] = n(t); return fmt(range(10 ** (d - 1), 10 ** d - 1).filter((x) => [...String(x)].every((c) => Number(c) >= 1 && Number(c) <= k)).length); },
  "pc.atleast_woman": (t) => { const [r, m, w] = n(t); let c = 0; for (let mask = 0; mask < 1 << (m + w); mask++) { let bits = 0, women = 0; for (let i = 0; i < m + w; i++) if (mask & (1 << i)) { bits++; if (i >= m) women++; } if (bits === r && women >= 1) c++; } return fmt(c); },
  "pc.exact": (t) => { const [a, b, m, w] = n(t); let c = 0; for (let mask = 0; mask < 1 << (m + w); mask++) { let men = 0, women = 0; for (let i = 0; i < m + w; i++) if (mask & (1 << i)) { if (i < m) men++; else women++; } if (men === a && women === b) c++; } return fmt(c); },
  "pc.together": (t) => { const [N] = n(t); return fmt(perms(range(1, N)).filter((p) => Math.abs(p.indexOf(1) - p.indexOf(2)) === 1).length); },

  "pr.die": (t) => { const f = dieTest(t.split("getting ")[1] ?? ""); return frac(range(1, 6).filter(f).length, 6); },
  "pr.card": (t) => { const f = cardTest(t); return frac(deck.filter(f).length, deck.length); },
  "pr.bag_one": (t) => { const [r, b] = n(t); const balls = [...Array(r).fill("red"), ...Array(b).fill("blue")]; const want = /it is red/.test(t) ? "red" : "blue"; return frac(balls.filter((x) => x === want).length, balls.length); },
  "pr.dice_sum": (t) => { const [s] = n(t); return frac(dice2.filter(([a, b]) => a + b === s).length, 36); },
  "pr.coins_atleast": (t) => { const k = NUMW[t.split(" ")[0]]; let c = 0; for (let m = 0; m < 1 << k; m++) if (m) c++; return frac(c, 1 << k); },
  "pr.doublet": () => frac(dice2.filter(([a, b]) => a === b).length, 36),
  "pr.multiple": (t) => { const [, N, k] = n(t); return frac(range(1, N).filter((x) => x % k === 0).length, N); },
  "pr.not_colour": (t) => { const [r, g, b] = n(t); const col = (t.match(/not (red|green|blue)/) ?? [])[1]; const balls = [...Array(r).fill("red"), ...Array(g).fill("green"), ...Array(b).fill("blue")]; return frac(balls.filter((x) => x !== col).length, balls.length); },
  "pr.two_red": (t) => { const [r, b] = n(t); const ps = pairs(r, b); return frac(ps.filter((p) => p[0] === "R" && p[1] === "R").length, ps.length); },
  "pr.one_each": (t) => { const [r, b] = n(t); const ps = pairs(r, b); return frac(ps.filter((p) => p[0] !== p[1]).length, ps.length); },
  "pr.dice_gt": (t) => { const [s] = n(t); return frac(dice2.filter(([a, b]) => a + b > s).length, 36); },
};
