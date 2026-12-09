import type { ContentChecks } from "./types";

// Independent recomputation: closed-form rules for series, the JS Date calendar, coordinate walks, clock-hand simulation.
const L = (p: number) => String.fromCharCode(64 + ((((p - 1) % 26) + 26) % 26) + 1);
const P = (c: string) => c.charCodeAt(0) - 64;
const shift = (w: string, k: number) => [...w].map((c) => L(P(c) + k)).join("");
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const day = (y: number, m: number, d: number) => DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
/** Clock simulation in 1/11-minute ticks; returns the smaller angle between the hands. */
const angle = (h: number, m: number) => { let hh = (h % 12) * 30, mm = 0; for (let t = 0; t < m * 11; t++) { hh += 0.5 / 11; mm += 6 / 11; } const d = Math.abs(hh - mm) % 360; return Math.round(Math.min(d, 360 - d) * 1000) / 1000; };
type Dir = "N" | "E" | "S" | "W";
const ORDER: Dir[] = ["N", "E", "S", "W"];
const turn = (d: Dir, t: "L" | "R") => ORDER[(ORDER.indexOf(d) + (t === "R" ? 1 : 3)) % 4];
const walk = (start: Dir, steps: [("L" | "R" | null), number][]) => { let d = start, x = 0, y = 0; for (const [t, k] of steps) { if (t) d = turn(d, t); x += d === "E" ? k : d === "W" ? -k : 0; y += d === "N" ? k : d === "S" ? -k : 0; } return { x, y, d }; };

export const CHECKS: Record<string, ContentChecks> = {
  "number-series": {
    "examples.easy.0": 6 * 7,
    "examples.easy.1": 3 ** 5,
    "examples.intermediate.0": 6 * 2 ** 5 - 1,
    "examples.intermediate.1": [2, 5, 10, 17, 26, 38, 50].find((v, i) => v !== (i + 1) ** 2 + 1)!,
    "examples.hard.0": 7 + [1, 2, 3, 4, 5].reduce((a, k) => a + k * k, 0),
    "practice.0": 6 ** 2 + 3,
    "practice.1": [...Array(50).keys()].filter((x) => x > 1 && [...Array(x).keys()].slice(2).every((d) => x % d))[6],
    "practice.2": 5 ** 3,
  },
  "alphabet-series": {
    "examples.easy.0": L(1 + 4 * 2),
    "examples.intermediate.0": L(4) + L(27 - 4),
    "examples.intermediate.1": L(2 + 3 + 4 + 5 + 6),
    "examples.hard.0": L(15 + 7),
    "practice.0": L(26 - 2 * 4),
    "practice.1": "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").reverse().indexOf("M") + 1,
    "practice.2": L(4 + 3 * 4),
  },
  "coding-and-decoding": {
    "examples.easy.0": shift("DOG", P("D") - P("C")),
    "examples.intermediate.0": [..."MANGO"].map(P).join("-"),
    "examples.intermediate.1": [..."CODE"].reverse().join(""),
    "examples.hard.0": [...shift("LOGIC", 2)].reverse().join(""),
    "practice.0": shift("PEN", P("C") - P("B")),
    "practice.1": [..."BAD"].map(P).reduce((a, b) => a + b, 0),
    "practice.2": [..."BEST"].map(P).join("-"),
  },
  clocks: {
    "examples.easy.0": angle(3, 0),
    "examples.intermediate.0": angle(3, 40),
    "examples.intermediate.1": (() => { let c = 0; for (let t = 1; t <= 720 * 11; t++) { const mm = (t * 6) / 11 % 360, hh = (t * 0.5) / 11 % 360; if (Math.abs(mm - hh) < 1e-9) c++; } return c; })(),
    "examples.hard.0": (() => { for (let t = 0; t < 60 * 11; t++) if (angle(4, t / 11) === 0) return `${Math.floor(t / 11)} ${t % 11}/11 minutes past 4`; return "none"; })(),
    "practice.0": angle(6, 30),
    "practice.1": angle(9, 0),
    "practice.2": angle(2, 20),
  },
  calendars: {
    "examples.easy.0": 365 % 7,
    "examples.intermediate.0": day(2024, 3, 1),
    "examples.intermediate.1": new Date(Date.UTC(1900, 1, 29)).getUTCMonth() === 1 ? "Yes" : "No",
    "examples.hard.0": day(1947, 8, 15),
    "practice.0": 366 % 7,
    "practice.1": day(2024, 1, 1),
    "practice.2": (Date.UTC(2024, 2, 31) - Date.UTC(2024, 0, 1)) / 86400000 + 1,
  },
  "direction-sense": {
    "examples.easy.0": (() => { const w = walk("N", [[null, 4], ["R", 3]]); return Math.hypot(w.x, w.y); })(),
    "examples.intermediate.0": ({ N: "North", E: "East", S: "South", W: "West" } as const)[turn(turn(turn("N", "R"), "R"), "L")],
    "examples.intermediate.1": (() => { const w = walk("S", [[null, 10], ["L", 6], ["L", 10]]); return w.y === 0 && w.x > 0 ? `${w.x} m East` : "MISMATCH"; })(),
    "examples.hard.0": (() => { const w = walk("E", [[null, 12], ["L", 5]]); return `${Math.hypot(w.x, w.y)} km, ${w.y > 0 ? "North" : "South"}-${w.x > 0 ? "East" : "West"}`; })(),
    "practice.0": ({ N: "North", E: "East", S: "South", W: "West" } as const)[turn("E", "L")],
    "practice.1": Math.hypot(8, 6),
    "practice.2": ({ N: "North", E: "East", S: "South", W: "West" } as const)[turn(turn("S", "L"), "L")],
  },
};
