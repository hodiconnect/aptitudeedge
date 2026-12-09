import type { ContentChecks } from "./types";

// Independent recomputation of the analytical / DI notes.
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ratio = (a: number, b: number) => `${a / gcd(a, b)} : ${b / gcd(a, b)}`;
const pc = (o: number, n: number) => ((n - o) / o) * 100;

export const CHECKS: Record<string, ContentChecks> = {
  tables: { "examples.easy.0": 150 + 180, "examples.intermediate.0": pc(120, 140), "examples.intermediate.1": (180 + 140) / 2, "examples.hard.0": ratio(330, 260), "practice.0": sum([40, 60, 80]) / 3, "practice.1": pc(50, 65), "practice.2": ratio(120, 80) },
  "bar-graphs": { "examples.easy.0": 120 - 60, "examples.intermediate.0": (90 / 270) * 100, "examples.hard.0": [120, 90, 60].filter((x) => x > 270 / 3).length, "practice.0": sum([30, 50, 70, 50]) / 4, "practice.1": ratio(30, 70), "practice.2": (50 / 100) * 100 },
  "pie-charts": { "examples.easy.0": 0.3 * 60000, "examples.intermediate.0": 25 * 3.6, "examples.hard.0": 0.3 * 60000 - 0.12 * 60000, "practice.0": 15 * 3.6, "practice.1": (72 / 360) * 100, "practice.2": 0.2 * 50000 },
  "line-graphs": { "examples.easy.0": 55 - 40, "examples.intermediate.0": pc(55, 50), "examples.hard.0": ((v: number[], m: string[]) => m[1 + v.slice(1).map((x, i) => (x - v[i]) / v[i]).reduce((bi, g, i, a) => (g > a[bi] ? i : bi), 0)])([40, 55, 50, 70], ["Jan", "Feb", "Mar", "Apr"]), "practice.0": pc(80, 100), "practice.1": sum([10, 20, 30, 40]) / 4, "practice.2": 40 - 50 },
  "caselet-analysis": { "examples.easy.0": 0.4 * 500, "examples.intermediate.0": 0.25 * 0.4 * 500, "examples.hard.0": (1 - 0.4 - 0.15) * 500, "practice.0": 0.3 * 400, "practice.1": 0.5 * 0.3 * 200, "practice.2": 100 - 25 - 35 },
  "data-comparison": { "examples.easy.0": 150 - 120, "examples.intermediate.0": [[120, 150], [140, 130], [160, 170]].filter(([e, i]) => e > i).length, "examples.hard.0": ratio(120 + 140 + 160, 150 + 130 + 170), "practice.0": 500 - 420, "practice.1": ratio(300, 400), "practice.2": [[10, 15], [20, 15]].filter(([a, b]) => a > b).length },
  "logical-data-analysis": {
    "examples.easy.0": new Set([70 + 65, 55 + 80, 60 + 75]).size === 1 ? "All three are equal" : "MISMATCH",
    "examples.intermediate.0": [[70, 65], [55, 80], [62, 75]].filter((r) => r.every((x) => x > 60)).length,
    "examples.hard.0": [[70, 65], [55, 80], [62, 75]].filter((r) => r.some((x) => x > 70)).length,
    "practice.0": [45, 60, 75].filter((x) => x > 50).length, "practice.1": [45, 60, 75].filter((x) => x >= 60).length, "practice.2": Math.max(130, 145, 120),
  },
  "multi-source-data-interpretation": { "examples.easy.0": 0.4 * 500, "examples.intermediate.0": 0.4 * 500 - 0.35 * 500, "examples.hard.0": 500 * 1.2 * 0.4, "practice.0": 0.25 * 800, "practice.1": 400 * 1.1, "practice.2": 0.3 * 500 - 0.2 * 500 },
};
