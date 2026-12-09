import { type Topic, mcq, choice, pick, int, fmt, pct, rupees, gcd, shuffle } from "./core";

const plain = fmt;
const deg = (n: number) => `${fmt(n)}°`;
const ratioStr = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
const ratioFill = () => ratioStr(int(1, 30), int(1, 30));
const series = (k: number, lo: number, hi: number, step = 10) => Array.from({ length: k }, () => step * int(lo / step, hi / step));
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const pairs = (labels: string[], vs: number[]) => labels.map((l, i) => `${l}: ${fmt(vs[i])}`).join(", ");

// ---------------- Tables ----------------
const REGIONS = ["North", "South", "East", "West", "Central"];
const YEARS = ["2022", "2023", "2024"];
function table() { const rows = shuffle(REGIONS).slice(0, 4); const data = rows.map(() => series(3, 80, 300)); const text = `Table — Sales (₹ lakh) by region. Columns: ${YEARS.join(", ")}. ${rows.map((r, i) => `${r}: ${data[i].join(", ")}`).join("; ")}.`; return { rows, data, text }; }
export const tables: Topic = {
  slug: "tables", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const t = table(), i = int(0, 3), tot = sum(t.data[i]); return mcq("tab.row_total", tot, [tot - t.data[i][0], tot + 10, sum(t.data.map((r) => r[2]))], plain, `${t.text} What is ${t.rows[i]}'s total sales over the three years (₹ lakh)?`, `${t.data[i].join(" + ")} = ${tot}.`, ["Totals"]); },
      () => { const t = table(), j = int(0, 2), avg = sum(t.data.map((r) => r[j])) / 4; return mcq("tab.col_avg", avg, [avg + 10, sum(t.data.map((r) => r[j])) / 3, avg - 5], plain, `${t.text} What is the average sales across the four regions in ${YEARS[j]} (₹ lakh)?`, `(${t.data.map((r) => r[j]).join(" + ")}) / 4 = ${fmt(avg)}.`, ["Averages"]); },
    ],
    INTERMEDIATE: [
      () => { const t = table(), i = int(0, 3), [a, b] = pick([[0, 1], [1, 2], [0, 2]]); const o = t.data[i][a], nw = t.data[i][b]; if (o === nw) return tables.gens.EASY[0](); const p = ((nw - o) / o) * 100;
        return mcq("tab.pct_change", p, [((nw - o) / nw) * 100, -p, p + 5], pct, `${t.text} What is the percentage change in ${t.rows[i]}'s sales from ${YEARS[a]} to ${YEARS[b]}?`, `(${nw} − ${o}) / ${o} × 100 = ${fmt(p)}%.`, ["Percentage change"], "Divide by the earlier year.", true); },
      () => { const t = table(), j = int(0, 2), i = int(0, 3), tot = sum(t.data.map((r) => r[j])); const s = (t.data[i][j] / tot) * 100;
        return mcq("tab.share", s, [(t.data[i][j] / sum(t.data[i])) * 100, 25, s + 3], pct, `${t.text} In ${YEARS[j]}, ${t.rows[i]}'s sales were what percentage of the total sales of all four regions?`, `${t.data[i][j]} / ${tot} × 100 = ${fmt(s)}%.`, ["Share of total"]); },
    ],
    HARD: [
      () => { const t = table(), [i, k] = shuffle([0, 1, 2, 3]).slice(0, 2), A = sum(t.data[i]), B = sum(t.data[k]);
        return choice("tab.ratio", ratioStr(A, B), [ratioStr(B, A), ratioStr(t.data[i][0], t.data[k][0]), ratioStr(A + 10, B)], `${t.text} What is the ratio of ${t.rows[i]}'s total sales to ${t.rows[k]}'s total sales over the three years?`, `${A} : ${B} = ${ratioStr(A, B)}.`, ["Ratios"], undefined, ratioFill); },
      () => { const t = table(); const tots = t.data.map(sum); const best = Math.max(...tots); if (tots.filter((x) => x === best).length > 1) return tables.gens.HARD[0](); const r = t.rows[tots.indexOf(best)];
        return choice("tab.max_row", r, t.rows.filter((x) => x !== r), `${t.text} Which region had the highest total sales over the three years?`, `Totals: ${t.rows.map((x, i) => `${x} ${tots[i]}`).join(", ")}.`, ["Comparison"]); },
    ],
  },
};

