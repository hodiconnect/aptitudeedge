import { fmt, pct, rupees, gcd } from "../core";

// Independent solvers for the analytical / DI chapters: each re-parses the data from the question text.
type S = (t: string) => string;
const num = (s: string) => Number(s.replace(/,/g, ""));
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const ratio = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
const deg = (n: number) => `${fmt(n)}°`;
const argmaxUnique = <T,>(xs: number[], ls: T[]) => { const m = Math.max(...xs); const idx = xs.map((x, i) => (Math.abs(x - m) < 1e-12 ? i : -1)).filter((i) => i >= 0); return idx.length === 1 ? String(ls[idx[0]]) : "tie"; };

const tableOf = (t: string) => { const cols = t.match(/Columns: ([\d, ]+)\./)![1].split(", "); const rows = new Map<string, number[]>(); for (const m of t.split("Columns:")[1].matchAll(/([A-Z][a-z]+): ([\d, ]+?)(?:;|\.)/g)) rows.set(m[1], m[2].split(", ").map(Number)); return { cols, rows }; };
const labelled = (t: string, re: RegExp) => { const ls: string[] = [], vs: number[] = []; for (const m of t.matchAll(re)) { ls.push(m[1]); vs.push(num(m[2])); } return { ls, vs }; };
const bars = (t: string) => labelled(t.split("Bar graph — ")[1].split(".")[0], /([A-Z]{2,}): (\d+)/g);
const pie = (t: string) => ({ total: num(t.match(/budget of ₹([\d,]+)/)![1]), ...labelled(t, /([A-Z][a-z]+) (\d+)%/g) });
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const line = (t: string) => labelled(t, /(Jan|Feb|Mar|Apr|May|Jun): (\d+)/g);
const caselet = (t: string) => ({ N: num(t.match(/has ([\d,]+) employees/)![1]), it: num(t.match(/(\d+)% work in IT/)![1]), hr: num(t.match(/(\d+)% work in HR/)![1]), w: num(t.match(/(\d+)% of the IT employees are women/)![1]) });
const trade = (t: string) => { const ys: string[] = [], ex: number[] = [], im: number[] = []; for (const m of t.matchAll(/(\d{4}): exports (\d+), imports (\d+)/g)) { ys.push(m[1]); ex.push(Number(m[2])); im.push(Number(m[3])); } return { ys, ex, im }; };
const marks = (t: string) => { const ns: string[] = [], ms: number[][] = []; for (const m of t.matchAll(/([A-Z][a-z]+): (\d+), (\d+), (\d+)/g)) { ns.push(m[1]); ms.push([Number(m[2]), Number(m[3]), Number(m[4])]); } return { ns, ms }; };
const SUBJ = ["Maths", "Physics", "Chemistry"];
const multi = (t: string) => { const tot = [...t.matchAll(/(\d{4}): (\d+)/g)].map((m) => [m[1], Number(m[2])] as [string, number]); const sh = new Map([...t.matchAll(/Plant ([ABC]) (\d+)%/g)].map((m) => [m[1], Number(m[2])])); return { tot, sh }; };

