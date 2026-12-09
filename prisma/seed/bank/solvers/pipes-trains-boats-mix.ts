import { nums, fmt, unit, rupees, gcd } from "../core";

// Independent solvers: they read only the question text and solve by simulation or brute force.
type S = (t: string) => string;
const n = nums;
const hours = unit("hours"), secs = unit("seconds"), metres = unit("m"), kmh = unit("km/h"), litres = unit("litres");
const ratio = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
const lcmAll = (xs: number[]) => xs.reduce((a, b) => (a * b) / gcd(a, b), 1);

/** Simulate a tank in integer units, minute by minute. rates are "hours to fill (+) / empty (−)". Starts at `start` fraction. */
function tank(fill: number[], empty: number[], start = 0) {
  const cap = lcmAll([...fill, ...empty]) * 60; // units: so every pipe moves a whole number of units per minute
  const perMin = fill.reduce((a, h) => a + cap / h / 60, 0) - empty.reduce((a, h) => a + cap / h / 60, 0);
  let v = cap * start, m = 0;
  while (v < cap && m < 1e7) { v += perMin; m++; }
  return m / 60;
}
/** Simulate the front/back of trains in 1/100 s steps. Returns seconds. */
function cross(dist: number, mps: number) { let x = 0, k = 0; while (x < dist - 1e-9 && k < 1e7) { x += mps / 100; k++; } return k / 100; }
const toMs = (k: number) => (k * 1000) / 3600;

