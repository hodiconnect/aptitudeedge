import { type Topic, mcq, pick, int, fmt, unit, rupees, pct } from "./core";

export const simpleInterest: Topic = {
  slug: "simple-interest",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const P = 1000 * int(2, 50), r = pick([4, 5, 6, 7.5, 8, 10, 12]), t = int(2, 6), si = (P * r * t) / 100;
        return mcq("si.basic", si, [P + si, (P * r) / 100, si * 2], rupees, `Find the simple interest on ₹${fmt(P)} at ${r}% per annum for ${t} years.`, `SI = PRT/100 = ${fmt(P)} × ${r} × ${t}/100 = ₹${fmt(si)}.`, ["Basic SI"]); },
      () => { const P = 500 * int(4, 40), r = pick([5, 6, 8, 10]), t = int(2, 5), A = P + (P * r * t) / 100;
        return mcq("si.amount", A, [(P * r * t) / 100, A + P / 10, P * (1 + r / 100) ** t], rupees, `What amount will ₹${fmt(P)} become in ${t} years at ${r}% simple interest per annum?`, `SI = ${fmt((P * r * t) / 100)}. Amount = ${fmt(P)} + ${fmt((P * r * t) / 100)} = ₹${fmt(A)}.`, ["Amount"]); },
      () => { const P = 1000 * int(2, 20), r = pick([4, 5, 6, 8, 10, 12]), t = int(2, 5), si = (P * r * t) / 100;
        return mcq("si.rate", r, [r + 2, r * t, r / 2], pct, `At what rate of simple interest will ₹${fmt(P)} earn ₹${fmt(si)} in ${t} years?`, `R = 100 × SI/(P × T) = 100 × ${fmt(si)}/(${fmt(P)} × ${t}) = ${r}%.`, ["Rate"]); },
    ],
    INTERMEDIATE: [
      () => { const P = 1000 * int(3, 12), yearly = 100 * int(3, 9), t1 = int(2, 3), t2 = t1 + 2, a1 = P + yearly * t1, a2 = P + yearly * t2;
        return mcq("si.two_amounts", P, [a1 - yearly, a2 - a1, P + yearly], rupees, `A sum amounts to ₹${fmt(a1)} in ${t1} years and ₹${fmt(a2)} in ${t2} years at simple interest. Find the sum.`, `Interest for 2 years = ${fmt(a2 - a1)}, so ${fmt(yearly)} per year. Principal = ${fmt(a1)} − ${t1} × ${fmt(yearly)} = ₹${fmt(P)}.`, ["Principal"]); },
      () => { const P = 1000 * int(4, 20), r = pick([5, 8, 10, 12.5]), t = int(2, 8), si = (P * r * t) / 100;
        return mcq("si.time", t, [t + 1, t - 1, t * 2], unit("years"), `In how many years will ₹${fmt(P)} earn ₹${fmt(si)} at ${r}% simple interest per annum?`, `T = 100 × SI/(P × R) = 100 × ${fmt(si)}/(${fmt(P)} × ${r}) = ${t} years.`, ["Time"]); },
      () => { const P = 1200 * int(2, 10), r = pick([5, 10, 12, 15]), m = pick([3, 6, 8, 9]), si = (P * r * m) / 1200;
        return mcq("si.months", si, [(P * r * m) / 100, si * 2, si + 50], rupees, `Find the simple interest on ₹${fmt(P)} at ${r}% per annum for ${m} months.`, `T = ${m}/12 year. SI = ${fmt(P)} × ${r} × ${m}/12 ÷ 100 = ₹${fmt(si)}.`, ["Basic SI"], "Convert months to years first."); },
    ],
    HARD: [
      () => { const T = pick([5, 8, 10, 12.5, 20]), k = pick([3, 4, 5]), c = (k - 1) * T;
        return mcq("si.multiple", c, [k * T, T * 2 === c ? T * 3 + 1 : T * 2, c + T], unit("years"), `A sum doubles itself in ${T} years at simple interest. In how many years will it become ${k} times itself?`, `Doubling means interest of 1 × P takes ${T} years. ${k} times needs ${k - 1} × P interest, so ${k - 1} × ${T} = ${fmt(c)} years.`, ["Multiples of principal"]); },
      () => { const total = 1000 * int(10, 30), r1 = pick([5, 6, 8]), r2 = pick([10, 12]), x = 1000 * int(2, total / 1000 - 2), I = (x * r1) / 100 + ((total - x) * r2) / 100;
        return mcq("si.split", x, [total - x, x + 1000, total / 2], rupees, `₹${fmt(total)} is lent in two parts, one at ${r1}% and the other at ${r2}% simple interest. The total yearly interest is ₹${fmt(I)}. Find the part lent at ${r1}%.`, `Let x be at ${r1}%. ${r1}x/100 + ${r2}(${fmt(total)} − x)/100 = ${fmt(I)} ⇒ x = ₹${fmt(x)}.`, ["Split sums"]); },
      () => { const P = 1000 * int(5, 20), r1 = pick([6, 8]), t1 = int(2, 3), r2 = pick([10, 12]), t2 = int(2, 4), si = (P * (r1 * t1 + r2 * t2)) / 100;
        return mcq("si.changing_rate", si, [(P * (r1 + r2) * (t1 + t2)) / 200, (P * r2 * (t1 + t2)) / 100, si + 500], rupees, `₹${fmt(P)} is borrowed at ${r1}% simple interest for the first ${t1} years and ${r2}% for the next ${t2} years. Find the total interest.`, `SI = ${fmt(P)} × (${r1} × ${t1} + ${r2} × ${t2})/100 = ₹${fmt(si)}.`, ["Changing rates"]); },
    ],
  },
};