export const analyticalSolvers: Record<string, S> = {
  "tab.row_total": (t) => { const { rows } = tableOf(t); const r = t.match(/What is (\w+)'s total/)![1]; return fmt(sum(rows.get(r)!)); },
  "tab.col_avg": (t) => { const { cols, rows } = tableOf(t); const c = cols.indexOf(t.match(/regions in (\d{4})/)![1]); const v = [...rows.values()].map((r) => r[c]); return fmt(sum(v) / v.length); },
  "tab.pct_change": (t) => { const { cols, rows } = tableOf(t); const m = t.match(/in (\w+)'s sales from (\d{4}) to (\d{4})/)!; const r = rows.get(m[1])!; const o = r[cols.indexOf(m[2])], n = r[cols.indexOf(m[3])]; return pct(((n - o) / o) * 100); },
  "tab.share": (t) => { const { cols, rows } = tableOf(t); const m = t.match(/In (\d{4}), (\w+)'s sales/)!; const c = cols.indexOf(m[1]); return pct((rows.get(m[2])![c] / sum([...rows.values()].map((r) => r[c]))) * 100); },
  "tab.ratio": (t) => { const { rows } = tableOf(t); const m = t.match(/ratio of (\w+)'s total sales to (\w+)'s/)!; return ratio(sum(rows.get(m[1])!), sum(rows.get(m[2])!)); },
  "tab.max_row": (t) => { const { rows } = tableOf(t); const ls = [...rows.keys()]; return argmaxUnique(ls.map((l) => sum(rows.get(l)!)), ls); },

  "bar.range": (t) => { const { vs } = bars(t); return fmt(Math.max(...vs) - Math.min(...vs)); },
  "bar.avg": (t) => { const { vs } = bars(t); return fmt(sum(vs) / vs.length); },
  "bar.share": (t) => { const { ls, vs } = bars(t); const b = t.match(/came from (\w+)\?/)![1]; return pct((vs[ls.indexOf(b)] / sum(vs)) * 100); },
  "bar.ratio": (t) => { const { ls, vs } = bars(t); const m = t.match(/placements in (\w+) to those in (\w+)\?/)!; return ratio(vs[ls.indexOf(m[1])], vs[ls.indexOf(m[2])]); },
  "bar.above_avg": (t) => { const { vs } = bars(t); const a = sum(vs) / vs.length; return fmt(vs.filter((v) => v > a).length); },
  "bar.more_pct": (t) => { const { ls, vs } = bars(t); const m = t.match(/placed from (\w+) more or less than that from (\w+)\?/)!; const a = vs[ls.indexOf(m[1])], b = vs[ls.indexOf(m[2])]; return pct(((a - b) / b) * 100); },

  "pie.amount": (t) => { const p = pie(t); return rupees((p.vs[p.ls.indexOf(t.match(/spent on (\w+)\?/)![1])] / 100) * p.total); },
  "pie.angle": (t) => { const p = pie(t); return deg((p.vs[p.ls.indexOf(t.match(/angle of the (\w+) sector/)![1])] / 100) * 360); },
  "pie.diff": (t) => { const p = pie(t); const m = t.match(/spent on (\w+) than on (\w+)\?/)!; return rupees(((p.vs[p.ls.indexOf(m[1])] - p.vs[p.ls.indexOf(m[2])]) / 100) * p.total); },
  "pie.ratio": (t) => { const p = pie(t); const m = t.match(/spent on (\w+) to that spent on (\w+)\?/)!; return ratio((p.vs[p.ls.indexOf(m[1])] * p.total) / 100, (p.vs[p.ls.indexOf(m[2])] * p.total) / 100); },
  "pie.growth": (t) => { const p = pie(t); const g = num(t.match(/rises by (\d+)%/)![1]); const it = t.match(/spent on (\w+)\?/)![1]; return rupees(p.total * (1 + g / 100) * (p.vs[p.ls.indexOf(it)] / 100)); },
  "pie.angle_sum": (t) => { const p = pie(t); const m = t.match(/angle of the (\w+) and (\w+) sectors/)!; return deg(((p.vs[p.ls.indexOf(m[1])] + p.vs[p.ls.indexOf(m[2])]) / 100) * 360); },

  "line.change": (t) => { const { ls, vs } = line(t); const m = t.match(/from (\w{3}) to (\w{3})\?/)!; return fmt(vs[ls.indexOf(m[2])] - vs[ls.indexOf(m[1])]); },
  "line.avg": (t) => { const { vs } = line(t); return fmt(sum(vs) / vs.length); },
  "line.pct": (t) => { const { ls, vs } = line(t); const m = t.match(/from (\w{3}) to (\w{3})\?/)!; const o = vs[ls.indexOf(m[1])], n = vs[ls.indexOf(m[2])]; return pct(((n - o) / o) * 100); },
  "line.max_rise": (t) => { const { vs } = line(t); return argmaxUnique(vs.slice(1).map((v, i) => v - vs[i]), MONTHS.slice(1)); },
  "line.max_growth": (t) => { const { vs } = line(t); return argmaxUnique(vs.slice(1).map((v, i) => (v - vs[i]) / vs[i]), MONTHS.slice(1)); },
  "line.halves": (t) => { const { vs } = line(t); return ratio(sum(vs.slice(0, 3)), sum(vs.slice(3, 6))); },

  "case.it": (t) => { const c = caselet(t); return fmt((c.N * c.it) / 100); },
  "case.sales_pct": (t) => { const c = caselet(t); return pct(100 - c.it - c.hr); },
  "case.women_it": (t) => { const c = caselet(t); return fmt((((c.N * c.it) / 100) * c.w) / 100); },
  "case.sales": (t) => { const c = caselet(t); return fmt(c.N - (c.N * c.it) / 100 - (c.N * c.hr) / 100); },
  "case.men_it": (t) => { const c = caselet(t); const it = (c.N * c.it) / 100; return fmt(it - (it * c.w) / 100); },
  "case.women_pct_total": (t) => { const c = caselet(t); return pct(((((c.N * c.it) / 100) * c.w) / 100 / c.N) * 100); },

  "cmp.gap": (t) => { const d = trade(t); const y = t.match(/in (\d{4})\?/)![1]; const i = d.ys.indexOf(y); return fmt(d.im[i] - d.ex[i]); },
  "cmp.count": (t) => { const d = trade(t); return fmt(d.ex.filter((e, i) => e > d.im[i]).length); },
  "cmp.ratio": (t) => { const d = trade(t); return ratio(sum(d.ex), sum(d.im)); },
  "cmp.ex_growth": (t) => { const d = trade(t); const m = t.match(/exports from (\d{4}) to (\d{4})\?/)!; const o = d.ex[d.ys.indexOf(m[1])], n = d.ex[d.ys.indexOf(m[2])]; return pct(((n - o) / o) * 100); },
  "cmp.max_deficit": (t) => { const d = trade(t); return argmaxUnique(d.im.map((v, i) => v - d.ex[i]), d.ys); },
  "cmp.avg_gap": (t) => { const d = trade(t); return fmt(sum(d.im.map((v, i) => v - d.ex[i])) / d.ys.length); },

  "lda.top": (t) => { const d = marks(t); return argmaxUnique(d.ms.map(sum), d.ns); },
  "lda.count_subject": (t) => { const d = marks(t); const m = t.match(/more than (\d+) in (Maths|Physics|Chemistry)\?/)!; const s = SUBJ.indexOf(m[2]); return fmt(d.ms.filter((r) => r[s] > Number(m[1])).length); },
  "lda.all": (t) => { const d = marks(t); const k = Number(t.match(/more than (\d+) in all/)![1]); return fmt(d.ms.filter((r) => r.every((x) => x > k)).length); },
  "lda.any": (t) => { const d = marks(t); const k = Number(t.match(/more than (\d+) in at least one/)![1]); return fmt(d.ms.filter((r) => r.some((x) => x > k)).length); },
  "lda.above_class_avg": (t) => { const d = marks(t); const tots = d.ms.map(sum); const avg = sum(tots) / tots.length; return fmt(tots.filter((x) => x > avg).length); },
  "lda.top_subject": (t) => { const d = marks(t); const s = SUBJ.indexOf(t.match(/scored the highest in (Maths|Physics|Chemistry)\?/)![1]); return argmaxUnique(d.ms.map((r) => r[s]), d.ns); },

  "ms.part": (t) => { const d = multi(t); const m = t.match(/Plant ([ABC]) produce in (\d{4})\?/)!; const tot = d.tot.find(([y]) => y === m[2])![1]; return fmt((tot * d.sh.get(m[1])!) / 100); },
  "ms.diff": (t) => { const d = multi(t); const m = t.match(/Plant ([ABC]) produce than Plant ([ABC]) in (\d{4})\?/)!; const tot = d.tot.find(([y]) => y === m[3])![1]; return fmt((tot * d.sh.get(m[1])!) / 100 - (tot * d.sh.get(m[2])!) / 100); },
  "ms.growth": (t) => { const d = multi(t); const [[, a], [, b]] = d.tot; return pct(((b - a) / a) * 100); },
  "ms.same_share_prev": (t) => { const d = multi(t); const m = t.match(/If Plant ([ABC]) had the same percentage share in (\d{4})/)!; const tot = d.tot.find(([y]) => y === m[2])![1]; return fmt((tot * d.sh.get(m[1])!) / 100); },
  "ms.next_year": (t) => { const d = multi(t); const g = Number(t.match(/grows by (\d+)%/)![1]); const p = t.match(/Plant ([ABC]) keeps/)![1]; const tot = d.tot[d.tot.length - 1][1]; return fmt((tot + (tot * g) / 100) * (d.sh.get(p)! / 100)); },
};