// ---------------- Bar graphs ----------------
const BRANCHES = ["CSE", "ECE", "EEE", "ME", "CE", "IT"];
function bars() { const ls = shuffle(BRANCHES).slice(0, 5); const vs = series(5, 30, 200, 5); return { ls, vs, text: `Bar graph — Students placed by branch: ${pairs(ls, vs)}.` }; }
export const barGraphs: Topic = {
  slug: "bar-graphs", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const b = bars(), d = Math.max(...b.vs) - Math.min(...b.vs); if (!d) return barGraphs.gens.EASY[1](); return mcq("bar.range", d, [Math.max(...b.vs), d + 5, d - 5], plain, `${b.text} What is the difference between the highest and the lowest number of students placed?`, `${Math.max(...b.vs)} − ${Math.min(...b.vs)} = ${d}.`, ["Differences"]); },
      () => { const b = bars(), avg = sum(b.vs) / 5; return mcq("bar.avg", avg, [avg + 5, sum(b.vs) / 4, avg - 5], plain, `${b.text} What is the average number of students placed per branch?`, `${sum(b.vs)} / 5 = ${fmt(avg)}.`, ["Averages"]); },
    ],
    INTERMEDIATE: [
      () => { const b = bars(), i = int(0, 4), s = (b.vs[i] / sum(b.vs)) * 100; return mcq("bar.share", s, [20, s + 4, (b.vs[i] / Math.max(...b.vs)) * 100], pct, `${b.text} What percentage of all placements came from ${b.ls[i]}?`, `${b.vs[i]} / ${sum(b.vs)} × 100 = ${fmt(s)}%.`, ["Share of total"]); },
      () => { const b = bars(), [i, k] = shuffle([0, 1, 2, 3, 4]).slice(0, 2); return choice("bar.ratio", ratioStr(b.vs[i], b.vs[k]), [ratioStr(b.vs[k], b.vs[i]), ratioStr(b.vs[i] + 5, b.vs[k])], `${b.text} What is the ratio of placements in ${b.ls[i]} to those in ${b.ls[k]}?`, `${b.vs[i]} : ${b.vs[k]} = ${ratioStr(b.vs[i], b.vs[k])}.`, ["Ratios"], undefined, ratioFill); },
    ],
    HARD: [
      () => { const b = bars(), avg = sum(b.vs) / 5, c = b.vs.filter((v) => v > avg).length; return mcq("bar.above_avg", c, [5 - c, c + 1, c - 1 || c + 2], plain, `${b.text} How many branches placed more students than the average per branch?`, `Average = ${fmt(avg)}; above it: ${b.ls.filter((_, i) => b.vs[i] > avg).join(", ")}.`, ["Comparison"]); },
      () => { const b = bars(), [i, k] = shuffle([0, 1, 2, 3, 4]).slice(0, 2); if (b.vs[i] === b.vs[k]) return barGraphs.gens.HARD[0](); const p = ((b.vs[i] - b.vs[k]) / b.vs[k]) * 100;
        return mcq("bar.more_pct", p, [((b.vs[i] - b.vs[k]) / b.vs[i]) * 100, -p, p + 10], pct, `${b.text} By what percentage is the number placed from ${b.ls[i]} more or less than that from ${b.ls[k]}? (A negative answer means less.)`, `(${b.vs[i]} − ${b.vs[k]}) / ${b.vs[k]} × 100 = ${fmt(p)}%.`, ["Percentage comparison"], undefined, true); },
    ],
  },
};

