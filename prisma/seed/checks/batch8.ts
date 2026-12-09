import type { ContentChecks } from "./types";
import { bloodSolve, sylSolve } from "../bank/solvers/lr2";

// Independent recomputation: relation-chain composition, Venn-model enumeration, brute-force rows and sets.
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
const unionSize = (a: number, b: number, both: number) => new Set([...Array.from({ length: a }, (_, i) => i), ...Array.from({ length: b }, (_, i) => i + a - both)]).size;
const isSq = (x: number) => Number.isInteger(Math.sqrt(x)), isCube = (x: number) => Math.round(Math.cbrt(x)) ** 3 === x;
const isPrime = (x: number) => x > 1 && Array.from({ length: x - 2 }, (_, i) => i + 2).every((d) => x % d);
const lacking = (xs: number[], f: (x: number) => boolean) => { const l = xs.filter((x) => !f(x)); return l.length === 1 ? l[0] : NaN; };
const P = (c: string) => c.charCodeAt(0) - 64, L = (p: number) => String.fromCharCode(64 + p);
const syl = (s: string) => ({ "Only conclusion I follows": "Follows", "Both I and II follow": "Follows" } as Record<string, string>)[sylSolve(s)] ?? "Does not follow";

export const CHECKS: Record<string, ContentChecks> = {
  "blood-relations": {
    "examples.easy.0": bloodSolve("A is the father of B. B is the father of C. How is A related to C?"),
    "examples.intermediate.0": bloodSolve("P is the brother of Q. Q is the mother of R. How is P related to R?"),
    "examples.intermediate.1": bloodSolve("X is the husband of Y. Y is the daughter of Z. How is X related to Z?"),
    "examples.hard.0": bloodSolve("M is the son of N. N is the sister of O. O is the father of P. How is M related to P?"),
    "practice.0": bloodSolve("A is the sister of B. B is the son of C. How is A related to C?"),
    "practice.1": bloodSolve("D is the mother of E. E is the wife of F. How is D related to F?"),
    "practice.2": bloodSolve("G is the son of H. H is the brother of I. How is G related to I?"),
  },
  "ranking-and-ordering": {
    "examples.easy.0": (() => { for (let N = 1; N < 100; N++) if (N - 12 + 1 === 9) return N; return NaN; })(),
    "examples.intermediate.0": Array.from({ length: 45 }, (_, i) => i + 1).reverse().indexOf(18) + 1,
    "examples.intermediate.1": perms(["A", "B", "C", "D"]).filter((p) => p.indexOf("A") < p.indexOf("B") && p.indexOf("C") > p.indexOf("B") && p.indexOf("D") < p.indexOf("A")).map((p) => p[3])[0],
    "examples.hard.0": (() => { const row = Array(40).fill(""); row[14] = "P"; row[40 - 12] = "Q"; return row.indexOf("Q") - row.indexOf("P") - 1; })(),
    "practice.0": (() => { for (let N = 1; N < 100; N++) if (N - 7 + 1 === 14) return N; return NaN; })(),
    "practice.1": Array.from({ length: 30 }, (_, i) => i + 1).reverse().indexOf(11) + 1,
    "practice.2": perms(["P", "Q", "R", "S"]).filter((p) => p.indexOf("P") < p.indexOf("Q") && p.indexOf("R") < p.indexOf("P") && p.indexOf("Q") < p.indexOf("S")).map((p) => p[0])[0],
  },
  "venn-diagrams": {
    "examples.easy.0": unionSize(25, 20, 8),
    "examples.intermediate.0": [...Array(31).keys()].find((x) => unionSize(35, 30, x) === 60 - 10) ?? NaN,
    "examples.intermediate.1": 30 - 12,
    "examples.hard.0": (() => { const p: string[] = []; const add = (k: number, s: string) => { for (let i = 0; i < k; i++) p.push(s); }; add(5, "ABC"); add(15 - 5, "AB"); add(12 - 5, "BC"); add(10 - 5, "AC"); add(40 - 15 - 10 + 5, "A"); add(35 - 15 - 12 + 5, "B"); add(30 - 10 - 12 + 5, "C"); return p.length; })(),
    "practice.0": unionSize(30, 25, 10),
    "practice.1": 100 - unionSize(60, 50, 20),
    "practice.2": 40 - 15,
  },
  syllogisms: {
    "examples.easy.0": sylSolve("Statements: All cats are animals. All animals are living things. Conclusions: I. All cats are living things. II. Some living things are cats. Which conclusion(s) follow?"),
    "examples.intermediate.0": sylSolve("Statements: Some pens are books. All books are bags. Conclusions: I. Some pens are bags. II. All bags are pens. Which conclusion(s) follow?"),
    "examples.hard.0": sylSolve("Statements: Some chairs are tables. Some tables are desks. Conclusions: I. Some chairs are desks. II. No chairs are desks. Which conclusion(s) follow?"),
    "practice.0": syl("Statements: All roses are flowers. No flowers are trees. Conclusions: I. No roses are trees. II. Some trees are flowers. Which conclusion(s) follow?"),
    "practice.1": syl("Statements: Some boys are students. All students are smart. Conclusions: I. Some boys are smart. II. All smart are boys. Which conclusion(s) follow?"),
    "practice.2": syl("Statements: All pens are pencils. Conclusions: I. All pencils are pens. II. No pens are pencils. Which conclusion(s) follow?"),
  },
  analogies: {
    "examples.easy.0": 7 * 7,
    "examples.intermediate.0": 8 * 8 - 1,
    "examples.intermediate.1": [..."KM"].map((c, i) => L(P(c) + P("FH"[i]) - P("AC"[i]))).join(""),
    "examples.hard.0": 5 ** 3 + 1,
    "practice.0": 4 ** 3,
    "practice.1": 7 * 7 - 1,
    "practice.2": [..."LN"].map((c, i) => L(P(c) + P("GI"[i]) - P("BD"[i]))).join(""),
  },
  classification: {
    "examples.easy.0": lacking([16, 25, 36, 48, 64], isSq),
    "examples.intermediate.0": lacking([11, 13, 17, 21, 23], isPrime),
    "examples.intermediate.1": ["ACE", "BDF", "GIK", "MOP"].find((g) => P(g[2]) - P(g[1]) !== P(g[1]) - P(g[0]))!,
    "examples.hard.0": lacking([27, 64, 125, 196, 343], isCube),
    "practice.0": lacking([8, 27, 64, 100, 125], isCube),
    "practice.1": lacking([2, 3, 5, 9, 11], isPrime),
    "practice.2": lacking([14, 21, 35, 45, 49], (x) => x % 7 === 0),
  },
};
