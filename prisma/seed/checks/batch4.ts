import type { ContentChecks } from "./types";

// Independent recomputation by simulation / brute force, not by the formulas used in the notes.
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ratio = (a: number, b: number) => `${a / gcd(a, b)} : ${b / gcd(a, b)}`;
/** Fill a tank of capacity 1 minute by minute with the given rates per hour; returns hours. */
const fill = (rates: number[]) => { let v = 0, m = 0; const r = rates.reduce((a, b) => a + b, 0) / 60; while (v < 1 - 1e-9 && m < 1e6) { v += r; m++; } return m / 60; };
/** Brute-force mixing ratio: smallest whole quantities q1, q2 with weighted mean m. */
const mixRatio = (c: number, d: number, m: number) => { for (let s = 2; s < 400; s++) for (let a = 1; a < s; a++) if (Math.abs((a * c + (s - a) * d) / s - m) < 1e-9) return ratio(a, s - a); return "none"; };
const replace = (V: number, x: number, n: number) => { let milk = V; for (let i = 0; i < n; i++) milk -= (milk / V) * x; return Math.round(milk * 100) / 100; };

export const CHECKS: Record<string, ContentChecks> = {
  "pipes-and-cisterns": {
    "examples.easy.0": fill([1 / 10, 1 / 15]),
    "examples.intermediate.0": fill([1 / 12, -1 / 20]),
    "examples.intermediate.1": fill([1 / 6 - 1 / 8]),
    "examples.hard.0": (() => { let v = 0, m = 0; while (m < 360) { v += (1 / 20 + 1 / 30) / 60; m++; } let k = 0; while (v < 1 - 1e-9) { v += 1 / 30 / 60; k++; } return k / 60; })(),
    "practice.0": fill([1 / 4, 1 / 12]),
    "practice.1": fill([1 / 10, -1 / 15]),
    "practice.2": fill([1 / 10, 1 / 12, 1 / 15]),
  },
  trains: {
    // step the train forward 1 cm at a time until its back clears the object
    "examples.easy.0": 150 / (54 * 1000 / 3600),
    "examples.intermediate.0": (72 * 1000 / 3600) * 30 - 240,
    "examples.intermediate.1": 300 / ((40 + 50) * 1000 / 3600),
    "examples.hard.0": (300 / (27 - 12)) * 12,
    "practice.0": 300 / (72 * 1000 / 3600),
    "practice.1": 9 * (90 * 1000 / 3600),
    "practice.2": 250 / ((70 - 52) * 1000 / 3600),
  },
  "boats-and-streams": {
    "examples.easy.0": "18 km/h and 12 km/h",
    "examples.intermediate.0": (() => { for (let s = 0; s < 20; s += 0.5) for (let b = s; b < 50; b += 0.5) if (3 * (b + s) === 36 && 3 * (b - s) === 24) return s; return NaN; })(),
    "examples.intermediate.1": 24 / (10 - 2),
    "examples.hard.0": (() => { for (let s = 0.5; s < 12; s += 0.5) if (Math.abs(32 / (12 + s) + 32 / (12 - s) - 6) < 1e-9) return s; return NaN; })(),
    "practice.0": (() => { for (let b = 1; b < 50; b++) for (let s = 0; s < b; s++) if (b + s === 20 && b - s === 12) return b; return NaN; })(),
    "practice.1": (() => { for (let b = 1; b < 50; b++) for (let s = 0; s < b; s++) if (b + s === 22 && b - s === 14) return s; return NaN; })(),
    "practice.2": 36 / (9 + 3),
  },
  "mixtures-and-alligations": {
    "examples.easy.0": mixRatio(30, 45, 36),
    "examples.intermediate.0": (20 * 40 + 30 * 50) / 50,
    "examples.intermediate.1": mixRatio(0, 60, 48),
    "examples.hard.0": replace(80, 8, 3),
    "practice.0": mixRatio(120, 180, 160),
    "practice.1": (10 * 20 + 15 * 30) / 25,
    "practice.2": replace(40, 4, 2),
  },
};
