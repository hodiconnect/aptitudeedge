import { nums, fmt, rupees, pct } from "../core";
import { chg } from "../q-percent";

type S = (t: string) => string;
const n = nums;

export const percentSolvers: Record<string, S> = {
  "pct.of": (t) => { const [x, N] = n(t); return fmt((x / 100) * N); },
  "pct.increase": (t) => { const [a, b] = n(t); return pct(((b / a) - 1) * 100); },
  "pct.what_percent": (t) => { const [p, w] = n(t); return pct((100 * p) / w); },
  "pct.whole": (t) => { const [p, part] = n(t); return fmt(part / (p / 100)); },
  // apply to a base of 1000
  "pct.successive": (t) => { const [a, b] = n(t); const v = 1000 * (1 + a / 100) * (1 - b / 100); return chg((v - 1000) / 10); },
  // let B = 1000
  "pct.less_than": (t) => { const [x] = n(t); const B = 1000, A = B * (1 + x / 100); return pct(((A - B) / A) * 100); },
  "pct.more_than": (t) => { const [x] = n(t); const A = 1000, B = A * (1 - x / 100); return pct(((A - B) / B) * 100); },
  // brute-force the maximum marks
  "pct.max_marks": (t) => { const [got, fail, pass] = n(t); for (let m = 1; m <= 100000; m++) if (Math.abs((pass / 100) * m - (got / 100) * m - fail) < 1e-9) return `${fmt(m)} marks`; return "none"; },
  "pct.consumption": (t) => { const [r] = n(t); const newC = 1 / (1 + r / 100); return pct((1 - newC) * 100); },
  // year by year
  "pct.population": (t) => { const [P, a, b] = n(t); let v = P; v += (v * a) / 100; v -= (v * b) / 100; return fmt(v); },
  // brute force total in steps of 1000? solve: votes w% vs (100-w)%
  "pct.election": (t) => { const [w, m] = n(t); const T = m / (w / 100 - (100 - w) / 100); return `${fmt(T)} votes`; },
  "pct.remaining": (t) => { const [s, r, f] = n(t); const afterRent = s - (s * r) / 100; return rupees(afterRent - (afterRent * f) / 100); },
};
