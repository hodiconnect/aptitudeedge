import type { ContentChecks } from "./types";
import { fmt, gcd } from "../bank/core";

const ratio = (...xs: number[]) => { const g = xs.reduce((a, b) => gcd(a, b)); return xs.map((x) => x / g).join(" : "); };
const solve = (f: (x: number) => number, lo = 0, hi = 1e7, step = 1) => { for (let x = lo; x <= hi; x += step) if (Math.abs(f(x)) < 1e-9) return x; return NaN; };

export const CHECKS: Record<string, ContentChecks> = {
  "compound-interest": {
    "examples.easy.0": 10000 * 1.1 * 1.1 - 10000,
    "examples.easy.1": 8000 * 1.05 * 1.05,
    "examples.intermediate.0": 16000 * 1.05 * 1.05 - 16000,
    "examples.intermediate.1": solve((P) => P * 1.21 - P - P * 0.2 - 50),
    "examples.hard.0": `${Math.log2(8) * 5} years`,
    "examples.hard.1": (10000 * 1.1 ** 3 - 10000) - 10000 * 0.1 * 3,
    "practice.0": 5000 * 1.2 ** 2 - 5000,
    "practice.1": 10000 * 1.1 ** 3,
    "practice.2": (20000 * 1.05 ** 2 - 20000) - 20000 * 0.05 * 2,
    "practice.3": 100000 * 0.8 ** 2,
  },
  "ratio-and-proportion": {
    "examples.easy.0": `Ravi ₹${fmt(1200 * 3 / 8)}, Meera ₹${fmt(1200 * 5 / 8)}`,
    "examples.easy.1": solve((d) => 4 * d - 6 * 10),
    "examples.intermediate.0": ratio(2 * 4, 3 * 4, 3 * 5),
    "examples.intermediate.1": (() => { const x = solve((x) => 4 * (3 * x + 9) - 3 * (5 * x + 9), 1); return `${3 * x} and ${5 * x}`; })(),
    "examples.hard.0": 6 * solve((x) => 5 * x * 1 + 6 * x * 0.5 + 8 * x * 0.25 - 210, 1),
    "examples.hard.1": Math.sqrt(9 * 64),
    "practice.0": `${360 * 4 / 9} and ${360 * 5 / 9}`,
    "practice.1": (12 * 12) / 8,
    "practice.2": ratio(3 * 6, 4 * 7).replace(/^(\d+) : (\d+)$/, "$1 : $2"),
    "practice.3": fmt(2 * solve((x) => 55 * (2 * x + 4000) - 38 * (3 * x + 4000), 1)),
  },
  partnership: {
    "examples.easy.0": 16000 * 50 / 80,
    "examples.intermediate.0": 28000 * (45 * 12) / (45 * 12 + 60 * 9),
    "examples.hard.0": ratio(20 * 4 + 30 * 8, 40 * 6 + 30 * 6),
    "examples.hard.1": 40000 * 0.1 + 36000 * 50 / 80,
    "practice.0": 25000 * 50 / 100,
    "practice.1": ratio(60 * 12, 80 * 9),
    "practice.2": 18000 * 5 / 3,
  },
};