// ---------------- Pie charts ----------------
const ITEMS = ["Rent", "Food", "Transport", "Education", "Savings", "Health", "Others"];
function pie() { const ls = shuffle(ITEMS).slice(0, 5); let ps = [int(4, 8), int(3, 7), int(2, 6), int(2, 5)].map((x) => x * 5); while (sum(ps) >= 95) ps = ps.map((p) => Math.max(5, p - 5)); ps.push(100 - sum(ps)); const total = 1000 * pick([40, 50, 60, 72, 80, 90, 120]); return { ls, ps, total, text: `Pie chart — Distribution of a family's monthly budget of ${rupees(total)}: ${ls.map((l, i) => `${l} ${ps[i]}%`).join(", ")}.` }; }
export const pieCharts: Topic = {
  slug: "pie-charts", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const p = pie(), i = int(0, 4), v = (p.ps[i] * p.total) / 100; return mcq("pie.amount", v, [p.ps[i] * 100, v * 2, v + 1000], rupees, `${p.text} How much is spent on ${p.ls[i]}?`, `${p.ps[i]}% of ${rupees(p.total)} = ${rupees(v)}.`, ["Amounts"]); },
      () => { const p = pie(), i = int(0, 4); return mcq("pie.angle", p.ps[i] * 3.6, [p.ps[i] * 3, p.ps[i] * 4, 360 - p.ps[i] * 3.6], deg, `${p.text} What is the central angle of the ${p.ls[i]} sector?`, `${p.ps[i]} × 3.6 = ${fmt(p.ps[i] * 3.6)}°.`, ["Angles"]); },
    ],
    INTERMEDIATE: [
      () => { const p = pie(), [i, k] = shuffle([0, 1, 2, 3, 4]).slice(0, 2); if (p.ps[i] === p.ps[k]) return pieCharts.gens.EASY[0](); const [a, b] = p.ps[i] > p.ps[k] ? [i, k] : [k, i]; const v = ((p.ps[a] - p.ps[b]) * p.total) / 100;
        return mcq("pie.diff", v, [(p.ps[a] * p.total) / 100, v * 2, v + 500], rupees, `${p.text} How much more is spent on ${p.ls[a]} than on ${p.ls[b]}?`, `(${p.ps[a]} − ${p.ps[b]})% of ${rupees(p.total)} = ${rupees(v)}.`, ["Differences"]); },
      () => { const p = pie(), [i, k] = shuffle([0, 1, 2, 3, 4]).slice(0, 2); return choice("pie.ratio", ratioStr(p.ps[i], p.ps[k]), [ratioStr(p.ps[k], p.ps[i]), ratioStr(p.ps[i] + 5, p.ps[k])], `${p.text} What is the ratio of the amount spent on ${p.ls[i]} to that spent on ${p.ls[k]}?`, `Ratio of percentages ${p.ps[i]} : ${p.ps[k]} = ${ratioStr(p.ps[i], p.ps[k])}.`, ["Ratios"], undefined, ratioFill); },
    ],
    HARD: [
      () => { const p = pie(), i = int(0, 4), up = pick([10, 20, 25, 50]); const v = ((p.ps[i] * p.total) / 100) * (1 + up / 100); return mcq("pie.growth", v, [(p.ps[i] * p.total) / 100 + up * 100, (p.ps[i] * p.total) / 100, v + 1000], rupees, `${p.text} If the total budget rises by ${up}% next month and the percentage split stays the same, how much will be spent on ${p.ls[i]}?`, `New total = ${rupees(p.total * (1 + up / 100))}; ${p.ps[i]}% of it = ${rupees(v)}.`, ["Growth"]); },
      () => { const p = pie(), [i, k] = shuffle([0, 1, 2, 3, 4]).slice(0, 2); const v = ((p.ps[i] + p.ps[k]) * 3.6); return mcq("pie.angle_sum", v, [(p.ps[i] + p.ps[k]) * 3, v + 18, 360 - v], deg, `${p.text} What is the combined central angle of the ${p.ls[i]} and ${p.ls[k]} sectors?`, `(${p.ps[i]} + ${p.ps[k]}) × 3.6 = ${fmt(v)}°.`, ["Angles"]); },
    ],
  },
};

