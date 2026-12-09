import { nums, fmt } from "../core";

// Independent solvers for Logical Reasoning set 1. They read only the question text.
type S = (t: string) => string;
const n = nums;
const P = (c: string) => c.charCodeAt(0) - 64;
const L = (p: number) => String.fromCharCode(64 + p);

// ---------- series: try many rule families; every family that fits must agree ----------
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const diffs = (xs: number[]) => xs.slice(1).map((v, i) => v - xs[i]);
function polyNext(xs: number[]): number | null {
  const levels = [xs];
  for (let k = 1; k <= 3; k++) {
    const d = diffs(levels[k - 1]); levels.push(d);
    if (d.length >= 2 && d.every((v) => near(v, d[0]))) { let add = d[0]; for (let j = k - 1; j >= 0; j--) { add = levels[j][levels[j].length - 1] + add; } return add; }
  }
  return null;
}
function geoNext(xs: number[]) { if (xs.length < 3 || xs.some((x) => x === 0)) return null; const r = xs[1] / xs[0]; return xs.every((v, i) => i === 0 || near(v / xs[i - 1], r)) ? xs[xs.length - 1] * r : null; }
function affineNext(xs: number[]) { if (xs.length < 4 || xs[1] === xs[0]) return null; const a = (xs[2] - xs[1]) / (xs[1] - xs[0]), b = xs[1] - a * xs[0]; return xs.every((v, i) => i === 0 || near(v, a * xs[i - 1] + b)) ? a * xs[xs.length - 1] + b : null; }
function ratioArithNext(xs: number[]) { if (xs.length < 4 || xs.some((x) => x === 0)) return null; const r = xs.slice(1).map((v, i) => v / xs[i]); const d = r[1] - r[0]; return r.every((v, i) => near(v, r[0] + i * d)) ? xs[xs.length - 1] * (r[r.length - 1] + d) : null; }
function simpleNext(xs: number[]) { const ps = [polyNext(xs), geoNext(xs)].filter((v): v is number => v !== null); return ps.length && ps.every((v) => near(v, ps[0])) ? ps[0] : null; }
function altNext(xs: number[]) { if (xs.length < 6) return null; const ev = xs.filter((_, i) => i % 2 === 0), od = xs.filter((_, i) => i % 2 === 1); const nextFromEven = xs.length % 2 === 0; const a = simpleNext(nextFromEven ? ev : od); const b = simpleNext(nextFromEven ? od : ev); return a !== null && b !== null ? a : null; }
export function fitNext(xs: number[]): number | "ambiguous" | "none" {
  const preds = [polyNext(xs), geoNext(xs), affineNext(xs), ratioArithNext(xs), altNext(xs)].filter((v): v is number => v !== null);
  if (!preds.length) return "none";
  return preds.every((v) => near(v, preds[0])) ? Math.round(preds[0] * 1e6) / 1e6 : "ambiguous";
}
/** Value of the polynomial through `pts` at x (Lagrange). */
const lagrange = (pts: [number, number][], x: number) => pts.reduce((s, [xi, yi], i) => s + yi * pts.reduce((p, [xj], j) => (j === i ? p : (p * (x - xj)) / (xi - xj)), 1), 0);
function wrongTerm(xs: number[]) {
  const suspects: number[] = [];
  xs.forEach((_, i) => {
    const pts = xs.map((y, j) => [j, y] as [number, number]).filter(([j]) => j !== i);
    for (let deg = 1; deg <= 3; deg++) {
      const base = pts.slice(0, deg + 1);
      if (pts.every(([x, y]) => near(lagrange(base, x), y))) { if (!near(lagrange(base, i), xs[i])) suspects.push(i); return; }
    }
    const r = pts[1][1] / pts[0][1];
    if (pts.every(([x, y]) => near(pts[0][1] * r ** (x - pts[0][0]), y)) && !near(pts[0][1] * r ** (i - pts[0][0]), xs[i])) suspects.push(i);
  });
  return suspects.length === 1 ? fmt(xs[suspects[0]]) : "ambiguous";
}
const seriesList = (t: string) => t.split(":")[1].replace(/,\s*\?/, "").split(",").map((s) => s.trim()).filter(Boolean);

