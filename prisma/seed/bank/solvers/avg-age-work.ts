import { nums, fmt, unit } from "../core";
import { daysFrac } from "../q-avg-age-work";

type S = (t: string) => string;
const n = nums;
const years = unit("years"), days = unit("days");

export const avgAgeWorkSolvers: Record<string, S> = {
  "avg.list": (t) => { const xs = n(t); return fmt(xs.reduce((a, b) => a + b, 0) / xs.length); },
  "avg.sum": (t) => { const [c, a] = n(t); let s = 0; for (let i = 0; i < c; i++) s += a; return fmt(s); },
  "avg.first_n": (t) => { const [N] = n(t); let s = 0; for (let i = 1; i <= N; i++) s += i; return fmt(s / N); },
  "avg.new_member": (t) => { const [c, a, d] = n(t); return years((c + 1) * (a + d) - c * a); },
  "avg.combined": (t) => { const [n1, a1, n2, a2] = n(t); return fmt((n1 * a1 + n2 * a2) / (n1 + n2)); },
  "avg.removed": (t) => { const [c, a, b] = n(t); return fmt(c * a - (c - 1) * b); },
  "avg.replace": (t) => { const [c, d, old] = n(t); return unit("kg")(old + c * d); },
  // brute force old average
  "avg.batsman": (t) => { const [s, k, d] = n(t); for (let x = 0; x <= 300; x += 0.5) if (Math.abs((k - 1) * x + s - k * (x + d)) < 1e-9) return fmt(x + d); return "none"; },

  "age.sum_diff": (t) => { const [sum, gap] = n(t); for (let s = 1; s < sum; s++) if (s + s + gap === sum) return years(s); return "none"; },
  "age.older_by": (t) => { const [d, sum] = n(t); for (let b = 1; b < sum; b++) if (b + b + d === sum) return years(b); return "none"; },
  "age.ratio_after": (t) => { const [a, b, tt, p, q] = n(t); for (let x = 1; x < 100; x++) if ((a * x + tt) * q === (b * x + tt) * p) return years(a * x); return "none"; },
  "age.times_after": (t) => { const [k, tt] = n(t); for (let s = 1; s < 100; s++) if (k * s + tt === 2 * (s + tt)) return years(s); return "none"; },
  // brute force both ages
  "age.two_times": (t) => { const v = n(t); const [tt, m1, , f] = v; for (let d = 1; d < 120; d++) for (let m = d; m < 150; m++) if (m - tt === m1 * (d - tt) && Math.abs(m + tt - f * (d + tt)) < 1e-9) return years(d); return "none"; },

  // simulate in 1/1000-day steps would be slow; use exact rates
  "work.together": (t) => { const [a, b] = n(t); return days(1 / (1 / a + 1 / b)); },
  "work.men_days": (t) => { const [m1, d1, m2] = n(t); return days((m1 * d1) / m2); },
  "work.find_b": (t) => { const [T, a] = n(t); return days(1 / (1 / T - 1 / a)); },
  "work.mdh": (t) => { const [m1, h1, d1, m2, h2] = n(t); return days((m1 * h1 * d1) / (m2 * h2)); },
  "work.three": (t) => { const [a, b, c] = n(t); return days(1 / (1 / a + 1 / b + 1 / c)); },
  // work in "job = a*b units" to stay in integers
  "work.leaves": (t) => { const [a, b, k] = n(t); const J = a * b; const done = k * (b + a); const rem = J - done; return daysFrac(rem, a); },
  "work.efficiency": (t) => { const v = n(t); const T = v[v.length - 1]; const e = /twice/.test(t) ? 2 : 3; return days((T * (e + 1)) / e); },
};