// ---------------- Line graphs ----------------
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
function line() { const vs = series(6, 40, 200); return { vs, text: `Line graph — Monthly sales (units): ${pairs(MONTHS, vs)}.` }; }
export const lineGraphs: Topic = {
  slug: "line-graphs", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const l = line(), i = int(0, 4), d = l.vs[i + 1] - l.vs[i]; return mcq("line.change", d, [-d || 5, Math.abs(d) + 10, l.vs[i + 1]], plain, `${l.text} What is the change in sales from ${MONTHS[i]} to ${MONTHS[i + 1]}? (A negative answer means a fall.)`, `${l.vs[i + 1]} − ${l.vs[i]} = ${d}.`, ["Change"], undefined, true); },
      () => { const l = line(), avg = sum(l.vs) / 6; return mcq("line.avg", avg, [avg + 10, sum(l.vs) / 5, avg - 10], plain, `${l.text} What is the average monthly sales over the six months?`, `${sum(l.vs)} / 6 = ${fmt(avg)}.`, ["Averages"]); },
    ],
    INTERMEDIATE: [
      () => { const l = line(), i = int(0, 3), k = int(i + 1, 5), p = ((l.vs[k] - l.vs[i]) / l.vs[i]) * 100; if (l.vs[k] === l.vs[i]) return lineGraphs.gens.EASY[1](); return mcq("line.pct", p, [((l.vs[k] - l.vs[i]) / l.vs[k]) * 100, -p, p + 5], pct, `${l.text} What is the percentage change in sales from ${MONTHS[i]} to ${MONTHS[k]}?`, `(${l.vs[k]} − ${l.vs[i]}) / ${l.vs[i]} × 100 = ${fmt(p)}%.`, ["Percentage change"], undefined, true); },
      () => { const l = line(); const ch = l.vs.slice(1).map((v, i) => v - l.vs[i]); const best = Math.max(...ch); if (best <= 0 || ch.filter((c) => c === best).length > 1) return lineGraphs.gens.EASY[0](); const m = MONTHS[ch.indexOf(best) + 1];
        return choice("line.max_rise", m, MONTHS.slice(1).filter((x) => x !== m), `${l.text} In which month was the increase in sales over the previous month the largest (in units)?`, `Changes: ${MONTHS.slice(1).map((x, i) => `${x} ${ch[i]}`).join(", ")}.`, ["Largest change"]); },
    ],
    HARD: [
      () => { const l = line(); const g = l.vs.slice(1).map((v, i) => (v - l.vs[i]) / l.vs[i]); const best = Math.max(...g); if (best <= 0 || g.filter((x) => Math.abs(x - best) < 1e-9).length > 1) return lineGraphs.gens.HARD[1](); const m = MONTHS[g.indexOf(best) + 1]; const ch = l.vs.slice(1).map((v, i) => v - l.vs[i]); const absM = MONTHS[ch.indexOf(Math.max(...ch)) + 1];
        return choice("line.max_growth", m, [absM, ...MONTHS.slice(1)].filter((x) => x !== m), `${l.text} In which month was the percentage increase in sales over the previous month the highest?`, `Growth: ${MONTHS.slice(1).map((x, i) => `${x} ${fmt(g[i] * 100)}%`).join(", ")}.`, ["Growth rates"]); },
      () => { const l = line(), half1 = sum(l.vs.slice(0, 3)), half2 = sum(l.vs.slice(3)); return choice("line.halves", ratioStr(half1, half2), [ratioStr(half2, half1), ratioStr(half1 + 10, half2)], `${l.text} What is the ratio of total sales in Jan–Mar to total sales in Apr–Jun?`, `${half1} : ${half2} = ${ratioStr(half1, half2)}.`, ["Ratios"], undefined, ratioFill); },
    ],
  },
};

// ---------------- Caselets ----------------
function caselet() { const N = 100 * int(4, 20); const it = 5 * int(6, 10), hr = 5 * int(1, 4), sales = 100 - it - hr; const w = pick([20, 25, 30, 40, 50]); return { N, it, hr, sales, w, text: `A company has ${fmt(N)} employees. ${it}% work in IT and ${hr}% work in HR; the rest work in Sales. ${w}% of the IT employees are women.` }; }
export const caselets: Topic = {
  slug: "caselet-analysis", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const c = caselet(); return mcq("case.it", (c.it * c.N) / 100, [(c.hr * c.N) / 100, (c.sales * c.N) / 100, (c.it * c.N) / 100 + 10], plain, `${c.text} How many employees work in IT?`, `${c.it}% of ${fmt(c.N)} = ${fmt((c.it * c.N) / 100)}.`, ["Percent of total"]); },
      () => { const c = caselet(); return mcq("case.sales_pct", c.sales, [100 - c.it, 100 - c.hr, c.sales + 5], pct, `${c.text} What percentage of employees work in Sales?`, `100 − ${c.it} − ${c.hr} = ${c.sales}%.`, ["The rest"]); },
    ],
    INTERMEDIATE: [
      () => { const c = caselet(), v = (c.w * c.it * c.N) / 10000; return mcq("case.women_it", v, [(c.w * c.N) / 100, (c.it * c.N) / 100 - v, v + 10], plain, `${c.text} How many women work in IT?`, `${c.w}% of ${c.it}% of ${fmt(c.N)} = ${fmt(v)}.`, ["Nested percentages"]); },
      () => { const c = caselet(), v = (c.sales * c.N) / 100; return mcq("case.sales", v, [(c.hr * c.N) / 100, ((100 - c.it) * c.N) / 100, v + 20], plain, `${c.text} How many employees work in Sales?`, `${c.sales}% of ${fmt(c.N)} = ${fmt(v)}.`, ["The rest"]); },
    ],
    HARD: [
      () => { const c = caselet(), v = (c.it * c.N) / 100 - (c.w * c.it * c.N) / 10000; return mcq("case.men_it", v, [(c.w * c.it * c.N) / 10000, ((100 - c.w) * c.N) / 100, v + 15], plain, `${c.text} How many men work in IT?`, `IT = ${fmt((c.it * c.N) / 100)}; women = ${fmt((c.w * c.it * c.N) / 10000)}; men = ${fmt(v)}.`, ["Nested percentages"]); },
      () => { const c = caselet(), v = ((c.w * c.it) / 100 / 100) * 100; return mcq("case.women_pct_total", v, [c.w, c.it, v + 2], pct, `${c.text} Women in IT form what percentage of all employees in the company?`, `${c.w}% × ${c.it}% = ${fmt(v)}% of all employees.`, ["Nested percentages"]); },
    ],
  },
};

