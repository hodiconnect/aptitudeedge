import type { ContentChecks } from "./types";

// Independent recomputation by brute-force enumeration.
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const divisors = (n: number) => range(1, n).filter((d) => n % d === 0);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const fr = (a: number, b: number) => { const g = gcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const powMod10 = (b: number, e: number) => Number(BigInt(b) ** BigInt(e) % BigInt(10));
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
function subsets<T>(xs: T[], r: number): T[][] { if (r === 0) return [[]]; if (xs.length < r) return []; const [h, ...t] = xs; return [...subsets(t, r - 1).map((s) => [h, ...s]), ...subsets(t, r)]; }
const distinctArr = (w: string) => new Set(perms([...w]).map((p) => p.join("")));
const largestCommon = (xs: number[]) => Math.max(...range(1, Math.min(...xs)).filter((d) => xs.every((x) => x % d === 0)));
const leastCommon = (xs: number[]) => { for (let n = 1; ; n++) if (xs.every((x) => n % x === 0)) return n; };

const dice2 = range(1, 6).flatMap((a) => range(1, 6).map((b) => [a, b]));
const coins3 = perms([0, 0, 0]).length ? [0, 1].flatMap((a) => [0, 1].flatMap((b) => [0, 1].map((c) => [a, b, c]))) : [];
const deck = ["S", "H", "D", "C"].flatMap((s) => ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"].map((r) => ({ s, r })));

export const CHECKS: Record<string, ContentChecks> = {
  "number-systems": {
    "examples.easy.0": `${7425 % 9 === 0 ? "Yes" : "No"}, digit sum ${[..."7425"].reduce((a, c) => a + Number(c), 0)}`,
    "examples.easy.1": range(1, 20).reduce((a, b) => a + b, 0),
    "examples.intermediate.0": powMod10(7, 95),
    "examples.intermediate.1": divisors(360).length,
    "examples.hard.0": (() => { const rs = new Set(range(0, 50).map((k) => (6 * k + 4) ** 2 % 6)); return rs.size === 1 ? [...rs][0] : NaN; })(),
    "practice.0": range(1, 10).map((k) => 2 * k - 1).reduce((a, b) => a + b, 0),
    "practice.1": powMod10(3, 42),
    "practice.2": divisors(72).length,
  },
  "hcf-and-lcm": {
    "examples.easy.0": `HCF ${largestCommon([24, 36])}, LCM ${leastCommon([24, 36])}`,
    "examples.intermediate.0": range(1, 1000).find((b) => largestCommon([72, b]) === 12 && leastCommon([72, b]) === 360) ?? NaN,
    "examples.intermediate.1": leastCommon([12, 15, 20]),
    "examples.hard.0": range(6, 10000).find((n) => [8, 12, 18].every((d) => n % d === 5)) ?? NaN,
    "examples.hard.1": Math.max(...range(1, 43).filter((d) => 43 % d === 91 % d && 91 % d === 183 % d)),
    "practice.0": largestCommon([84, 126]),
    "practice.1": leastCommon([15, 25, 40]),
    "practice.2": range(3, 10000).find((n) => [6, 9, 15].every((d) => n % d === 2)) ?? NaN,
  },
  "permutations-and-combinations": {
    "examples.easy.0": perms(range(1, 5)).length,
    "examples.easy.1": subsets(range(1, 8), 3).length,
    "examples.intermediate.0": distinctArr("LEVEL").size,
    "examples.intermediate.1": new Set(perms(range(1, 6)).map((p) => { const i = p.indexOf(1); return [...p.slice(i), ...p.slice(0, i)].join(); })).size,
    "examples.hard.0": subsets(["M1", "M2", "M3", "M4", "M5", "W1", "W2", "W3", "W4"], 4).filter((s) => s.some((x) => x[0] === "W")).length,
    "examples.hard.1": [...distinctArr("APPLE")].filter((w) => w.includes("PP")).length,
    "practice.0": perms(range(1, 7)).map((p) => p.slice(0, 2).join()).filter((v, i, a) => a.indexOf(v) === i).length,
    "practice.1": subsets(range(1, 10), 3).length,
    "practice.2": distinctArr("BANANA").size,
  },
  probability: {
    "examples.easy.0": fr(range(1, 6).filter((x) => x % 2 === 0).length, 6),
    "examples.easy.1": fr(deck.filter((c) => c.r === "K").length, deck.length),
    "examples.intermediate.0": fr(dice2.filter(([a, b]) => a + b === 8).length, dice2.length),
    "examples.intermediate.1": fr(coins3.filter((c) => c.includes(1)).length, coins3.length),
    "examples.hard.0": (() => { const balls = ["R", "R", "R", "R", "R", "B", "B", "B", "B"].map((c, i) => c + i); const all = subsets(balls, 2); return fr(all.filter((s) => s.every((b) => b[0] === "R")).length, all.length); })(),
    "practice.0": fr(deck.filter((c) => c.s === "H" || c.s === "D").length, deck.length),
    "practice.1": fr(dice2.filter(([a, b]) => a + b === 7).length, dice2.length),
    "practice.2": fr(3, 3 + 5),
  },
};
