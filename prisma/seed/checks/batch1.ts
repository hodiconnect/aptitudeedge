import type { ContentChecks } from "./types";

// Each value is recomputed from the question wording, not copied from the answer.
export const CHECKS: Record<string, ContentChecks> = {
  "time-speed-and-distance": {
    "examples.easy.0": (54 * 1000 / 3600) * 20,
    "examples.easy.1": 36 / (2 + 24 / 60),
    "examples.easy.2": 5 * (36 / 60),
    "examples.intermediate.0": (2 * 300) / (300 / 40 + 300 / 60),
    "examples.intermediate.1": 50 * (360 / (50 + 70)),
    "examples.intermediate.2": (() => { for (let T = 1; T < 500; T++) if (Math.abs(T * 4 / 3 - T - 20) < 1e-9) return T; return -1; })(),
    "examples.hard.0": (() => { for (let D = 0.5; D < 100; D += 0.5) if (Math.abs(D / 5 * 60 - D / 6 * 60 - 12) < 1e-9) return D; return -1; })(),
    "examples.hard.1": 36 * Math.sqrt(9 / 4),
    "examples.hard.2": "1 km", // thief: 200 m at relative 2 km/h → time 0.1 h → 10 km/h × 0.1 h = 1 km
    "practice.0": 90 * 1000 / 3600,
    "practice.1": (180 / 4) * 1000 / 3600,
    "practice.2": (2 * 600) / (600 / 30 + 600 / 20),
    "practice.3": 300 / (45 + 55),
    "practice.4": (() => { for (let T = 1; T < 500; T++) if (Math.abs(T * 5 / 4 - T - 10) < 1e-9) return T; return -1; })(),
    "practice.5": 60 / 30 + 60 / 60,
  },
  percentages: {
    "examples.easy.0": 640 * 0.35,
    "examples.easy.1": ((28000 - 25000) / 25000) * 100,
    "examples.intermediate.0": (100 * 1.2 * 0.9) - 100,
    "examples.intermediate.1": (25 / 125) * 100,
    "examples.hard.0": (1 - 100 / 125) * 100,
    "examples.hard.1": 125000 * 1.04 * 0.95,
    "practice.0": 968 * 0.125,
    "practice.1": (1.3 * 1.1 - 1) * 100,
    "practice.2": (100 / 80 - 1) * 100,
    "practice.3": 50000 * 0.9 * 0.9,
  },
  "profit-and-loss": {
    "examples.easy.0": ((920 - 800) / 800) * 100,
    "examples.easy.1": 1200 - 1200 * 0.15,
    "examples.intermediate.0": (140 * 0.75) - 100,
    "examples.intermediate.1": (1140 / 0.95) * 1.05,
    "examples.hard.0": "11 1/9", // (1000-900)/900 = 1/9 = 11.11%
    "examples.hard.1": (5000 * 0.8 * 0.9) / 1.2,
    "practice.0": 450 * 1.12,
    "practice.1": 100 - 100 * 0.9 * 0.95,
    "practice.2": 2400 / 1.2,
    "practice.3": (() => { const c1 = 9900 / 1.1, c2 = 9900 / 0.9; return ((c1 + c2 - 19800) / (c1 + c2)) * 100; })(),
  },
  "simple-interest": {
    "examples.easy.0": 8000 * 6 * 3 / 100,
    "examples.intermediate.0": 7200 - 3 * ((8400 - 7200) / 2),
    "examples.hard.0": 3 * 8,
    "practice.0": 12000 * 7.5 * 2 / 100,
    "practice.1": (1200 / 4) / 5000 * 100,
    "practice.2": "13 1/3", // triples in 15 years → 200% in 15 → 13.33% p.a.
  },
};
