import { nums, fmt, rupees, unit, gcd } from "../core";

type S = (t: string) => string;
const n = nums;
const ratio = (...xs: number[]) => { const g = xs.reduce((a, b) => gcd(a, b)); return xs.map((x) => x / g).join(" : "); };

export const ciRatioPartSolvers: Record<string, S> = {
  // year-by-year accumulation
  "ci.ci2": (t) => { const [P, r, y] = n(t); let a = P; for (let i = 0; i < y; i++) a += (a * r) / 100; return rupees(a - P); },
  "ci.amount": (t) => { const [P, r, y] = n(t); let a = P; for (let i = 0; i < y; i++) a += (a * r) / 100; return rupees(a); },
  "ci.half_yearly": (t) => { const [P, r] = n(t); let a = P; for (let i = 0; i < 2; i++) a += (a * r) / 200; return rupees(a - P); },
  // brute force P in ₹1000 steps comparing CI and SI computed separately
  "ci.diff2_find_p": (t) => { const [y, r, d] = n(t); for (let P = 1000; P <= 1e7; P += 1000) { let a = P; for (let i = 0; i < y; i++) a += (a * r) / 100; if (Math.abs(a - P - (P * r * y) / 100 - d) < 1e-6) return rupees(P); } return "none"; },
  "ci.diff2": (t) => { const [P, y, r] = n(t); let a = P; for (let i = 0; i < y; i++) a += (a * r) / 100; return rupees(a - P - (P * r * y) / 100); },
  "ci.diff3": (t) => { const [P, y, r] = n(t); let a = P; for (let i = 0; i < y; i++) a += (a * r) / 100; return rupees(a - P - (P * r * y) / 100); },
  // simulate yearly growth at the rate implied by doubling
  "ci.doubling": (t) => { const [T, k] = n(t); const g = Math.pow(2, 1 / T); let v = 1, y = 0; while (v < k - 1e-9) { v *= g; y++; } return unit("years")(y); },
  "ci.two_rates": (t) => { const [P, r1, r2] = n(t); let a = P; a += (a * r1) / 100; a += (a * r2) / 100; return rupees(a); },
  "ci.depreciation": (t) => { const [V, r, y] = n(t); let v = V; for (let i = 0; i < y; i++) v -= (v * r) / 100; return rupees(v); },

  "ratio.share_first": (t) => { const [N, a, b] = n(t); return fmt(N - (N * b) / (a + b)); },
  "ratio.fourth": (t) => { const [a, b, c] = n(t); for (let d = 0.25; d < 10000; d += 0.25) if (Math.abs(a * d - b * c) < 1e-9) return fmt(d); return fmt((b * c) / a); },
  "ratio.third": (t) => { const [a, b] = n(t); return fmt((b * b) / a); },
  // equalise B by brute-force scaling
  "ratio.combine": (t) => { const [a, b, c, d] = n(t); for (let k = 1; k < 1000; k++) for (let j = 1; j < 1000; j++) if (b * k === c * j) return ratio(a * k, b * k, d * j); return "none"; },
  // try every multiplier
  "ratio.add_same": (t) => { const [a, b, k, p, q] = n(t); for (let x = 1; x < 1000; x++) if ((a * x + k) * q === (b * x + k) * p) return `${a * x} and ${b * x}`; return "none"; },
  "ratio.mean": (t) => { const [a, c] = n(t); for (let b = 1; b < 10000; b++) if (b * b === a * c) return fmt(b); return "none"; },
  "ratio.coins": (t) => { const v = n(t); const [, , , r1, r2, r3, total] = v; for (let x = 1; x < 10000; x++) if (Math.abs(r1 * x + r2 * x * 0.5 + r3 * x * 0.25 - total) < 1e-9) return fmt(r2 * x); return "none"; },
  "ratio.salary": (t) => { const [a, b, inc, p, q] = n(t); for (let x = 1; x < 1e6; x++) if ((a * x + inc) * q === (b * x + inc) * p) return `₹${fmt(a * x)}`; return "none"; },

  "part.same_time": (t) => { const [a, b, P] = n(t); return rupees(P - (P * a) / (a + b)); },
  "part.total_from_share": (t) => { const [ra, rb, s] = n(t); return rupees((s / ra) * rb + s); },
  "part.late_join": (t) => { const [a, m, b, P] = n(t); let A = 0, B = 0; for (let mo = 1; mo <= 12; mo++) { A += a; if (mo > m) B += b; } return rupees((P * A) / (A + B)); },
  "part.ratio_time": (t) => { const [a, ta, b, tb] = n(t); return ratio(a * ta, b * tb); },
  "part.changing": (t) => { const [a1, m, add, b1, sub, w] = n(t); let A = 0, B = 0; for (let mo = 1; mo <= 12; mo++) { A += mo <= m ? a1 : a1 + add; B += mo <= w ? b1 : b1 - sub; } return ratio(A, B); },
  "part.working": (t) => { const [a, b, c, P] = n(t); const comm = (P * c) / 100; return rupees(comm + ((P - comm) * a) / (a + b)); },
};