// ---------- coding ----------
const sh = (w: string, k: number) => [...w].map((c) => L(((P(c) - 1 + k) % 26 + 26) % 26 + 1)).join("");
const rv = (w: string) => [...w].reverse().join("");
const WORD_RULES: ((w: string) => string)[] = [
  ...Array.from({ length: 25 }, (_, i) => (w: string) => sh(w, i + 1)),
  ...Array.from({ length: 25 }, (_, i) => (w: string) => rv(sh(w, i + 1))),
  (w) => rv(w),
  (w) => [...w].map((c) => L(27 - P(c))).join(""),
  (w) => rv([...w].map((c) => L(27 - P(c))).join("")),
  (w) => [...w].map((c, i) => L(((P(c) - 1 + i + 1) % 26) + 1)).join(""),
  (w) => [...w].map((c, i) => L((((P(c) - 1 - i - 1) % 26) + 26) % 26 + 1)).join(""),
  (w) => w.slice(1) + w[0],
  (w) => w[w.length - 1] + w.slice(0, -1),
];
const NUM_RULES: ((w: string) => string)[] = [
  (w) => [...w].map(P).join("-"), (w) => [...w].map((c) => P(c) + 1).join("-"), (w) => [...w].map((c) => 27 - P(c)).join("-"), (w) => [...w].reverse().map(P).join("-"),
];
const SUM_RULES: ((w: string) => number)[] = [
  (w) => [...w].reduce((a, c) => a + P(c), 0), (w) => [...w].reduce((a, c) => a + 27 - P(c), 0), (w) => [...w].reduce((a, c) => a + P(c), 0) + w.length, (w) => w.length * 10,
];
const agree = (xs: string[]) => (xs.length && xs.every((x) => x === xs[0]) ? xs[0] : xs.length ? "ambiguous" : "none");
const pair = (t: string) => { const m = t.match(/If (\S+) is coded as (\S+?),/)!; return [m[1], m[2]]; };

// ---------- clocks / calendars / directions ----------
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const utc = (y: number, m: number, d: number) => { const dt = new Date(Date.UTC(2000, m, d)); dt.setUTCFullYear(y); return dt; };
const dateIn = (s: string) => { const m = s.match(/(\d+) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})/)!; return utc(Number(m[3]), MON.indexOf(m[2]), Number(m[1])); };
const DAY_MS = 86400000;
const DIR_ANG: Record<string, number> = { North: 90, East: 0, South: 270, West: 180, north: 90, east: 0, south: 270, west: 180 };
const angName = (a: number) => { const x = Math.round(Math.cos((a * Math.PI) / 180) * 1e6) / 1e6, y = Math.round(Math.sin((a * Math.PI) / 180) * 1e6) / 1e6; return quadName(x, y); };
const quadName = (x: number, y: number) => { const ax = Math.abs(x) < 1e-6 ? 0 : x, ay = Math.abs(y) < 1e-6 ? 0 : y; if (!ay) return ax > 0 ? "East" : "West"; if (!ax) return ay > 0 ? "North" : "South"; return `${ay > 0 ? "North" : "South"}-${ax > 0 ? "East" : "West"}`; };
const hm = (t: string) => { const m = t.match(/(\d{1,2}):(\d{2})/)!; return [Number(m[1]), Number(m[2])]; };

