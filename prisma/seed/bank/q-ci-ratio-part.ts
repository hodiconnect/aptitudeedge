import { type Topic, mcq, choice, pick, int, fmt, rupees, unit, gcd } from "./core";

const ratioStr = (...xs: number[]) => { const g = xs.reduce((a, b) => gcd(a, b)); return xs.map((x) => x / g).join(" : "); };
export { ratioStr };

export const compoundInterest: Topic = {
  slug: "compound-interest",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const P = 1000 * int(2, 50), r = pick([5, 10, 20]), n = 2, A = P * (1 + r / 100) ** n, ci = A - P;
        return mcq("ci.ci2", ci, [(P * r * n) / 100, A, ci + P / 100], rupees, `Find the compound interest on ₹${fmt(P)} at ${r}% per annum for ${n} years, compounded annually.`, `A = ${fmt(P)} × (1 + ${r}/100)² = ${fmt(A)}. CI = ${fmt(A)} − ${fmt(P)} = ₹${fmt(ci)}.`, ["Basic CI"], "Effective 2-year rate = 2R + R²/100."); },
      () => { const P = 1000 * int(2, 40), r = pick([5, 10, 20]), n = pick([2, 3]), A = P * (1 + r / 100) ** n;
        return mcq("ci.amount", A, [P + (P * r * n) / 100, A - P, A + 100], rupees, `Find the amount on ₹${fmt(P)} at ${r}% per annum for ${n} years, compounded annually.`, `A = ${fmt(P)} × ${fmt(1 + r / 100)}^${n} = ₹${fmt(A)}.`, ["Amount"]); },
    ],
    INTERMEDIATE: [
      () => { const P = 4000 * int(1, 10), r = pick([10, 20]), A = P * (1 + r / 200) ** 2, ci = A - P;
        return mcq("ci.half_yearly", ci, [(P * r) / 100, P * (1 + r / 100) - P + 10, ci * 2], rupees, `Find the compound interest on ₹${fmt(P)} at ${r}% per annum for 1 year, compounded half-yearly.`, `Two half-years at ${r / 2}%: A = ${fmt(P)} × ${fmt(1 + r / 200)}² = ${fmt(A)}. CI = ₹${fmt(ci)}.`, ["Half-yearly"], "Halve the rate, double the periods."); },
      () => { const r = pick([5, 10, 20]), P = 1000 * int(2, 40), d = (P * r * r) / 10000;
        return mcq("ci.diff2_find_p", P, [P / 2, P * 2, P + 1000], rupees, `The difference between compound interest and simple interest on a sum for 2 years at ${r}% per annum is ₹${fmt(d)}. Find the sum.`, `CI − SI = P(R/100)² ⇒ P = ${fmt(d)} ÷ (${r}/100)² = ₹${fmt(P)}.`, ["CI − SI"]); },
      () => { const P = 1000 * int(5, 50), r = pick([5, 10, 20]), d = (P * r * r) / 10000;
        return mcq("ci.diff2", d, [(P * r) / 100, d * 2, d + 10], rupees, `Find the difference between compound interest and simple interest on ₹${fmt(P)} for 2 years at ${r}% per annum.`, `Difference = P(R/100)² = ${fmt(P)} × (${r}/100)² = ₹${fmt(d)}.`, ["CI − SI"]); },
    ],
    HARD: [
      () => { const T = pick([3, 4, 5, 6, 8]), k = pick([2, 3]), times = 2 ** k;
        return mcq("ci.doubling", T * k, [T * times, T * (times - 1), T * k + T], unit("years"), `A sum doubles itself in ${T} years at compound interest. In how many years will it become ${times} times itself?`, `${times} = 2^${k}, so it takes ${k} doubling periods: ${k} × ${T} = ${T * k} years.`, ["Growth"]); },
      () => { const P = 1000 * int(5, 30), r = pick([5, 10, 20]), d = P * (r / 100) ** 2 * (3 + r / 100);
        return mcq("ci.diff3", d, [(P * r * r) / 10000, d * 2, d + 100], rupees, `Find the difference between compound interest and simple interest on ₹${fmt(P)} for 3 years at ${r}% per annum.`, `Difference = P(R/100)²(3 + R/100) = ₹${fmt(d)}.`, ["CI − SI"]); },
      () => { const P = 10000 * int(1, 10), r1 = pick([10, 20]), r2 = pick([5, 10]), A = P * (1 + r1 / 100) * (1 + r2 / 100);
        return mcq("ci.two_rates", A, [P * (1 + (r1 + r2) / 100), A + 500, P * (1 + r1 / 100) ** 2], rupees, `₹${fmt(P)} is invested at ${r1}% compound interest in the first year and ${r2}% in the second year. Find the amount after 2 years.`, `A = ${fmt(P)} × ${1 + r1 / 100} × ${1 + r2 / 100} = ₹${fmt(A)}.`, ["Changing rates"]); },
      () => { const V = 10000 * int(5, 20), r = pick([10, 20]), n = 2, v = V * (1 - r / 100) ** n;
        return mcq("ci.depreciation", v, [V * (1 - (r * n) / 100), v + 1000, V - v], rupees, `A machine worth ₹${fmt(V)} depreciates at ${r}% per year. What is its value after ${n} years?`, `Value = ${fmt(V)} × ${1 - r / 100}² = ₹${fmt(v)}.`, ["Depreciation"]); },
    ],
  },
};

