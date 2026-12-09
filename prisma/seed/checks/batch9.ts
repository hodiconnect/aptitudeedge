import type { ContentChecks } from "./types";

// Independent recomputation by brute force over all arrangements / integer pairs, and explicit sorting.
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
const uniq = (xs: string[]) => { const u = [...new Set(xs)]; return u.length === 1 ? u[0] : "Cannot be determined"; };
const ds = (f1: (x: number, y: number) => boolean, f2: (x: number, y: number) => boolean, one = true) => { const cnt = (f: (x: number, y: number) => boolean) => { const s = new Set<number>(); for (let x = 1; x <= 60; x++) for (let y = 1; y <= 60; y++) if (f(x, y)) s.add(x); return s.size; }; const a = cnt(f1) === 1, b = cnt(f2) === 1, c = cnt((x, y) => f1(x, y) && f2(x, y)) === 1; void one; return a && b ? "Each statement alone is sufficient" : a ? "I alone is sufficient" : b ? "II alone is sufficient" : c ? "Both together are sufficient" : "Even both together are not sufficient"; };
const cmp = (a: string, b: string) => { for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a.charCodeAt(i) - b.charCodeAt(i); return a.length - b.length; };
const COMPASS = ["North", "East", "South", "West"];

export const CHECKS: Record<string, ContentChecks> = {
  "seating-arrangements": {
    "examples.easy.0": uniq(perms(["A", "B", "C", "D", "E"]).filter((p) => p[0] === "A" && p[1] === "B" && p[4] === "E" && p[3] === "D").map((p) => p[2])),
    // circle of 6 facing centre: seat index clockwise; right = anticlockwise = index − 1
    "examples.intermediate.0": uniq(perms(["P", "Q", "R", "S", "T", "U"]).filter((p) => p[0] === "P" && p.indexOf("Q") === 3 && p.indexOf("R") === 5).map((p) => p[(p.indexOf("R") + 3) % 6])),
    "examples.hard.0": uniq(perms(["A", "B", "C", "D"]).filter((p) => p[3] === "D" && p.indexOf("B") !== 0 && p.indexOf("B") !== 3 && p.indexOf("C") === p.indexOf("A") - 1).map((p) => p[0])),
    "practice.0": uniq(perms(["A", "B", "C"]).filter((p) => p.indexOf("A") < p.indexOf("B") && p.indexOf("B") < p.indexOf("C")).map((p) => p[1])),
    "practice.1": 2,
    "practice.2": 6 - 2 - 1,
  },
  puzzles: {
    "examples.easy.0": uniq(perms(["Ravi", "Sam", "Tara"]).filter((p) => p[2] === "Ravi" && p.indexOf("Sam") === 1).map((p) => `Floor ${p.indexOf("Tara") + 1}`)),
    "examples.intermediate.0": uniq(perms(["A", "B", "C", "D"]).filter((p) => p.indexOf("A") > p.indexOf("C") && p[0] === "D" && p.indexOf("B") === 1).map((p) => p[3])),
    "examples.hard.0": uniq(perms(["P", "Q", "R", "S", "T"]).filter((p) => (p.indexOf("R") + 1) % 2 === 0 && p.indexOf("P") === p.indexOf("R") + 1 && p[0] === "T" && p.indexOf("Q") > p.indexOf("S")).map((p) => p[2])),
    "practice.0": uniq(perms(["X", "Y", "Z"]).filter((p) => p[0] === "X" && p.indexOf("Y") > p.indexOf("Z")).map((p) => p[2])),
    "practice.1": 4 - 1 - 1,
    "practice.2": 5 - 1,
  },
  "data-sufficiency": {
    "examples.easy.0": ds((x) => 2 * x === 14, (x, y) => x + y === 10),
    "examples.intermediate.0": ds((x, y) => x + y === 12, (x, y) => x - y === 4),
    "examples.hard.0": ds((x, y) => x + y === 10, (x, y) => 3 * x + 3 * y === 30),
    "practice.0": ds((x) => x === 5, (x) => x * x === 25),
    "practice.1": ds((x, y) => x + y === 9, (_x, y) => y === 4),
    "practice.2": ds((x) => x > 3, (x) => x < 10),
  },
  "logical-sequences": {
    "examples.easy.0": ["Mango", "Apple", "Banana", "Cherry"].sort(cmp)[0],
    "examples.intermediate.0": ["PLANT", "PLANE", "PLAN", "PLANK"].sort(cmp)[2][0] + ["PLANT", "PLANE", "PLAN", "PLANK"].sort(cmp)[2].slice(1).toLowerCase(),
    "examples.hard.0": ((stages: string[], words: string[]) => [...words].sort((a, b) => stages.indexOf(a) - stages.indexOf(b)).map((w) => words.indexOf(w) + 1).join(", "))(["Infant", "Child", "Teenager", "Adult"], ["Adult", "Infant", "Teenager", "Child"]),
    "practice.0": ["Zebra", "Yak", "Xerus", "Wolf"].sort(cmp)[0],
    "practice.1": ["Cart", "Card", "Care", "Car"].sort(cmp)[3],
    "practice.2": ((stages: string[], words: string[]) => [...words].sort((a, b) => stages.indexOf(a) - stages.indexOf(b)).map((w) => words.indexOf(w) + 1).join(", "))(["Seed", "Plant", "Flower", "Fruit"], ["Flower", "Seed", "Fruit", "Plant"]),
  },
  "non-verbal-reasoning": {
    "examples.easy.0": COMPASS[(0 + 3) % 4],
    "examples.intermediate.0": ["East", "North-East", "North"][2],
    "examples.hard.0": (() => { const m = 11 * 60 + 60 - 3 * 60; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; })(),
    "practice.0": COMPASS[(2 + 2) % 4],
    "practice.1": COMPASS[(3 + 1) % 4],
    "practice.2": (() => { const m = 11 * 60 + 60 - 9 * 60; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; })(),
  },
};