export const ptbmSolvers: Record<string, S> = {
  "pipe.find_b": (t) => { const [T, a] = n(t); const hits: number[] = []; for (let b = 1; b <= 1000; b++) if (tank([a, b], []) === T) hits.push(b); return hits.length === 1 ? hours(hits[0]) : "ambiguous"; },
  "pipe.two_in": (t) => { const [a, b] = n(t); return hours(tank([a, b], [])); },
  "pipe.in_out": (t) => { const [a, b] = n(t); return hours(tank([a], [b])); },
  "pipe.leak": (t) => { const [a, T] = n(t); const hits: number[] = []; for (let h = a + 1; h <= 500; h++) if (tank([a], [h]) === T) hits.push(h); return hits.length === 1 ? hours(hits[0]) : "ambiguous"; },
  "pipe.three": (t) => { const [a, b, c] = n(t); return hours(tank([a, b, c], [])); },
  "pipe.two_in_one_out": (t) => { const [a, b, c] = n(t); return hours(tank([a, b], [c])); },
  "pipe.close_after": (t) => { const [a, b, k] = n(t); const cap = lcmAll([a, b]) * 60; let v = 0; for (let m = 0; m < k * 60; m++) v += cap / a / 60 + cap / b / 60; let m2 = 0; while (v < cap) { v += cap / b / 60; m2++; } return hours(m2 / 60); },
  "pipe.partial": (t) => { const [, part, a, b] = n(t); return hours(tank([a], [b], 1 / part)); },

  "train.pole": (t) => { const [L, v] = n(t); return secs(cross(L, toMs(v))); },
  "train.convert": (t) => { const [v] = n(t); return unit("m/s")((v * 1000) / 3600); },
  "train.platform": (t) => { const [L, v, s] = n(t); for (let P = 0.5; P < 5000; P += 0.5) if (Math.abs((L + P) / toMs(v) - s) < 1e-9) return metres(P); return "none"; },
  // two separate trains moving towards each other; stop when their backs have passed
  "train.opposite": (t) => { const [L1, L2, v1, v2] = n(t); let a = 0, b = L1 + L2, k = 0; while (b - a > 1e-9 && k < 1e7) { a += toMs(v1) / 100; b -= toMs(v2) / 100; k++; } return secs(k / 100); },
  "train.same": (t) => { const [L1, L2, v1, v2] = n(t); const fast = Math.max(v1, v2), slow = Math.min(v1, v2); let a = 0, b = L1 + L2, k = 0; while (b - a > 1e-9 && k < 1e7) { a += toMs(fast) / 100; b += toMs(slow) / 100; k++; } return secs(k / 100); },
  "train.pole_platform": (t) => { const [t1, P, t2] = n(t); for (let L = 1; L < 5000; L++) { const v = L / t1; if (Math.abs((L + P) / v - t2) < 1e-9) return metres(L); } return "none"; },
  "train.passes_man": (t) => { const [L, man, s] = n(t); for (let v = man + 1; v < 300; v++) if (Math.abs(cross(L, toMs(v - man)) - s) < 1e-9) return kmh(v); return "none"; },

  "boat.b_from_times": (t) => { const [d, t1, t2] = n(t); const U = d / t1, D = d / t2; for (let b = 0.5; b < 100; b += 0.5) for (let s = 0; s < b; s += 0.5) if (Math.abs(b + s - D) < 1e-6 && Math.abs(b - s - U) < 1e-6) return kmh(b); return "none"; },
  "boat.up": (t) => { const [b, s] = n(t); return kmh(b - s); },
  "boat.down": (t) => { const [b, s] = n(t); return kmh(b + s); },
  "boat.find_b": (t) => { const [D, U] = n(t); for (let b = 0.5; b < 100; b += 0.5) for (let s = 0; s < b; s += 0.5) if (b + s === D && b - s === U) return kmh(b); return "none"; },
  "boat.find_s": (t) => { const [D, U] = n(t); for (let b = 0.5; b < 100; b += 0.5) for (let s = 0; s < b; s += 0.5) if (b + s === D && b - s === U) return kmh(s); return "none"; },
  "boat.stream_from_dist": (t) => { const [d1, t1, d2, t2] = n(t); for (let b = 1; b < 100; b++) for (let s = 0; s < b; s++) if ((b + s) * t1 === d1 && (b - s) * t2 === d2) return kmh(s); return "none"; },
  "boat.time_up": (t) => { const [b, s, d] = n(t); let x = 0, m = 0; while (x < d - 1e-9) { x += (b - s) / 60; m++; } return hours(m / 60); },
  "boat.round_trip": (t) => { const [b, d, T] = n(t); const hits: number[] = []; for (let s = 0.5; s < b; s += 0.5) if (fmt(d / (b + s) + d / (b - s)) === fmt(T)) hits.push(s); return hits.length === 1 ? kmh(hits[0]) : "ambiguous"; },
  "boat.time_ratio": (t) => { const k = /twice/.test(t) ? 2 : 3; const [s] = n(t); for (let b = s + 0.5; b < 200; b += 0.5) if (Math.abs(1 / (b - s) - k / (b + s)) < 1e-12) return kmh(b); return "none"; },

  "mix.ratio": (t) => { const [c, d, m] = n(t); for (let tot = 2; tot < 500; tot++) for (let a = 1; a < tot; a++) if (a * c + (tot - a) * d === m * tot) return ratio(a, tot - a); return "none"; },
  "mix.mean": (t) => { const [q1, c, q2, d] = n(t); return rupees((q1 * c + q2 * d) / (q1 + q2)); },
  "mix.water": (t) => { const [p, m] = n(t); for (let tot = 2; tot < 500; tot++) for (let w = 1; w < tot; w++) if ((tot - w) * p === m * tot) return ratio(w, tot - w); return "none"; },
  "mix.quantity": (t) => { const [c, Q, d, m] = n(t); for (let x = 0.5; x < 2000; x += 0.5) if (Math.abs((x * c + Q * d) / (x + Q) - m) < 1e-9) return unit("kg")(x); return "none"; },
  // pour out x litres twice from a full vessel, simulate, compare ratio
  "mix.replace_find_x": (t) => { const v = n(t); const [V, rm, rw] = [v[0], v[v.length - 2], v[v.length - 1]]; const hits: number[] = []; for (let x = 1; x < V; x++) { let milk = V, water = 0; for (let i = 0; i < 2; i++) { const f = x / V; milk -= milk * f; water -= water * f; water += x; } if (Math.abs(milk * rw - water * rm) < 1e-6) hits.push(x); } return hits.length === 1 ? litres(hits[0]) : "ambiguous"; },
  "mix.replace": (t) => { const [V, x] = n(t); const times = /three times/.test(t) ? 3 : 2; let milk = V, water = 0; for (let i = 0; i < times; i++) { const f = x / (milk + water); milk -= milk * f; water -= water * f; water += x; } return litres(milk); },
  "mix.profit": (t) => { const [g] = n(t); for (let tot = 2; tot < 2000; tot++) for (let w = 1; w < tot; w++) { const milk = tot - w; /* cost = milk, revenue = tot */ if (Math.abs(((tot - milk) / milk) * 100 - g) < 1e-9) return ratio(w, milk); } return "none"; },
};