export const ratio: Topic = {
  slug: "ratio-and-proportion",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const [a, b] = pick([[2, 3], [3, 5], [4, 5], [5, 7], [3, 7], [1, 4], [7, 9]]); const N = (a + b) * 10 * int(2, 30);
        return mcq("ratio.share_first", (N * a) / (a + b), [(N * b) / (a + b), N / 2, (N * a) / b], fmt, `Divide ${fmt(N)} in the ratio ${a} : ${b}. What is the first part?`, `${a}/${a + b} × ${fmt(N)} = ${fmt((N * a) / (a + b))}.`, ["Division in ratio"]); },
      () => { const a = int(2, 9), b = int(2, 9), c = a * int(2, 6), d = (b * c) / a;
        return mcq("ratio.fourth", d, [(a * c) / b, b + c - a, d + 1], fmt, `Find the fourth proportional to ${a}, ${b} and ${c}.`, `${a} : ${b} = ${c} : d ⇒ d = ${b} × ${c}/${a} = ${fmt(d)}.`, ["Proportion"]); },
      () => { const a = pick([2, 3, 4, 5, 8, 9]), k = int(2, 5), b = a * k, c = b * k;
        return mcq("ratio.third", c, [b + (b - a), (a * b) / 2, c / 2], fmt, `Find the third proportional to ${a} and ${b}.`, `${a} : ${b} = ${b} : c ⇒ c = ${b}²/${a} = ${c}.`, ["Proportion"]); },
    ],
    INTERMEDIATE: [
      () => { const [a, b] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 5], [5, 7]]); const [c, d] = pick([[4, 5], [5, 6], [2, 3], [6, 7], [3, 5], [7, 8], [4, 7]]); const ans = ratioStr(a * c, b * c, b * d);
        const wrong = [ratioStr(a, b, d), ratioStr(a * c, b * d, b * c), ratioStr(a * d, b * c, b * d), ratioStr(a, c, d)];
        return choice("ratio.combine", ans, wrong, `If A : B = ${a} : ${b} and B : C = ${c} : ${d}, find A : B : C.`, `Make B equal: A : B = ${a * c} : ${b * c}, B : C = ${b * c} : ${b * d}. So A : B : C = ${ans}.`, ["Combining ratios"], undefined, () => ratioStr(int(2, 30), int(2, 30), int(2, 30))); },
      () => { const [a, b] = pick([[3, 5], [2, 3], [4, 7], [5, 8], [3, 4]]); const x = int(2, 9), k = pick([3, 4, 5, 6, 8, 10]); const p = a * x + k, q = b * x + k, g = gcd(p, q);
        return choice("ratio.add_same", `${a * x} and ${b * x}`, [`${a * (x + 1)} and ${b * (x + 1)}`, `${a * (x + 2)} and ${b * (x + 2)}`, `${a * Math.max(1, x - 1)} and ${b * Math.max(1, x - 1)}`], `Two numbers are in the ratio ${a} : ${b}. If ${k} is added to each, the ratio becomes ${p / g} : ${q / g}. Find the numbers.`, `Let the numbers be ${a}x and ${b}x. (${a}x + ${k})/(${b}x + ${k}) = ${p / g}/${q / g} gives x = ${x}, so ${a * x} and ${b * x}.`, ["Changing ratios"]); },
      () => { const a = pick([4, 9, 16, 25, 36]), c = pick([4, 9, 16, 25, 49, 64, 81]), b = Math.sqrt(a * c);
        return mcq("ratio.mean", b, [(a + c) / 2, b + 2, b * 2], fmt, `Find the mean proportional between ${a} and ${c}.`, `b = √(${a} × ${c}) = √${a * c} = ${b}.`, ["Proportion"]); },
    ],
    HARD: [
      () => { const [r1, r2, r3] = pick([[5, 6, 8], [2, 3, 4], [3, 4, 6], [4, 5, 8], [1, 2, 4], [6, 4, 8]]); const per = r1 * 1 + r2 * 0.5 + r3 * 0.25, x = int(5, 40), total = per * x;
        return mcq("ratio.coins", r2 * x, [r1 * x, r3 * x, r2 * x + r2], fmt, `A bag contains ₹1, 50 paise and 25 paise coins in the ratio ${r1} : ${r2} : ${r3}. The total value is ₹${fmt(total)}. How many 50 paise coins are there?`, `Value of one set = ${r1} × 1 + ${r2} × 0.5 + ${r3} × 0.25 = ₹${fmt(per)}. Sets = ${fmt(total)}/${fmt(per)} = ${x}. 50 paise coins = ${r2} × ${x} = ${r2 * x}.`, ["Coins"]); },
      () => { const [a, b] = pick([[2, 3], [3, 4], [4, 5], [5, 7], [3, 5]]); const x = 1000 * int(4, 20), inc = 1000 * int(1, 6); const p = a * x + inc, q = b * x + inc, g = gcd(p, q);
        return mcq("ratio.salary", a * x, [b * x, a * x + inc, a * (x + 1000)], (v) => `₹${fmt(v)}`, `Two salaries are in the ratio ${a} : ${b}. If each is increased by ₹${fmt(inc)}, the ratio becomes ${p / g} : ${q / g}. Find the smaller salary.`, `Let salaries be ${a}x and ${b}x: (${a}x + ${fmt(inc)})/(${b}x + ${fmt(inc)}) = ${p / g}/${q / g} ⇒ x = ${fmt(x)}. Smaller = ₹${fmt(a * x)}.`, ["Changing ratios"]); },
    ],
  },
};