export const lr1Solvers: Record<string, S> = {
  "ser.next": (t) => { const r = fitNext(seriesList(t).map(Number)); return typeof r === "number" ? fmt(r) : r; },
  "ser.wrong": (t) => wrongTerm(seriesList(t).map(Number)),

  "alpha.next": (t) => { const r = fitNext(seriesList(t).map(P)); return typeof r === "number" && r >= 1 && r <= 26 && Number.isInteger(r) ? L(r) : "none"; },
  "alpha.pairs": (t) => { const groups = seriesList(t); const len = groups[0].length; let out = ""; for (let i = 0; i < len; i++) { const r = fitNext(groups.map((g) => P(g[i]))); if (typeof r !== "number" || r < 1 || r > 26) return "none"; out += L(r); } return out; },
  "alpha.position": (t) => { const c = t.match(/letter ([A-Z]) counted/)![1]; const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; const s = /right/.test(t) ? [...abc].reverse().join("") : abc; return fmt(s.indexOf(c) + 1); },
  "alpha.kth_of_nth": (t) => { const [k, nn] = n(t); const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; let i = nn - 1; for (let s = 0; s < k; s++) i += /to the right/.test(t) ? 1 : -1; return abc[i] ?? "none"; },

  "code.word": (t) => { const [a, code] = pair(t); const b = t.match(/how is (\S+) coded\?/)![1]; return agree(WORD_RULES.filter((f) => f(a) === code).map((f) => f(b))); },
  "code.num": (t) => { const [a, code] = pair(t); const b = t.match(/how is (\S+) coded\?/)![1]; return agree(NUM_RULES.filter((f) => f(a) === code).map((f) => f(b))); },
  "code.sum": (t) => { const [a, code] = pair(t); const b = t.match(/code for (\S+)\?/)![1]; return agree(SUM_RULES.filter((f) => String(f(a)) === code).map((f) => fmt(f(b)))); },
  "code.rule": (t) => { const k = n(t)[0] * (/after it/.test(t) ? 1 : -1); const w = t.match(/How is (\S+) coded\?/)![1]; let out = ""; for (const c of w) { let p = P(c); for (let s = 0; s < Math.abs(k); s++) p = k > 0 ? (p === 26 ? 1 : p + 1) : (p === 1 ? 26 : p - 1); out = L(p) + out; } return out; },
  "code.decode": (t) => { const [a, code] = pair(t); const target = t.match(/coded as (\S+)\?/)![1]; const ks = Array.from({ length: 25 }, (_, i) => i + 1).filter((k) => sh(a, k) === code); return agree(ks.map((k) => sh(target, -k))); },

  // hands measured in 1/22 degree: minute hand moves 12 units per 1/11 minute, hour hand 1 unit
  "clk.angle": (t) => { const [h, m] = hm(t); let hh = (h % 12) * 3600, mm = 0; for (let s = 0; s < m * 60; s++) { hh += 1; mm += 12; } const d = Math.abs(hh - mm) % 43200; return `${fmt(Math.min(d, 43200 - d) / 120)}°`; },
  "clk.together": (t) => { const [h] = n(t); for (let k = 0; k < 660; k++) if ((12 * k - (660 * h + k)) % 7920 === 0) return `${Math.floor(k / 11)} ${k % 11}/11 minutes past ${h}`; return "none"; },
  "clk.opposite": (t) => { const [h] = n(t); const hits: string[] = []; for (let k = 0; k < 660; k++) if ((((12 * k - (660 * h + k)) % 7920) + 7920) % 7920 === 3960) hits.push(`${Math.floor(k / 11)} ${k % 11}/11 minutes past ${h}`); return agree(hits); },
  "clk.mirror": (t) => { const [h, m] = hm(t); const hourAng = (30 * h + 0.5 * m) % 360, minAng = 6 * m; const rh = (360 - hourAng) % 360, rm = (360 - minAng) % 360; const mm = Math.round(rm / 6) % 60; const hh = Math.floor((rh - 0.5 * mm + 1e-9) / 30); return `${hh === 0 ? 12 : hh}:${String(mm).padStart(2, "0")}`; },
  "clk.gain": (t) => { const [g] = n(t); const lose = /loses/.test(t); const start = Number(t.match(/set right at (\d+):00/)![1]) * 60; const m = t.match(/correct time is (\d+):(\d{2}) (a\.m\.|p\.m\.)/)!; const end = ((Number(m[1]) % 12) + (m[3] === "p.m." ? 12 : 0)) * 60 + Number(m[2]); let shown = start; for (let real = start; real < end; real++) shown += (60 + (lose ? -g : g)) / 60; shown = Math.round(shown); const H = Math.floor(shown / 60); return `${H % 12 || 12}:${String(shown % 60).padStart(2, "0")} ${H % 24 < 12 ? "a.m." : "p.m."}`; },

  "cal.after": (t) => { const w = DAYS.find((d) => t.includes(`today is ${d}`))!; const [k] = n(t); const d0 = utc(2023, 0, 1 + DAYS.indexOf(w)); return DAYS[new Date(d0.getTime() + k * DAY_MS).getUTCDay()]; },
  "cal.leap": (t) => { const [y] = n(t); return utc(y, 1, 29).getUTCMonth() === 1 ? "Yes" : "No"; },
  "cal.in_year": (t) => { const [p1, p2] = t.split(" was a "); const w = DAYS.find((d) => p2.startsWith(d))!; const a = dateIn(p1), b = dateIn(p2); return DAYS[(DAYS.indexOf(w) + Math.round((b.getTime() - a.getTime()) / DAY_MS) % 7 + 7) % 7]; },
  "cal.between": (t) => lr1Solvers["cal.in_year"](t),
  "cal.next_year": (t) => { const [p1, p2] = t.split(" was a "); const w = DAYS.find((d) => p2.startsWith(d))!; const a = dateIn(p1), b = dateIn(p2.split("What day of the week was ")[1]); return DAYS[(DAYS.indexOf(w) + Math.round((b.getTime() - a.getTime()) / DAY_MS)) % 7]; },
  "cal.date": (t) => DAYS[dateIn(t).getUTCDay()],

  "dir.facing": (t) => { let a = DIR_ANG[t.match(/facing (\w+)\./)![1]]; for (const m of t.split("They turn ")[1].matchAll(/(right|left)/g)) a += m[1] === "right" ? -90 : 90; return angName(a); },
  "dir.dist": (t) => { const [a, b] = n(t); const ws = [...t.matchAll(/km (north|south|east|west)/g)].map((m) => DIR_ANG[m[1]]); const x = a * Math.cos((ws[0] * Math.PI) / 180) + b * Math.cos((ws[1] * Math.PI) / 180), y = a * Math.sin((ws[0] * Math.PI) / 180) + b * Math.sin((ws[1] * Math.PI) / 180); return `${fmt(Math.hypot(x, y))} km`; },
  "dir.walk": (t) => { const [d1, d2, d3] = n(t); let a = DIR_ANG[t.match(/m (north|south|east|west), turns/)![1]]; const turns = [...t.matchAll(/turns (left|right)/g)].map((m) => m[1]); let x = 0, y = 0; const go = (k: number) => { x += k * Math.cos((a * Math.PI) / 180); y += k * Math.sin((a * Math.PI) / 180); }; go(d1); a += turns[0] === "right" ? -90 : 90; go(d2); a += turns[0] === "right" ? -90 : 90; go(d3); return `${fmt(Math.hypot(x, y))} m ${quadName(x, y)}`; },
  "dir.rotate": (t) => { const [d] = n(t); const a = DIR_ANG[t.match(/facing (\w+) turns/)![1]] + (/anticlockwise/.test(t) ? d : -d); return angName(a); },
  "dir.multi": (t) => { const moves = [...t.matchAll(/(\d+) km (north|south|east|west)/g)]; let x = 0, y = 0; for (const m of moves) { const a = DIR_ANG[m[2]]; x += Number(m[1]) * Math.cos((a * Math.PI) / 180); y += Number(m[1]) * Math.sin((a * Math.PI) / 180); } return `${fmt(Math.hypot(x, y))} km ${quadName(x, y)}`; },
  "dir.shadow": (t) => { const sun = /morning/.test(t) ? 0 : 180; const shadow = (sun + 180) % 360; const rel = t.match(/falls (in front of|to the right of|behind|to the left of)/)![1]; const offset = { "in front of": 0, "to the right of": -90, behind: 180, "to the left of": 90 }[rel]!; return angName(shadow - offset); },
};
