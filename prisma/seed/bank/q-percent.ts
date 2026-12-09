import { type Topic, mcq, pick, int, fmt, rupees, pct } from "./core";

const chg = (v: number) => (v >= 0 ? `${fmt(v)}% increase` : `${fmt(-v)}% decrease`);
export { chg };

export const percentages: Topic = {
  slug: "percentages",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const x = pick([5, 12.5, 15, 20, 25, 35, 40, 45, 60, 75]), n = 40 * int(3, 30), c = (n * x) / 100;
        return mcq("pct.of", c, [c + n / 10, c * 2, (n * x) / 1000], fmt, `What is ${x}% of ${fmt(n)}?`, `${fmt(n)} × ${x}/100 = ${fmt(c)}.`, ["Basic percentage"]); },
      () => { const old = 100 * int(2, 40), p = pick([5, 8, 10, 12, 15, 20, 25]), nw = (old * (100 + p)) / 100;
        return mcq("pct.increase", p, [((nw - old) / nw) * 100, p + 5, p * 2], pct, `A price increases from ₹${fmt(old)} to ₹${fmt(nw)}. Find the percentage increase.`, `Increase = ${fmt(nw - old)}. ${fmt(nw - old)}/${fmt(old)} × 100 = ${p}%.`, ["Percentage change"], "Always divide by the original value."); },
      () => { const whole = pick([40, 50, 80, 120, 160, 200, 250]), p = pick([10, 20, 25, 30, 40, 60, 75]), part = (whole * p) / 100;
        return mcq("pct.what_percent", p, [whole / part, p + 10, 100 - p], pct, `${fmt(part)} is what percent of ${whole}?`, `${fmt(part)}/${whole} × 100 = ${p}%.`, ["Basic percentage"]); },
      () => { const p = pick([10, 15, 20, 25, 40]), n = 20 * int(2, 25), part = (n * p) / 100;
        return mcq("pct.whole", n, [(part * p) / 100, n + 20, n * 2], fmt, `${p}% of a number is ${fmt(part)}. Find the number.`, `Number = ${fmt(part)} × 100/${p} = ${fmt(n)}.`, ["Basic percentage"]); },
    ],
    INTERMEDIATE: [
      () => { const a = pick([10, 20, 25, 30, 40, 50]), b = pick([10, 20, 25]), c = a - b - (a * b) / 100;
        return { ...mcq("pct.successive", c, [a - b, a - b - 5, c + 4], chg, `A price is increased by ${a}% and then decreased by ${b}%. Find the net change.`, `Net = a + b + ab/100 = ${a} − ${b} − ${fmt((a * b) / 100)} = ${fmt(c)}%.`, ["Successive change"], undefined, true) }; },
      () => { const x = pick([20, 25, 50, 60, 100, 12.5]), c = (x / (100 + x)) * 100;
        return mcq("pct.less_than", c, [x, (x / (100 - x)) * 100, c + 5], pct, `If A's salary is ${x}% more than B's, by what percent is B's salary less than A's?`, `B is less by x/(100 + x) × 100 = ${x}/${100 + x} × 100 = ${fmt(c)}%.`, ["Reverse comparison"]); },
      () => { const pass = pick([33, 35, 40, 45]), got = pass - pick([5, 7, 10]), max = 100 * int(2, 8), fail = ((pass - got) * max) / 100;
        return mcq("pct.max_marks", max, [max + 100, fail * 10, max - 100], (v) => `${fmt(v)} marks`, `A student scores ${got}% marks and fails by ${fmt(fail)} marks. The pass mark is ${pass}%. Find the maximum marks.`, `${pass}% − ${got}% = ${pass - got}% of max = ${fmt(fail)}. Max = ${fmt(fail)} × 100/${pass - got} = ${fmt(max)}.`, ["Exam marks"]); },
      () => { const x = pick([20, 25, 40, 50]), c = (x / (100 - x)) * 100;
        return mcq("pct.more_than", c, [x, (x / (100 + x)) * 100, c + 10], pct, `If B's income is ${x}% less than A's, by what percent is A's income more than B's?`, `A is more by x/(100 − x) × 100 = ${x}/${100 - x} × 100 = ${fmt(c)}%.`, ["Reverse comparison"]); },
    ],
    HARD: [
      () => { const r = pick([10, 20, 25, 30, 50, 60]), c = (r / (100 + r)) * 100;
        return mcq("pct.consumption", c, [r, (r / (100 - r)) * 100, c - 3], pct, `The price of petrol rises by ${r}%. By what percent should a family reduce consumption to keep expenditure unchanged?`, `Reduction = r/(100 + r) × 100 = ${r}/${100 + r} × 100 = ${fmt(c)}%.`, ["Consumption–expenditure"]); },
      () => { const P = 1000 * int(50, 200), a = pick([4, 5, 8, 10]), b = pick([5, 10, 4]), c = P * (1 + a / 100) * (1 - b / 100);
        return mcq("pct.population", c, [P * (1 + (a - b) / 100), P, c + 1000], fmt, `A town's population is ${fmt(P)}. It grows ${a}% in the first year and falls ${b}% in the second. Find the population after two years.`, `${fmt(P)} × ${1 + a / 100} × ${1 - b / 100} = ${fmt(c)}.`, ["Population"]); },
      () => { const w = pick([55, 60, 65, 70]), total = 1000 * int(5, 30), margin = ((2 * w - 100) * total) / 100;
        return mcq("pct.election", total, [margin * 2, total / 2, (margin * 100) / w], (v) => `${fmt(v)} votes`, `In an election between two candidates, the winner gets ${w}% of the valid votes and wins by ${fmt(margin)} votes. Find the total number of valid votes.`, `Margin = ${w}% − ${100 - w}% = ${2 * w - 100}% of total = ${fmt(margin)}. Total = ${fmt(margin)} × 100/${2 * w - 100} = ${fmt(total)}.`, ["Elections"]); },
      () => { const s = 1000 * int(20, 80), r = pick([20, 25, 30]), f = pick([20, 25, 40, 50]), left = s * (1 - r / 100) * (1 - f / 100);
        return mcq("pct.remaining", left, [s * (1 - (r + f) / 100), left + 1000, s * (r / 100)], rupees, `Anu earns ₹${fmt(s)} a month. She spends ${r}% on rent and ${f}% of the remainder on food. How much is left?`, `After rent: ${fmt(s)} × ${1 - r / 100} = ${fmt(s * (1 - r / 100))}. After food: × ${1 - f / 100} = ${fmt(left)}.`, ["Successive change"]); },
    ],
  },
};
