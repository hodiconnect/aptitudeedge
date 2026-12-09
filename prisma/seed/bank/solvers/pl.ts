import { nums, fmt, rupees, pct } from "../core";
import { plResult } from "../q-pl";

type S = (t: string) => string;
const n = nums;

export const plSolvers: Record<string, S> = {
  "pl.profit_pct": (t) => { const [cp, sp] = n(t); return pct(((sp / cp) - 1) * 100); },
  "pl.sp_from_profit": (t) => { const [cp, p] = n(t); return rupees(cp + (cp * p) / 100); },
  "pl.sp_after_discount": (t) => { const [mp, d] = n(t); return rupees(mp - (mp * d) / 100); },
  "pl.loss_pct": (t) => { const [cp, sp] = n(t); return pct((1 - sp / cp) * 100); },
  // with CP = 100 rupees
  "pl.markup_discount": (t) => { const [m, d] = n(t); const mp = 100 + m; const sp = mp - (mp * d) / 100; return plResult(sp - 100); },
  "pl.loss_to_gain": (t) => { const [sp1, l, g] = n(t); const cp = sp1 / (1 - l / 100); return rupees(cp + (cp * g) / 100); },
  // apply to 100 rupees
  "pl.two_discounts": (t) => { const [a, b] = n(t); let v = 100; v -= (v * a) / 100; v -= (v * b) / 100; return pct(100 - v); },
  "pl.profit_on_sp": (t) => { const [p] = n(t); const sp = 1000, profit = (sp * p) / 100; return pct((profit / (sp - profit)) * 100); },
  // goods worth 900 g sold for price of 1000 g
  "pl.false_weight": (t) => { const [fw] = n(t); return pct((1000 / fw - 1) * 100); },
  // compute both cost prices explicitly
  "pl.same_sp": (t) => { const [sp, x] = n(t); const c1 = sp / (1 + x / 100), c2 = sp / (1 - x / 100); return `${fmt(((c1 + c2 - 2 * sp) / (c1 + c2)) * 100)}% loss`; },
  "pl.cp_after_discounts": (t) => { const [mp, a, b, p] = n(t); let sp = mp; sp -= (sp * a) / 100; sp -= (sp * b) / 100; return rupees((sp * 100) / (100 + p)); },
  // compare cost and revenue on LCM-many pens
  "pl.buy_n_sell_m": (t) => { const [bn, bp, sn, sp] = n(t); const N = bn * sn; const cost = (N / bn) * bp, rev = (N / sn) * sp; return `${fmt(((rev - cost) / cost) * 100)}% profit`; },
};