// ---------------- Data comparison ----------------
function trade() { const ys = ["2020", "2021", "2022", "2023", "2024"]; const ex = series(5, 100, 300), im = series(5, 100, 300); return { ys, ex, im, text: `Exports and imports of a country (₹ thousand crore) — ${ys.map((y, i) => `${y}: exports ${ex[i]}, imports ${im[i]}`).join("; ")}.` }; }
export const dataComparison: Topic = {
  slug: "data-comparison", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const t = trade(), i = int(0, 4), d = t.im[i] - t.ex[i]; return mcq("cmp.gap", d, [-d || 10, t.im[i], Math.abs(d) + 10], plain, `${t.text} What was the trade deficit (imports − exports) in ${t.ys[i]}? (A negative value means a surplus.)`, `${t.im[i]} − ${t.ex[i]} = ${d}.`, ["Gaps"], undefined, true); },
      () => { const t = trade(), c = t.ex.filter((e, i) => e > t.im[i]).length; return mcq("cmp.count", c, [5 - c, c + 1, c - 1 < 0 ? c + 2 : c - 1], plain, `${t.text} In how many of these years did exports exceed imports?`, `Years with exports > imports: ${t.ys.filter((_, i) => t.ex[i] > t.im[i]).join(", ") || "none"}.`, ["Counting"], undefined, true); },
    ],
    INTERMEDIATE: [
      () => { const t = trade(); return choice("cmp.ratio", ratioStr(sum(t.ex), sum(t.im)), [ratioStr(sum(t.im), sum(t.ex)), ratioStr(t.ex[0], t.im[0])], `${t.text} What is the ratio of total exports to total imports over the five years?`, `${sum(t.ex)} : ${sum(t.im)} = ${ratioStr(sum(t.ex), sum(t.im))}.`, ["Ratios"], undefined, ratioFill); },
      () => { const t = trade(), i = int(0, 3); if (t.ex[i] === t.ex[i + 1]) return dataComparison.gens.EASY[0](); const p = ((t.ex[i + 1] - t.ex[i]) / t.ex[i]) * 100; return mcq("cmp.ex_growth", p, [((t.im[i + 1] - t.im[i]) / t.im[i]) * 100, -p, p + 5], pct, `${t.text} What was the percentage change in exports from ${t.ys[i]} to ${t.ys[i + 1]}?`, `(${t.ex[i + 1]} − ${t.ex[i]}) / ${t.ex[i]} × 100 = ${fmt(p)}%.`, ["Percentage change"], undefined, true); },
    ],
    HARD: [
      () => { const t = trade(); const d = t.im.map((v, i) => v - t.ex[i]); const best = Math.max(...d); if (best <= 0 || d.filter((x) => x === best).length > 1) return dataComparison.gens.INTERMEDIATE[0](); const y = t.ys[d.indexOf(best)];
        return choice("cmp.max_deficit", y, t.ys.filter((x) => x !== y), `${t.text} In which year was the trade deficit (imports − exports) the largest?`, `Deficits: ${t.ys.map((x, i) => `${x} ${d[i]}`).join(", ")}.`, ["Gaps"]); },
      () => { const t = trade(), avgGap = (sum(t.im) - sum(t.ex)) / 5; return mcq("cmp.avg_gap", avgGap, [sum(t.im) / 5, Math.abs(avgGap) + 10, -avgGap || 5], plain, `${t.text} What was the average annual trade deficit (imports − exports) over the five years? (A negative value means a surplus.)`, `(${sum(t.im)} − ${sum(t.ex)}) / 5 = ${fmt(avgGap)}.`, ["Averages"], undefined, true); },
    ],
  },
};