export const partnership: Topic = {
  slug: "partnership",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const a = 10000 * int(1, 9), b = 10000 * int(1, 9), P = (a + b) / 1000 * int(1, 5) * 100;
        return mcq("part.same_time", (P * b) / (a + b), [(P * a) / (a + b), P / 2, (P * b) / a], rupees, `A and B invest ₹${fmt(a)} and ₹${fmt(b)} in a business for one year. The profit is ₹${fmt(P)}. Find B's share.`, `Ratio ${ratioStr(a, b)}. B = ${fmt(b)}/${fmt(a + b)} × ${fmt(P)} = ₹${fmt((P * b) / (a + b))}.`, ["Profit sharing"]); },
      () => { const ra = int(1, 7), rb = int(1, 7), unitShare = 1000 * int(1, 9);
        return mcq("part.total_from_share", unitShare * (ra + rb), [unitShare * ra, unitShare * (ra + rb + 1), unitShare * rb], rupees, `A and B share profit in the ratio ${ra} : ${rb}. A's share is ₹${fmt(unitShare * ra)}. Find the total profit.`, `1 part = ${fmt(unitShare * ra)}/${ra} = ${fmt(unitShare)}. Total = ${ra + rb} parts = ₹${fmt(unitShare * (ra + rb))}.`, ["Profit sharing"]); },
    ],
    INTERMEDIATE: [
      () => { const a = 5000 * int(2, 12), b = 5000 * int(2, 12), m = pick([2, 3, 4, 6]), wa = a * 12, wb = b * (12 - m), P = (wa + wb) / gcd(wa, wb) * 500 * int(1, 4);
        return mcq("part.late_join", (P * wa) / (wa + wb), [(P * a) / (a + b), (P * wb) / (wa + wb), P / 2], rupees, `A starts a business with ₹${fmt(a)}. After ${m} months B joins with ₹${fmt(b)}. At the end of the year the profit is ₹${fmt(P)}. Find A's share.`, `A : B = ${fmt(a)} × 12 : ${fmt(b)} × ${12 - m} = ${ratioStr(wa, wb)}. A's share = ₹${fmt((P * wa) / (wa + wb))}.`, ["Capital × time"]); },
      () => { const a = 10000 * int(1, 9), ta = int(3, 12), b = 10000 * int(1, 9), tb = int(3, 12);
        return choice("part.ratio_time", ratioStr(a * ta, b * tb), [ratioStr(a, b), ratioStr(ta, tb), ratioStr(b * ta, a * tb)], `A invests ₹${fmt(a)} for ${ta} months and B invests ₹${fmt(b)} for ${tb} months. In what ratio should the profit be shared?`, `${fmt(a)} × ${ta} : ${fmt(b)} × ${tb} = ${ratioStr(a * ta, b * tb)}.`, ["Capital × time"], undefined, () => ratioStr(int(1, 20), int(1, 20))); },
    ],
    HARD: [
      () => { const a1 = 10000 * int(1, 5), m = pick([3, 4, 6]), add = 10000 * int(1, 3), b1 = 10000 * int(2, 6), w = pick([4, 6, 8]), sub = 10000 * int(1, b1 / 10000 - 1);
        const A = a1 * m + (a1 + add) * (12 - m), B = b1 * w + (b1 - sub) * (12 - w);
        return choice("part.changing", ratioStr(A, B), [ratioStr(a1, b1), ratioStr(a1 + add, b1 - sub), ratioStr(a1 * 12 + add * m, b1 * 12)], `A invests ₹${fmt(a1)} and after ${m} months adds ₹${fmt(add)} more. B invests ₹${fmt(b1)} but withdraws ₹${fmt(sub)} after ${w} months. Find the ratio of their profits at the end of the year.`, `A = ${fmt(a1)} × ${m} + ${fmt(a1 + add)} × ${12 - m}; B = ${fmt(b1)} × ${w} + ${fmt(b1 - sub)} × ${12 - w}. Ratio ${ratioStr(A, B)}.`, ["Changing capital"]); },
      () => { const a = 10000 * int(2, 8), b = 10000 * int(2, 8), c = pick([10, 20]), unitP = (a + b) / gcd(a, b) * 100 / (100 - c) * 100;
        const Pp = Math.round(unitP) % 1 === 0 && Number.isInteger(unitP) ? unitP * 10 * int(1, 6) : 0; if (!Pp) return partnership.gens.HARD[0]();
        const rest = Pp * (1 - c / 100), ans = Pp * (c / 100) + (rest * a) / (a + b);
        return mcq("part.working", ans, [(Pp * a) / (a + b), (rest * a) / (a + b), ans + 1000], rupees, `A and B invest ₹${fmt(a)} and ₹${fmt(b)}. A is the working partner and gets ${c}% of the profit for managing; the rest is shared in the ratio of capitals. If the total profit is ₹${fmt(Pp)}, find A's total earnings.`, `Commission = ${c}% of ${fmt(Pp)} = ${fmt((Pp * c) / 100)}. Remaining ${fmt(rest)} shared ${ratioStr(a, b)}: A gets ${fmt((rest * a) / (a + b))}. Total = ₹${fmt(ans)}.`, ["Working partner"]); },
    ],
  },
};
