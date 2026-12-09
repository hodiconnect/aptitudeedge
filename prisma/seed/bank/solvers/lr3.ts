import { nums, fmt } from "../core";

// Independent solvers for Logical Reasoning set 3. Seating uses geometry (vectors on a circle) to decide left/right.
type S = (t: string) => string;
function perms<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
const agree = (xs: string[]) => { const u = [...new Set(xs)]; return u.length === 1 ? u[0] : u.length ? "ambiguous" : "none"; };

// ----- seating -----
function seatSolve(t: string) {
  const circular = /circular table/.test(t);
  const people = t.split(" sit ")[0].split(", ");
  const n = people.length;
  const sentences = t.split(/(?<=\.|\?)\s+/).slice(1);
  const ask = sentences.pop()!;
  // geometry: seat s at angle 90° − 360°·s/n (clockwise); everyone faces the centre (circle) or north (row)
  const P = (s: number) => (circular ? [Math.cos(((90 - (360 * s) / n) * Math.PI) / 180), Math.sin(((90 - (360 * s) / n) * Math.PI) / 180)] : [s, 0]);
  const rightVec = (s: number) => { if (!circular) return [1, 0]; const [x, y] = P(s); const f = [-x, -y]; return [f[1], -f[0]]; };
  const step = (s: number, dir: 1 | -1): number | null => { const cands = circular ? [(s + 1) % n, (s + n - 1) % n] : [s + 1, s - 1].filter((v) => v >= 0 && v < n); const r = rightVec(s); const [px, py] = P(s); for (const c of cands) { const [cx, cy] = P(c); const dot = (cx - px) * r[0] + (cy - py) * r[1]; if (dot * dir > 1e-9) return c; } return null; };
  const go = (s: number, k: number, dir: 1 | -1) => { let cur: number | null = s; for (let i = 0; i < k && cur !== null; i++) cur = step(cur, dir); return cur; };
  const adjacent = (a: number, b: number) => step(a, 1) === b || step(a, -1) === b;
  const checks: ((pos: Map<string, number>) => boolean)[] = sentences.map((c) => {
    let m;
    if ((m = c.match(/^(\w) sits (immediately|second) to the (right|left) of (\w)\.$/))) { const [, x, k, d, y] = m; return (pos) => go(pos.get(y)!, k === "immediately" ? 1 : 2, d === "right" ? 1 : -1) === pos.get(x); }
    if ((m = c.match(/^Exactly (\d+) (?:person sits|people sit) between (\w) and (\w)\.$/))) { const [, k, x, y] = m; return (pos) => Math.abs(pos.get(x)! - pos.get(y)!) - 1 === Number(k); }
    if ((m = c.match(/^(\w) sits opposite (\w)\.$/))) { const [, x, y] = m; return (pos) => { const [ax, ay] = P(pos.get(x)!), [bx, by] = P(pos.get(y)!); return Math.abs(ax + bx) < 1e-9 && Math.abs(ay + by) < 1e-9; }; }
    if ((m = c.match(/^(\w) is not next to (\w)\.$/))) { const [, x, y] = m; return (pos) => !adjacent(pos.get(x)!, pos.get(y)!); }
    if ((m = c.match(/^(\w) sits at the (left|right) end\.$/))) { const [, x, e] = m; return (pos) => step(pos.get(x)!, e === "left" ? -1 : 1) === null; }
    throw new Error(`unknown clue: ${c}`);
  });
  const who = (pos: Map<string, number>, s: number | null) => (s === null ? "Nobody" : [...pos].find(([, v]) => v === s)![0]);
  const results: string[] = [];
  for (const perm of perms(people)) {
    const pos = new Map(perm.map((p, i) => [p, i]));
    if (!checks.every((f) => f(pos))) continue;
    let m;
    if (/in the middle/.test(ask)) results.push(who(pos, (n - 1) / 2));
    else if (/at the right end/.test(ask)) results.push(who(pos, n - 1));
    else if ((m = ask.match(/immediately to the (right|left) of (\w)\?/))) results.push(who(pos, go(pos.get(m[2])!, 1, m[1] === "right" ? 1 : -1)));
    else if ((m = ask.match(/second to the (right|left) of (\w)\?/))) results.push(who(pos, go(pos.get(m[2])!, 2, m[1] === "right" ? 1 : -1)));
  }
  return agree(results);
}

