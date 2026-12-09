import type { ContentChecks } from "./types";

// Independent recomputation: JS evaluation of the expressions and brute-force counting.
const ev = (expr: string) => Function(`"use strict"; return (${expr});`)() as number;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ratio = (a: number, b: number) => `${a / gcd(a, b)} : ${b / gcd(a, b)}`;
const hyp = (a: number, b: number) => { for (let c = 1; c < 1000; c++) if (c * c === a * a + b * b) return c; return NaN; };
const diagonals = (n: number) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const gap = j - i; if (gap !== 1 && gap !== n - 1) c++; } return c; };
const PI = 22 / 7;

export const CHECKS: Record<string, ContentChecks> = {
  "simplification-and-approximation": {
    "examples.easy.0": ev("48 / 6 * 2 + 5"),
    "examples.intermediate.0": ev("0.25 * 480 + (3 / 4) * 120"),
    "examples.intermediate.1": ev("98 * 102"),
    "examples.hard.0": ev("Math.round(49.89) * Math.round(20.12) + Math.round(299.7) / Math.round(14.98)"),
    "practice.0": ev("18 + 6 * 4 - 10 / 2"),
    "practice.1": ev("103 ** 2"),
    "practice.2": ev("640 * 15 / 100"),
  },
  mensuration: {
    "examples.easy.0": 24 * 15,
    "examples.easy.1": Math.round(PI * 14 ** 2),
    "examples.intermediate.0": Math.round(PI * 7 * 7 * 10),
    "examples.hard.0": Math.round((1.2 * 1.2 - 1) * 100),
    "examples.hard.1": 2 * 1.5 * 1 * 1000,
    "practice.0": 13 + 13 + 13 + 13,
    "practice.1": 6 * 6 * 6,
    "practice.2": (18 * 10) / 2,
  },
  geometry: {
    "examples.easy.0": 180 - 65 - 45,
    "examples.intermediate.0": hyp(9, 12),
    "examples.intermediate.1": (6 - 2) * 180,
    "examples.hard.0": diagonals(360 / 24),
    "practice.0": 180 - 360 / 8,
    "practice.1": hyp(8, 15),
    "practice.2": diagonals(10),
  },
  "data-interpretation": {
    "examples.easy.0": (120 + 150 + 180) / 3,
    "examples.intermediate.0": ((150 - 120) / 120) * 100,
    "examples.intermediate.1": (30 / 100) * 360,
    "examples.hard.0": ratio(240 + 300 + 330, 200 + 260 + 280),
    "practice.0": ((100 - 80) / 80) * 100,
    "practice.1": (72 / 360) * 100,
    "practice.2": (45 + 55 + 60 + 40) / 4,
  },
};
