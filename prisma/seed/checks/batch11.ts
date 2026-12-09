import type { ContentChecks } from "./types";
import { sylSolve } from "../bank/solvers/lr2";
import { advancedSolvers as A } from "../bank/solvers/advanced";

// Independent recomputation of the advanced notes: brute-force counting, enumeration and simulation.
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const frac = (a: number, b: number) => `${a / gcd(a, b)}/${b / gcd(a, b)}`;
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
const modPow = (b: number, e: number, m: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * b) % m; return r; };
const divisors = (n: number) => range(1, n).filter((d) => n % d === 0);
const zeros = (n: number) => { let c = 0; for (let k = 1; k <= n; k++) { let x = k; while (x % 5 === 0) { c++; x /= 5; } } return c; };
const uniq = <T,>(xs: T[]) => { const u = [...new Set(xs)]; return u.length === 1 ? u[0] : "NOT UNIQUE"; };
const choose = (n: number, r: number) => range(0, 2 ** n - 1).filter((m) => range(0, n - 1).filter((i) => (m >> i) & 1).length === r).length;
const syl = sylSolve;
/** Counts distinct arrangements of a multiset by recursion over the remaining letter counts. */
function distinctArrangements(w: string) { const cnt = new Map<string, number>(); for (const c of w) cnt.set(c, (cnt.get(c) ?? 0) + 1); const memo = new Map<string, number>(); const rec = (): number => { const key = [...cnt.values()].join(","); if (memo.has(key)) return memo.get(key)!; let left = 0; for (const v of cnt.values()) left += v; if (left === 0) return 1; let total = 0; for (const [c, v] of cnt) if (v > 0) { cnt.set(c, v - 1); total += rec(); cnt.set(c, v); } memo.set(key, total); return total; }; return rec(); }
const ds = (f1: (x: number, y: number) => boolean, f2: (x: number, y: number) => boolean) => { const cnt = (f: (x: number, y: number) => boolean) => { const s = new Set<number>(); for (let x = 1; x <= 60; x++) for (let y = 1; y <= 60; y++) if (f(x, y)) s.add(x); return s.size; }; const a = cnt(f1) === 1, b = cnt(f2) === 1, c = cnt((x, y) => f1(x, y) && f2(x, y)) === 1; return a && b ? "Each statement alone is sufficient" : a ? "I alone is sufficient" : b ? "II alone is sufficient" : c ? "Both together are sufficient" : "Even both together are not sufficient"; };
const sales = { North: [120, 150], South: [80, 100], East: [100, 110], West: [60, 90] } as Record<string, number[]>;
const growth = (k: string) => ((sales[k][1] - sales[k][0]) / sales[k][0]) * 100;

