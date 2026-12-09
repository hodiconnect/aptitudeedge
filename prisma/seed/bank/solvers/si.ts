import { nums, unit, rupees, pct } from "../core";

type S = (t: string) => string;
const n = nums;

export const siSolvers: Record<string, S> = {
  // accumulate year by year
  "si.basic": (t) => { const [P, r, y] = n(t); let i = 0; for (let k = 0; k < y; k++) i += (P * r) / 100; return rupees(i); },
  "si.amount": (t) => { const [P, y, r] = n(t); let a = P; for (let k = 0; k < y; k++) a += (P * r) / 100; return rupees(a); },
  "si.rate": (t) => { const [P, si, y] = n(t); return pct(((si / y) / P) * 100); },
  // linear: two points on a line, extrapolate to t = 0
  "si.two_amounts": (t) => { const [a1, t1, a2, t2] = n(t); const slope = (a2 - a1) / (t2 - t1); return rupees(a1 - slope * t1); },
  // count years until interest reached
  "si.time": (t) => { const [P, si, r] = n(t); let i = 0, y = 0; while (i < si - 1e-9 && y < 1000) { i += (P * r) / 100; y++; } return unit("years")(Math.abs(i - si) < 1e-6 ? y : NaN); },
  "si.months": (t) => { const [P, r, m] = n(t); return rupees((((P * r) / 100) / 12) * m); },
  // rate from doubling, then time for (k-1)P interest
  "si.multiple": (t) => { const [T, k] = n(t); const r = 100 / T; return unit("years")(((k - 1) * 100) / r); },
  // brute force over every ₹1000 split
  "si.split": (t) => { const [tot, r1, r2, I] = n(t); for (let x = 0; x <= tot; x += 1000) if (Math.abs((x * r1) / 100 + ((tot - x) * r2) / 100 - I) < 1e-6) return rupees(x); return "none"; },
  "si.changing_rate": (t) => { const [P, r1, t1, r2, t2] = n(t); let i = 0; for (let k = 0; k < t1; k++) i += (P * r1) / 100; for (let k = 0; k < t2; k++) i += (P * r2) / 100; return rupees(i); },
};