// ----- floors -----
function floorSolve(t: string) {
  const people = t.match(/live on different floors/)! && t.split(" live on different floors")[0].replace(/^\d+ people /, "").split(", ");
  const n = people.length;
  const sentences = t.split(/(?<=\.|\?)\s+/).slice(1); const ask = sentences.pop()!;
  const checks = sentences.map((c): ((f: Map<string, number>) => boolean) => {
    let m;
    if ((m = c.match(/^(\w+) lives on floor (\d+)\.$/))) { const [, x, k] = m; return (f) => f.get(x) === Number(k); }
    if ((m = c.match(/^(\w+) lives on an (odd|even)-numbered floor\.$/))) { const [, x, k] = m; return (f) => (f.get(x)! % 2 === 0) === (k === "even"); }
    if ((m = c.match(/^(\w+) lives on the top floor\.$/))) { const [, x] = m; return (f) => f.get(x) === n; }
    if ((m = c.match(/^(\w+) lives immediately above (\w+)\.$/))) { const [, x, y] = m; return (f) => f.get(x) === f.get(y)! + 1; }
    if ((m = c.match(/^(\w+) lives two floors above (\w+)\.$/))) { const [, x, y] = m; return (f) => f.get(x) === f.get(y)! + 2; }
    if ((m = c.match(/^(\w+) lives above (\w+)\.$/))) { const [, x, y] = m; return (f) => f.get(x)! > f.get(y)!; }
    throw new Error(`unknown clue: ${c}`);
  });
  const res: string[] = [];
  for (const perm of perms(people)) { const f = new Map(perm.map((p, i) => [p, i + 1])); if (!checks.every((c) => c(f))) continue; let m; if ((m = ask.match(/Who lives on floor (\d+)\?/))) res.push(perm[Number(m[1]) - 1]); else if ((m = ask.match(/On which floor does (\w+) live\?/))) res.push(`Floor ${f.get(m[1])}`); }
  return agree(res);
}

// ----- data sufficiency -----
function parseEq(e: string) { const [lhs, rhs] = e.replace(/−/g, "-").replace(/\s+/g, "").split("="); let a = 0, b = 0, k = 0; for (const m of lhs.matchAll(/([+-]?)(\d*)([xy]?)/g)) { if (!m[0]) continue; const v = (m[1] === "-" ? -1 : 1) * (m[2] ? Number(m[2]) : 1); if (m[3] === "x") a += v; else if (m[3] === "y") b += v; else if (m[2]) k += v; } return (x: number, y: number) => a * x + b * y + k === Number(rhs); }
function dsSolve(t: string) {
  const [, e1, e2] = t.match(/I\. (.+?)\s+II\. (.+)$/)!;
  const f1 = parseEq(e1), f2 = parseEq(e2);
  const xs = (f: (x: number, y: number) => boolean) => { const s = new Set<number>(); for (let x = 1; x <= 200; x++) for (let y = 1; y <= 200; y++) if (f(x, y)) s.add(x); return s.size; };
  const one = xs(f1) === 1, two = xs(f2) === 1, both = xs((x, y) => f1(x, y) && f2(x, y)) === 1;
  if (one && two) return "Each statement alone is sufficient";
  if (one) return "Statement I alone is sufficient";
  if (two) return "Statement II alone is sufficient";
  return both ? "Both statements together are sufficient, but neither alone" : "Even both statements together are not sufficient";
}

// ----- dictionary order: explicit letter-by-letter comparison -----
const cmp = (a: string, b: string) => { for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a.charCodeAt(i) - b.charCodeAt(i); return a.length - b.length; };
const ORD: Record<string, number> = { first: 1, second: 2, third: 3, "2nd": 2, "3rd": 3, last: -1 };

// ----- non-verbal -----
const COMPASS = ["East", "North-East", "North", "North-West", "West", "South-West", "South", "South-East"]; // every 45° anticlockwise from east
const angOf = (name: string) => COMPASS.indexOf(name) * 45;
const nameOf = (deg: number) => COMPASS[(((Math.round(deg / 45) % 8) + 8) % 8)];

export const lr3Solvers: Record<string, S> = {
  "seat.row": seatSolve,
  "seat.circle": seatSolve,
  "puz.floor": floorSolve,
  "ds.linear": dsSolve,
  "seq.dict_pos": (t) => { const ws = t.match(/the words (.+) are arranged/)![1].split(", "); const s = [...ws].sort(cmp); const k = ORD[t.match(/comes (first|second|third|2nd|3rd|last)\?/)![1]]; return k === -1 ? s[s.length - 1] : s[k - 1]; },
  "seq.dict_order": (t) => { const ws = [...t.matchAll(/(\d)\. ([A-Z]+)/g)].map((m) => [Number(m[1]), m[2]] as [number, string]); return [...ws].sort((a, b) => cmp(a[1], b[1])).map((w) => w[0]).join(", "); },
  "nv.arrow": (t) => { const start = t.match(/points ([A-Za-z-]+)\./)![1]; const [step, k] = nums(t); return nameOf(angOf(start) + (/anticlockwise/.test(t) ? 1 : -1) * step * k); },
  "nv.alt_arrow": (t) => { const start = t.match(/points ([A-Za-z-]+)\./)![1]; const [a, b, k] = nums(t); let d = angOf(start); for (let i = 0; i < k; i++) d += i % 2 === 0 ? -a : b; return nameOf(d); },
  "nv.triangles": (t) => { const [k] = nums(t); const lines = k + 2; let c = 0; for (let i = 0; i < lines; i++) for (let j = i + 1; j < lines; j++) c++; return fmt(c); },
  "nv.squares": (t) => { const [nn] = nums(t); let c = 0; for (let size = 1; size <= nn; size++) for (let r = 0; r + size <= nn; r++) for (let q = 0; q + size <= nn; q++) c++; return fmt(c); },
  "nv.rectangles": (t) => { const [m, nn] = nums(t); let c = 0; for (let r1 = 0; r1 <= m; r1++) for (let r2 = r1 + 1; r2 <= m; r2++) for (let c1 = 0; c1 <= nn; c1++) for (let c2 = c1 + 1; c2 <= nn; c2++) c++; return fmt(c); },
};