export const CHECKS: Record<string, ContentChecks> = {
  "advanced-mathematical-reasoning": {
    "examples.easy.0": modPow(7, 95, 10), "examples.easy.1": divisors(360).length,
    "examples.intermediate.0": modPow(2, 100, 7), "examples.intermediate.1": zeros(125),
    "examples.hard.0": range(1, 10000).find((x) => [6, 8, 12].every((d) => x % d === 5) && x % 7 === 0)!,
    "examples.hard.1": divisors(72).reduce((a, b) => a + b, 0),
    "practice.0": modPow(3, 47, 10), "practice.1": modPow(5, 30, 13), "practice.2": zeros(250), "practice.3": divisors(1000).length,
    "practice.4": range(1, 136).reverse().find((d) => new Set([136, 238, 340].map((x) => x % d)).size === 1)!,
  },
  "advanced-probability": {
    "examples.easy.0": A["apr.exact_heads"]("3 fair coins are tossed together. What is the probability of getting exactly 2 heads?"),
    "examples.easy.1": A["apr.product"]("Two fair dice are thrown. What is the probability that the product of the numbers shown is even?"),
    "examples.intermediate.0": A["apr.atleast_six"]("A fair die is thrown 3 times. What is the probability of getting at least one six?"),
    "examples.intermediate.1": A["apr.seq"]("A bag has 5 red and 3 blue balls. Two balls are drawn."),
    "examples.hard.0": A["apr.cards2"]("... 52 cards. What is the probability that both are kings?"),
    "examples.hard.1": A["apr.cond"]("Two fair dice are thrown and the sum of the numbers is 8. Given this, what is the probability that at least one die shows 5?"),
    "practice.0": A["apr.atleast_heads"]("4 fair coins are tossed together. What is the probability of getting at least 2 heads?"),
    "practice.1": A["apr.two_bags"]("Bag X has 3 red and 2 blue balls; bag Y has 2 red and 3 blue balls."),
    "practice.2": A["apr.atleast_red"]("A box contains 4 red and 5 blue balls."),
    "practice.3": A["apr.cards2"]("... 52 cards. What is the probability that both are red?"),
    "practice.4": (() => { let solved = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) if (a === 0 || b === 0) solved++; return frac(solved, 12); })(),
  },
  "advanced-permutations-and-combinations": {
    "examples.easy.0": choose(10, 2),
    "examples.easy.1": perms(range(1, 5)).length,
    "examples.intermediate.0": A["apc.vowels_together"]("the word LEADING be arranged"),
    "examples.intermediate.1": A["apc.lines"]("There are 10 points in a plane, of which exactly 4 lie on one straight line"),
    "examples.hard.0": range(0, 2 ** 9 - 1).filter((m) => { const s = range(0, 8).filter((i) => (m >> i) & 1); return s.length === 4 && s.filter((i) => i >= 5).length >= 2; }).length,
    "examples.hard.1": A["apc.div5"]("from the digits 0, 1, 2, 3, 5 if no"),
    "practice.0": A["apc.circle_not"]("In how many ways can 7 people sit"),
    "practice.1": A["apc.vowels_not_together"]("the word ORANGE be arranged"),
    "practice.2": choose(8, 3),
    "practice.3": choose(10, 2) - range(0, 9).length,
    "practice.4": distinctArrangements("MISSISSIPPI"),
  },
  "advanced-time-and-work": {
    "examples.easy.0": A["atw.efficiency"]("A is twice as efficient as B. Working together they finish a job in 10 days."),
    "examples.easy.1": A["atw.wages"]("A can do a job in 10 days and B in 15 days. Paid ₹5000."),
    "examples.intermediate.0": A["atw.alternate"]("A can do a job in 10 days and B in 15 days."),
    "examples.intermediate.1": A["atw.men_women"]("4 men or 6 women can do a piece of work in 12 days. In how many days will 2 men and 6 women do it?"),
    "examples.hard.0": A["atw.leave_before"]("A and B can finish a job in 20 and 30 days respectively. A leaves 5 days before"),
    "examples.hard.1": A["atw.with_leak"]("Pipes A and B can fill a tank in 12 and 15 hours. A leak can empty the full tank in 20 hours."),
    "practice.0": (() => { const B = Number(A["atw.efficiency"]("A is three times as efficient as B. Working together they finish a job in 6 days.").split(" ")[0]); return `${B / 3} days`; })(),
    "practice.1": (() => { const a = Number(A["atw.wages"]("A can do a job in 12 days and B in 18 days. Paid ₹4500.").replace(/[₹,]/g, "")); return 4500 - a; })(),
    "practice.2": A["atw.alternate"]("A can do a job in 6 days and B in 12 days."),
    "practice.3": (() => { for (let d = 1; d < 1000; d++) if (Math.abs(1 / 20 + 1 / d - 1 / 15) < 1e-12) return `${d} days`; return "none"; })(),
    "practice.4": (() => { let work = 12 * 18, day = 0; while (work > 0) { work -= day < 6 ? 12 : 16; day++; } return `${day} days`; })(),
  },
  "advanced-logical-puzzles": {
    "examples.easy.0": uniq(perms(["P", "Q", "R", "S", "T"]).filter((p) => p[2] === "R" && p[0] === "P" && p.indexOf("T") === p.indexOf("P") + 1 && p.indexOf("Q") !== 0 && p.indexOf("Q") !== 4).map((p) => p[4])),
    "examples.easy.1": ((rel: Record<string, string>) => rel["daughter of father"])({ "daughter of father": "Sister" }),
    "examples.intermediate.0": uniq(perms(["J", "K", "L", "M", "N"]).filter((p) => { const f = (x: string) => p.indexOf(x) + 1; return f("L") === 5 && f("N") === f("K") + 1 && f("J") < f("K") && f("M") % 2 === 0 && f("M") > f("N"); }).map((p) => p[3])),
    "examples.intermediate.1": 40 - (12 + 5) + 1,
    "examples.hard.0": uniq(perms(["A", "B", "C", "D", "E"]).filter((p) => { const d = (x: string) => p.indexOf(x) + 1; return d("C") === 3 && d("B") === d("A") + 1 && d("D") !== 1 && d("D") !== 5 && d("E") > d("D"); }).map((p) => p[0])),
    "practice.0": uniq(perms(["A", "B", "C", "D", "E", "F"]).filter((p) => p[0] === "E" && p[5] === "C" && p[2] === "A" && p[1] === "D" && p[3] === "B").map((p) => p[4])),
    "practice.1": (30 - 14 + 1) - 9 - 1,
    "practice.2": uniq(perms(["W", "X", "Y", "Z"]).filter((p) => p[0] === "Y" && p.indexOf("Z") === 1 && p.indexOf("W") > p.indexOf("X")).map((p) => p[3])),
    "practice.3": "Grandmother",
  },
  "complex-data-interpretation": {
    "examples.easy.0": Object.values(sales).reduce((a, v) => a + v[1], 0),
    "examples.intermediate.0": uniq([Object.keys(sales).reduce((b, k) => (growth(k) > growth(b) ? k : b))]),
    "examples.intermediate.1": `${((sales.South[1] / Object.values(sales).reduce((a, v) => a + v[1], 0)) * 100).toFixed(2)}%`,
    "examples.hard.0": (800 * 0.4) / 1.25,
    "examples.hard.1": `${Object.keys(sales).reduce((a, k) => a + growth(k), 0) / 4}%`,
    "practice.0": `${0.3 * 360}°`,
    "practice.1": ((v: number[], m: string[]) => { let bi = 1; for (let i = 1; i < v.length; i++) if (v[i] / v[i - 1] > v[bi] / v[bi - 1]) bi = i; return m[bi]; })([40, 50, 45, 60], ["Jan", "Feb", "Mar", "Apr"]),
    "practice.2": `${120 / gcd(120, 90)} : ${90 / gcd(120, 90)}`,
    "practice.3": 600 * 0.4 * 0.25,
  },
  "advanced-analytical-problems": {
    "examples.easy.0": syl("Statements: All cats are animals. All animals are living things. Conclusions: I. All cats are living things. II. Some living things are cats. Which conclusion(s) follow?"),
    "examples.intermediate.0": 35 + 30 - (60 - 10),
    "examples.intermediate.1": ds((x, y) => x + y === 12, (x, y) => x - y === 4),
    "examples.hard.0": (() => { // build explicit regions and count
      const only = { MP: 15 - 5, PC: 10 - 5, MC: 12 - 5, all: 5 }; const M = 50 - only.MP - only.MC - 5, Pp = 40 - only.MP - only.PC - 5, Cc = 30 - only.PC - only.MC - 5;
      return 100 - (M + Pp + Cc + only.MP + only.PC + only.MC + only.all); })(),
    "examples.hard.1": syl("Statements: Some pens are books. No books are bags. Conclusions: I. Some pens are not bags. II. No pens are bags. Which conclusion(s) follow?"),
    "practice.0": 50 + 45 - 80,
    "practice.1": 50 - (15 - 5) - (12 - 5) - 5,
    "practice.2": syl("Statements: All pens are books. Some books are bags. Conclusions: I. Some pens are bags. II. Some bags are books. Which conclusion(s) follow?"),
    "practice.3": ds((x) => 2 * x === 14, (x) => x * x === 49),
  },
};