// ---------------- Logical data analysis ----------------
const STU = ["Anu", "Ravi", "Meera", "Joseph", "Fathima", "Kiran"];
function marks() { const names = shuffle(STU).slice(0, 5); const m = names.map(() => [int(35, 95), int(35, 95), int(35, 95)]); return { names, m, text: `Marks out of 100 in Maths, Physics and Chemistry — ${names.map((n, i) => `${n}: ${m[i].join(", ")}`).join("; ")}.` }; }
export const logicalData: Topic = {
  slug: "logical-data-analysis", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [
      () => { const d = marks(), tots = d.m.map(sum), best = Math.max(...tots); if (tots.filter((x) => x === best).length > 1) return logicalData.gens.EASY[0](); const w = d.names[tots.indexOf(best)]; return choice("lda.top", w, d.names.filter((x) => x !== w), `${d.text} Who has the highest total marks?`, `Totals: ${d.names.map((n, i) => `${n} ${tots[i]}`).join(", ")}.`, ["Totals"]); },
      () => { const d = marks(), k = 5 * int(10, 16), s = int(0, 2), c = d.m.filter((r) => r[s] > k).length; return mcq("lda.count_subject", c, [5 - c, c + 1, c - 1 < 0 ? c + 2 : c - 1], plain, `${d.text} How many students scored more than ${k} in ${["Maths", "Physics", "Chemistry"][s]}?`, `Count of ${["Maths", "Physics", "Chemistry"][s]} marks above ${k}: ${c}.`, ["Conditions"], undefined, true); },
    ],
    INTERMEDIATE: [
      () => { const d = marks(), k = 5 * int(8, 13), c = d.m.filter((r) => r.every((x) => x > k)).length; return mcq("lda.all", c, [d.m.filter((r) => r.some((x) => x > k)).length, c + 1, c + 2], plain, `${d.text} How many students scored more than ${k} in all three subjects?`, `Students with every mark above ${k}: ${d.names.filter((_, i) => d.m[i].every((x) => x > k)).join(", ") || "none"}.`, ["All conditions"], undefined, true); },
      () => { const d = marks(), k = 5 * int(14, 18), c = d.m.filter((r) => r.some((x) => x > k)).length; return mcq("lda.any", c, [d.m.filter((r) => r.every((x) => x > k)).length === c ? c + 1 : d.m.filter((r) => r.every((x) => x > k)).length, c + 2, 5 - c === c ? c + 3 : 5 - c], plain, `${d.text} How many students scored more than ${k} in at least one subject?`, `Students with at least one mark above ${k}: ${d.names.filter((_, i) => d.m[i].some((x) => x > k)).join(", ") || "none"}.`, ["At least one"], undefined, true); },
    ],
    HARD: [
      () => { const d = marks(), avgs = d.m.map((r) => sum(r) / 3), all = sum(avgs) / 5, c = avgs.filter((a) => a > all).length; return mcq("lda.above_class_avg", c, [5 - c, c + 1, c - 1 < 0 ? c + 2 : c - 1], plain, `${d.text} How many students have a total above the class average total?`, `Class average total = ${fmt(all * 3)}; above it: ${d.names.filter((_, i) => avgs[i] > all).join(", ")}.`, ["Comparison"], undefined, true); },
      () => { const d = marks(), s = int(0, 2), col = d.m.map((r) => r[s]), best = Math.max(...col); if (col.filter((x) => x === best).length > 1) return logicalData.gens.HARD[0](); const w = d.names[col.indexOf(best)]; const k = 5 * int(9, 12); const passAll = d.names.filter((_, i) => d.m[i].every((x) => x >= k));
        return choice("lda.top_subject", w, d.names.filter((x) => x !== w), `${d.text} A student must score at least ${k} in every subject to pass. Among all the students, who scored the highest in ${["Maths", "Physics", "Chemistry"][s]}?`, `${["Maths", "Physics", "Chemistry"][s]} marks: ${d.names.map((n, i) => `${n} ${col[i]}`).join(", ")}. (Students passing all subjects: ${passAll.join(", ") || "none"}.)`, ["Conditions"]); },
    ],
  },
};

