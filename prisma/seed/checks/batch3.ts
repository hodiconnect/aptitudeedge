import type { ContentChecks } from "./types";

const solve = (f: (x: number) => number, lo = 0, hi = 1e6, step = 1) => { for (let x = lo; x <= hi; x += step) if (Math.abs(f(x)) < 1e-9) return x; return NaN; };
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

export const CHECKS: Record<string, ContentChecks> = {
  averages: {
    "examples.easy.0": avg([12, 18, 25, 30, 15]),
    "examples.easy.1": 25 * 8,
    "examples.intermediate.0": 31 * 16 - 30 * 15,
    "examples.intermediate.1": (40 * 60 + 60 * 70) / 100,
    "examples.hard.0": solve((w) => (w - 65) / 8 - 2.5),
    "examples.hard.1": solve((x) => 16 * x + 87 - 17 * (x + 3)) + 3,
    "practice.0": avg(Array.from({ length: 50 }, (_, i) => i + 1)),
    "practice.1": 5 * 18 - 4 * 16,
    "practice.2": 3 * 40 - 35 - 42,
  },
  "problems-on-ages": {
    "examples.easy.0": solve((s) => s + (s + 30) - 50),
    "examples.intermediate.0": 4 * solve((x) => 6 * (4 * x + 6) - 5 * (5 * x + 6), 1),
    "examples.hard.0": solve((d) => { for (let m = d; m < 200; m++) if (m - 10 === 4 * (d - 10) && m + 10 === 2 * (d + 10)) return 0; return 1; }, 11),
    "practice.0": solve((b) => b + b + 5 - 35),
    "practice.1": 4 * solve((x) => 5 * (3 * x + 5) - 4 * (4 * x + 5), 1),
    "practice.2": solve((s) => 3 * s + 12 - 2 * (s + 12), 1),
  },
  "time-and-work": {
    // simulate day by day with fractional work
    "examples.easy.0": solve((d) => d * (1 / 12 + 1 / 24) - 1, 1),
    "examples.intermediate.0": 1 / (1 / 12 - 1 / 20),
    "examples.intermediate.1": (10 * 12 * 8) / (8 * 10),
    "examples.hard.0": Math.abs((1 - 4 * (1 / 15 + 1 / 20)) / (1 / 20) - 32 / 3) < 1e-9 ? "10⅔" : "MISMATCH",
    "examples.hard.1": (() => { const b = 1 / (14 * 3); return 1 / (2 * b); })(),
    "practice.0": 1 / (1 / 10 + 1 / 15 + 1 / 30),
    "practice.1": (12 * 18) / 27,
    "practice.2": 1 / (1 / 8 - 1 / 12),
  },
};
