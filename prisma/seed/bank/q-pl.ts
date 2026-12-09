import { type Topic, mcq, pick, int, fmt, rupees, pct } from "./core";

export const plResult = (v: number) => (v >= 0 ? `${fmt(v)}% profit` : `${fmt(-v)}% loss`);

export const profitLoss: Topic = {
  slug: "profit-and-loss",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const cp = 50 * int(4, 60), p = pick([5, 10, 12, 15, 20, 25]), sp = (cp * (100 + p)) / 100;
        return mcq("pl.profit_pct", p, [((sp - cp) / sp) * 100, p + 5, p - 2], pct, `An article is bought for ₹${fmt(cp)} and sold for ₹${fmt(sp)}. Find the profit percentage.`, `Profit = ${fmt(sp - cp)}. ${fmt(sp - cp)}/${fmt(cp)} × 100 = ${p}%.`, ["Profit %"]); },
      () => { const cp = 100 * int(2, 50), p = pick([8, 10, 12, 15, 20]), sp = (cp * (100 + p)) / 100;
        return mcq("pl.sp_from_profit", sp, [cp + p, (cp * (100 - p)) / 100, sp + 100], rupees, `The cost price of a watch is ₹${fmt(cp)}. It is sold at ${p}% profit. Find the selling price.`, `SP = ${fmt(cp)} × ${100 + p}/100 = ₹${fmt(sp)}.`, ["Profit %"]); },
      () => { const mp = 100 * int(5, 40), d = pick([5, 10, 15, 20, 25]), sp = (mp * (100 - d)) / 100;
        return mcq("pl.sp_after_discount", sp, [mp - d, (mp * d) / 100, sp - 100], rupees, `A shirt marked at ₹${fmt(mp)} is sold at a ${d}% discount. Find the selling price.`, `SP = ${fmt(mp)} × ${(100 - d) / 100} = ₹${fmt(sp)}.`, ["Discount"]); },
      () => { const cp = 100 * int(3, 40), l = pick([5, 10, 15, 20]), sp = (cp * (100 - l)) / 100;
        return mcq("pl.loss_pct", l, [((cp - sp) / sp) * 100, l + 5, l * 2], pct, `A bicycle bought for ₹${fmt(cp)} is sold for ₹${fmt(sp)}. Find the loss percentage.`, `Loss = ${fmt(cp - sp)}. ${fmt(cp - sp)}/${fmt(cp)} × 100 = ${l}%.`, ["Loss %"]); },
    ],
    INTERMEDIATE: [
      () => { const m = pick([20, 25, 30, 40, 50]), d = pick([10, 15, 20, 25]), c = ((1 + m / 100) * (1 - d / 100) - 1) * 100;
        return mcq("pl.markup_discount", c, [m - d, c + 5, c - 5], plResult, `A trader marks goods ${m}% above cost and gives a ${d}% discount. Find his profit or loss percentage.`, `SP/CP = ${1 + m / 100} × ${1 - d / 100} = ${fmt((1 + m / 100) * (1 - d / 100))}, i.e. ${plResult(c)}.`, ["Mark-up and discount"], undefined, true); },
      () => { const cp = 100 * int(5, 30), l = pick([5, 10, 15]), g = pick([5, 10, 15, 20]), sp1 = (cp * (100 - l)) / 100, sp2 = (cp * (100 + g)) / 100;
        return mcq("pl.loss_to_gain", sp2, [sp1 * (1 + g / 100), cp, sp2 + 50], rupees, `By selling an article for ₹${fmt(sp1)} a man loses ${l}%. At what price should he sell it to gain ${g}%?`, `CP = ${fmt(sp1)} × 100/${100 - l} = ${fmt(cp)}. Required SP = ${fmt(cp)} × ${(100 + g) / 100} = ₹${fmt(sp2)}.`, ["Profit %"]); },
      () => { const a = pick([10, 15, 20, 25, 30]), b = pick([5, 10, 15, 20]), c = a + b - (a * b) / 100;
        return mcq("pl.two_discounts", c, [a + b, c - 2, c + 3], pct, `Find the single discount equivalent to successive discounts of ${a}% and ${b}%.`, `a + b − ab/100 = ${a} + ${b} − ${fmt((a * b) / 100)} = ${fmt(c)}%.`, ["Discount"]); },
      () => { const p = pick([10, 20, 25, 50]), c = (p / (100 - p)) * 100;
        return mcq("pl.profit_on_sp", c, [p, (p / (100 + p)) * 100, c + 5], pct, `A shopkeeper's profit is ${p}% of the selling price. What is his profit as a percentage of the cost price?`, `Let SP = 100, profit = ${p}, CP = ${100 - p}. Profit % on CP = ${p}/${100 - p} × 100 = ${fmt(c)}%.`, ["Profit %"]); },
    ],
    HARD: [
      () => { const fw = pick([800, 850, 900, 950, 960]), c = ((1000 - fw) / fw) * 100;
        return mcq("pl.false_weight", c, [(1000 - fw) / 10, c + 2, c - 2], pct, `A dealer claims to sell at cost price but uses a ${fw} g weight for 1 kg. Find his gain percentage.`, `Gain % = (1000 − ${fw})/${fw} × 100 = ${fmt(c)}%.`, ["Dishonest dealer"]); },
      () => { const x = pick([5, 10, 12, 15, 20, 25]), sp = 100 * int(10, 99), c = (x * x) / 100;
        return mcq("pl.same_sp", c, [x / 10, c * 2, c + 1], (v) => `${fmt(v)}% loss`, `Two phones are each sold for ₹${fmt(sp)}. One is sold at ${x}% profit and the other at ${x}% loss. Find the overall loss percentage.`, `Same SP with equal % gain and loss always gives a loss of x²/100 = ${fmt(c)}%.`, ["Two articles"]); },
      () => { const mp = 1000 * int(2, 10), a = pick([10, 20]), b = pick([10, 5]), p = pick([20, 25, 50]), sp = mp * (1 - a / 100) * (1 - b / 100), cp = sp / (1 + p / 100);
        return mcq("pl.cp_after_discounts", cp, [sp * (1 - p / 100), sp, cp + 200], rupees, `On a marked price of ₹${fmt(mp)}, successive discounts of ${a}% and ${b}% are given and the trader still gains ${p}%. Find the cost price.`, `SP = ${fmt(mp)} × ${1 - a / 100} × ${1 - b / 100} = ${fmt(sp)}. CP = ${fmt(sp)} ÷ ${1 + p / 100} = ₹${fmt(cp)}.`, ["Mark-up and discount"]); },
      () => { const [buyN, buyP, sellN, sellP] = pick([[10, 100, 8, 100], [12, 120, 10, 150], [15, 150, 12, 150], [20, 100, 10, 60], [10, 120, 8, 120], [12, 150, 10, 150], [20, 150, 12, 120], [15, 120, 10, 100]]);
        const cp1 = buyP / buyN, sp1 = sellP / sellN, c = ((sp1 - cp1) / cp1) * 100;
        return mcq("pl.buy_n_sell_m", c, [((sp1 - cp1) / sp1) * 100, c + 5, c / 2], (v) => `${fmt(v)}% profit`, `A vendor buys ${buyN} pens for ₹${buyP} and sells ${sellN} pens for ₹${sellP}. Find his profit percentage.`, `CP per pen = ${fmt(cp1)}, SP per pen = ${fmt(sp1)}. Profit % = ${fmt(sp1 - cp1)}/${fmt(cp1)} × 100 = ${fmt(c)}%.`, ["Profit %"]); },
    ],
  },
};