// ---------------- Multi-source DI ----------------
function multi() { const ys = ["2023", "2024"]; const tot = [100 * int(3, 12), 100 * int(3, 12)]; let ps = [5 * int(5, 9), 5 * int(3, 6)]; ps.push(100 - sum(ps)); if (ps[2] <= 0) ps = [40, 35, 25]; const pl = ["A", "B", "C"]; return { ys, tot, ps, pl, text: `Source 1 (table) — Total production (tonnes): ${ys[0]}: ${tot[0]}, ${ys[1]}: ${tot[1]}. Source 2 (pie chart) — Share of each plant in ${ys[1]}: Plant A ${ps[0]}%, Plant B ${ps[1]}%, Plant C ${ps[2]}%.` }; }
export const multiSource: Topic = {
  slug: "multi-source-data-interpretation", category: "Analytical and Data Interpretation",
  gens: {
    EASY: [() => { const d = multi(), i = int(0, 2), v = (d.ps[i] * d.tot[1]) / 100; return mcq("ms.part", v, [(d.ps[i] * d.tot[0]) / 100 === v ? v + 10 : (d.ps[i] * d.tot[0]) / 100, v + 20, d.ps[i] * 10], plain, `${d.text} How many tonnes did Plant ${d.pl[i]} produce in ${d.ys[1]}?`, `${d.ps[i]}% of ${d.tot[1]} = ${fmt(v)} tonnes.`, ["Total × share"]); }],
    INTERMEDIATE: [
      () => { const d = multi(), [i, k] = shuffle([0, 1, 2]).slice(0, 2); if (d.ps[i] === d.ps[k]) return multiSource.gens.EASY[0](); const [a, b] = d.ps[i] > d.ps[k] ? [i, k] : [k, i]; const v = ((d.ps[a] - d.ps[b]) * d.tot[1]) / 100; return mcq("ms.diff", v, [d.ps[a] - d.ps[b], v + 10, ((d.ps[a] - d.ps[b]) * d.tot[0]) / 100 === v ? v + 20 : ((d.ps[a] - d.ps[b]) * d.tot[0]) / 100], plain, `${d.text} How many more tonnes did Plant ${d.pl[a]} produce than Plant ${d.pl[b]} in ${d.ys[1]}?`, `(${d.ps[a]} − ${d.ps[b]})% of ${d.tot[1]} = ${fmt(v)}.`, ["Total × share"]); },
      () => { const d = multi(); if (d.tot[0] === d.tot[1]) return multiSource.gens.EASY[0](); const p = ((d.tot[1] - d.tot[0]) / d.tot[0]) * 100; return mcq("ms.growth", p, [((d.tot[1] - d.tot[0]) / d.tot[1]) * 100, -p, p + 5], pct, `${d.text} By what percentage did total production change from ${d.ys[0]} to ${d.ys[1]}?`, `(${d.tot[1]} − ${d.tot[0]}) / ${d.tot[0]} × 100 = ${fmt(p)}%.`, ["Growth"], undefined, true); },
    ],
    HARD: [
      () => { const d = multi(), i = int(0, 2), v = (d.ps[i] * d.tot[0]) / 100; return mcq("ms.same_share_prev", v, [(d.ps[i] * d.tot[1]) / 100 === v ? v + 10 : (d.ps[i] * d.tot[1]) / 100, v + 15, d.tot[0] / 3], plain, `${d.text} If Plant ${d.pl[i]} had the same percentage share in ${d.ys[0]}, how many tonnes did it produce in ${d.ys[0]}?`, `${d.ps[i]}% of ${d.tot[0]} = ${fmt(v)} tonnes.`, ["Cross-source"]); },
      () => { const d = multi(), i = int(0, 2), g = pick([10, 20, 25, 50]); const v = ((d.ps[i] * d.tot[1]) / 100) * (1 + g / 100); return mcq("ms.next_year", v, [(d.ps[i] * d.tot[1]) / 100 + g, (d.ps[i] * d.tot[1]) / 100, v + 20], plain, `${d.text} If total production grows by ${g}% in the next year and Plant ${d.pl[i]} keeps its share, how many tonnes will Plant ${d.pl[i]} produce?`, `${d.tot[1]} × ${fmt(1 + g / 100)} × ${d.ps[i]}% = ${fmt(v)}.`, ["Growth then share"]); },
    ],
  },
};
