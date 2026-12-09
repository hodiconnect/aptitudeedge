import { type Topic, type GenQ, mcq, choice, pick, int, fmt, unit, rupees, frac, lcm, shuffle } from "./core";
import { numberSystems, hcfLcm, pnc, probability } from "./q-num-hcf-pnc-prob";
import { simplification } from "./q-simp-men-geo-di";
import { seating, puzzles, dataSufficiency } from "./q-lr3";
import { blood, syllogisms, venn } from "./q-lr2";
import { tables, barGraphs, pieCharts, lineGraphs, caselets, dataComparison, logicalData, multiSource } from "./q-analytical";

const plain = fmt;
const days = unit("days");
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const C = (n: number, r: number) => (r < 0 || r > n ? 0 : fact(n) / (fact(r) * fact(n - r)));
const fracFill = (den: number) => () => frac(int(1, den - 1), den);

// ---------- Advanced probability ----------
const CARD2: { name: string; good: number }[] = [{ name: "both are kings", good: C(4, 2) }, { name: "both are aces", good: C(4, 2) }, { name: "both are red", good: C(26, 2) }, { name: "both are hearts", good: C(13, 2) }, { name: "both are face cards", good: C(12, 2) }, { name: "one is a king and the other is a queen", good: 16 }];
export const advProbability: Topic = {
  slug: "advanced-probability", category: "Advanced Placement Aptitude",
  gens: {
    EASY: [
      () => { const n = int(3, 5), k = int(1, n - 1); return choice("apr.exact_heads", frac(C(n, k), 2 ** n), [frac(k, n), frac(C(n, k) + 1, 2 ** n), frac(1, 2 ** n)], `${n} fair coins are tossed together. What is the probability of getting exactly ${k} head${k > 1 ? "s" : ""}?`, `${n}C${k} / 2^${n} = ${C(n, k)}/${2 ** n} = ${frac(C(n, k), 2 ** n)}.`, ["Coins"], undefined, fracFill(2 ** n)); },
      () => { const even = pick([true, false]); const good = even ? 27 : 9; return choice("apr.product", frac(good, 36), [frac(36 - good, 36), frac(1, 2), frac(good, 72)].filter((x) => x !== frac(good, 36)), `Two fair dice are thrown. What is the probability that the product of the numbers shown is ${even ? "even" : "odd"}?`, `${even ? "Even unless both are odd: 36 − 9 = 27" : "Odd only when both are odd: 3 × 3 = 9"} outcomes. P = ${frac(good, 36)}.`, ["Two dice"], undefined, fracFill(36)); },
      () => { const n = int(3, 6), k = int(1, n - 1); let good = 0; for (let j = k; j <= n; j++) good += C(n, j); return choice("apr.atleast_heads", frac(good, 2 ** n), [frac(C(n, k), 2 ** n), frac(good - 1, 2 ** n), frac(k, n)], `${n} fair coins are tossed together. What is the probability of getting at least ${k} head${k > 1 ? "s" : ""}?`, `Add nCj for j = ${k} to ${n}: ${good} favourable out of 2^${n} = ${2 ** n}. P = ${frac(good, 2 ** n)}.`, ["Coins"], undefined, fracFill(2 ** n)); },
      () => { const r1 = int(2, 7), b1 = int(2, 7), r2 = int(2, 7), b2 = int(2, 7), T1 = r1 + b1, T2 = r2 + b2, good = r1 * r2 + b1 * b2; return choice("apr.two_bags", frac(good, T1 * T2), [frac(r1 * r2, T1 * T2), frac(good, (T1 + T2) * (T1 + T2)), frac(1, 2)].filter((x) => x !== frac(good, T1 * T2)), `Bag X has ${r1} red and ${b1} blue balls; bag Y has ${r2} red and ${b2} blue balls. One ball is drawn from each bag. What is the probability that both balls are of the same colour?`, `P(both red) + P(both blue) = (${r1 * r2} + ${b1 * b2}) / ${T1 * T2} = ${frac(good, T1 * T2)}.`, ["Two bags"], undefined, fracFill(T1 * T2)); },
    ],
    INTERMEDIATE: [
      () => { const n = int(2, 4), good = 6 ** n - 5 ** n; return choice("apr.atleast_six", frac(good, 6 ** n), [frac(n, 6), frac(5 ** n, 6 ** n), frac(good - 1, 6 ** n)], `A fair die is thrown ${n} times. What is the probability of getting at least one six?`, `1 − (5/6)^${n} = ${frac(good, 6 ** n)}.`, ["At least one"], "P(at least one) = 1 − P(none).", fracFill(6 ** n)); },
      () => { const r = int(3, 8), b = int(3, 8), T = r + b; return choice("apr.seq", frac(r * b, T * (T - 1)), [frac(r * b, T * T), frac(r, T), frac(2 * r * b, T * (T - 1))], `A bag has ${r} red and ${b} blue balls. Two balls are drawn one after the other without replacement. What is the probability that the first is red and the second is blue?`, `${r}/${T} × ${b}/${T - 1} = ${frac(r * b, T * (T - 1))}.`, ["Without replacement"], undefined, fracFill(T * (T - 1))); },
    ],
    HARD: [
      () => { const c = pick(CARD2), tot = C(52, 2); return choice("apr.cards2", frac(c.good, tot), [frac(c.good, 52 * 52), frac(c.good * 2, tot), frac(4, 52)], `Two cards are drawn together at random from a well-shuffled pack of 52 cards. What is the probability that ${c.name}?`, `Favourable = ${c.good}; total = 52C2 = ${tot}. P = ${frac(c.good, tot)}.`, ["Cards"], undefined, fracFill(tot)); },
      () => { const s = int(4, 10); const pairs: number[][] = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) pairs.push([a, b]); const k = pick(pairs.flat()); const good = pairs.filter(([a, b]) => a === k || b === k).length;
        return choice("apr.cond", frac(good, pairs.length), [frac(good, 36), frac(1, 6), frac(good, pairs.length + 1)], `Two fair dice are thrown and the sum of the numbers is ${s}. Given this, what is the probability that at least one die shows ${k}?`, `Outcomes with sum ${s}: ${pairs.length}; of these, ${good} contain a ${k}. P = ${frac(good, pairs.length)}.`, ["Conditional probability"], undefined, fracFill(12)); },
      () => { const r = int(2, 6), b = int(3, 7), T = r + b, good = C(T, 3) - C(b, 3); return choice("apr.atleast_red", frac(good, C(T, 3)), [frac(C(b, 3), C(T, 3)), frac(r, T), frac(C(r, 1) * C(b, 2), C(T, 3))].filter((x) => x !== frac(good, C(T, 3))), `A box contains ${r} red and ${b} blue balls. Three balls are drawn together at random. What is the probability that at least one of them is red?`, `1 − P(all blue) = 1 − ${C(b, 3)}/${C(T, 3)} = ${frac(good, C(T, 3))}.`, ["At least one"], "P(at least one) = 1 − P(none).", fracFill(C(T, 3))); },
    ],
  },
};

// ---------- Advanced permutations and combinations ----------
// Every word has all-different letters (checked below) so n! counts are exact.
const DISTINCT = ["ORANGE", "FRIEND", "MOTHER", "LEADING", "PLANET", "DESIGN", "GARDEN", "WINTER", "MASTER", "FACTOR", "CAMEL", "TIGER", "HOUSE", "PILOT"];
for (const w of DISTINCT) if (new Set(w).size !== w.length) throw new Error(`repeated letter in ${w}`);
const retry = (g: () => GenQ | null): GenQ => { for (;;) { const q = g(); if (q) return q; } };
const vowelsOf = (w: string) => [...w].filter((c) => "AEIOU".includes(c)).length;
export const advPnc: Topic = {
  slug: "advanced-permutations-and-combinations", category: "Advanced Placement Aptitude",
  gens: {
    EASY: [
      () => { const n = int(5, 30); return mcq("apc.handshakes", C(n, 2), [n * (n - 1), n * 2, C(n, 2) + n], plain, `At a meeting, each of ${n} people shakes hands with every other person exactly once. How many handshakes take place?`, `${n}C2 = ${C(n, 2)}.`, ["Combinations"]); },
      () => { const n = int(5, 9); return mcq("apc.circle_not", fact(n - 1) - 2 * fact(n - 2), [fact(n - 1), 2 * fact(n - 2), fact(n) - 2 * fact(n - 1)], plain, `In how many ways can ${n} people sit around a round table if two particular people must not sit next to each other?`, `(${n} − 1)! − 2 × (${n} − 2)! = ${fact(n - 1)} − ${2 * fact(n - 2)} = ${fact(n - 1) - 2 * fact(n - 2)}.`, ["Circular arrangements"]); },
    ],
    INTERMEDIATE: [
      () => { const w = pick(DISTINCT), v = vowelsOf(w), n = w.length, ans = fact(n - v + 1) * fact(v); return mcq("apc.vowels_together", ans, [fact(n), fact(n - v) * fact(v), ans / 2], plain, `In how many ways can the letters of the word ${w} be arranged so that all the vowels come together?`, `Treat the ${v} vowels as one block: ${n - v + 1}! × ${v}! = ${ans}.`, ["Restrictions"]); },
      () => { const n = int(8, 20), k = int(3, Math.min(6, n - 2)); return mcq("apc.lines", C(n, 2) - C(k, 2) + 1, [C(n, 2), C(n, 2) - C(k, 2), C(n, 2) - k], plain, `There are ${n} points in a plane, of which exactly ${k} lie on one straight line; no other three are in a line. How many different straight lines can be drawn through pairs of these points?`, `${n}C2 − ${k}C2 + 1 = ${C(n, 2)} − ${C(k, 2)} + 1 = ${C(n, 2) - C(k, 2) + 1}.`, ["Geometry counting"]); },
    ],
    HARD: [
      () => { const w = pick(DISTINCT), v = vowelsOf(w), n = w.length, ans = fact(n) - fact(n - v + 1) * fact(v); return mcq("apc.vowels_not_together", ans, [fact(n - v + 1) * fact(v), fact(n), ans - fact(v)], plain, `In how many ways can the letters of the word ${w} be arranged so that the vowels do NOT all come together?`, `Total ${n}! = ${fact(n)} minus arrangements with vowels together (${fact(n - v + 1) * fact(v)}) = ${ans}.`, ["Restrictions"]); },
      () => retry(() => { const ds = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, int(5, 6)).sort((a, b) => a - b); if (!ds.includes(0) && !ds.includes(5)) return null; let c = 0; for (let x = 100; x < 1000; x++) { const s = String(x); if (new Set(s).size === 3 && [...s].every((d) => ds.includes(Number(d))) && x % 5 === 0) c++; }
        return mcq("apc.div5", c, [c + ds.length, Math.round(c / 2) || c + 3, c * 2], plain, `How many 3-digit numbers divisible by 5 can be formed from the digits ${ds.join(", ")} if no digit is repeated?`, `The last digit must be 0 or 5; count the choices for the other two places in each case: ${c}.`, ["Forming numbers"]); }),
      () => { const m = int(4, 7), w = int(3, 6), r = int(3, Math.min(5, m + w - 1)), k = int(1, Math.min(2, r - 1)); let ans = 0; for (let j = 0; j <= k; j++) ans += C(w, j) * C(m, r - j);
        return mcq("apc.atmost", ans, [C(m + w, r), C(w, k) * C(m, r - k), ans + 1], plain, `A committee of ${r} is to be chosen from ${m} men and ${w} women. In how many ways can it be done if at most ${k} wom${k === 1 ? "an is" : "en are"} included?`, `Add the cases with 0${k >= 1 ? ", 1" : ""}${k >= 2 ? ", 2" : ""} women: ${ans}.`, ["Committees"]); },
    ],
  },
};

// ---------- Advanced time and work ----------
const SUMP = [[10, 15], [12, 24], [20, 30], [6, 12], [12, 36], [15, 30], [8, 24], [20, 60], [18, 36], [10, 40], [4, 12], [6, 30], [12, 60], [30, 60], [24, 40]];
export const advTimeWork: Topic = {
  slug: "advanced-time-and-work", category: "Advanced Placement Aptitude",
  gens: {
    EASY: [
      () => { const k = pick([2, 3, 4]), T = pick([4, 6, 8, 9, 10, 12]), b = T * (k + 1); return mcq("atw.efficiency", b, [T * k, b / k, b + T], days, `A is ${k === 2 ? "twice" : k === 3 ? "three times" : "four times"} as efficient as B. Working together they finish a job in ${T} days. How long would B alone take?`, `A = ${k}B, so together = ${k + 1}B. B alone = ${T} × ${k + 1} = ${b} days.`, ["Efficiency"]); },
      () => { const [a, b] = pick(SUMP), W = 100 * int(10, 90); const share = (W * b) / (a + b); return mcq("atw.wages", share, [W / 2, (W * a) / (a + b), share + 100], rupees, `A can do a job in ${a} days and B in ${b} days. Working together they finish it and are paid ${rupees(W)}. What is A's fair share?`, `Shares are in the ratio of work done = 1/${a} : 1/${b} = ${b} : ${a}. A gets ${rupees(W)} × ${b}/${a + b} = ${rupees(share)}.`, ["Wages"]); },
    ],
    INTERMEDIATE: [
      () => retry(() => { const [a, b] = pick(SUMP), J = lcm(a, b), ra = J / a, rb = J / b; let w = 0, d = 0; while (w < J) { w += d % 2 === 0 ? ra : rb; d++; } const last = d % 2 === 1 ? ra : rb; const over = w - J; const daysExact = d - over / last; if (!Number.isInteger(daysExact * 4)) return null;
        return mcq("atw.alternate", daysExact, [(a * b) / (a + b), (a + b) / 2, d + 1], days, `A can do a job in ${a} days and B in ${b} days. They work on alternate days, A starting first. In how many days will the job be finished?`, `Job = ${J} units; A does ${ra}, B does ${rb} per day. Adding day by day gives ${fmt(daysExact)} days.`, ["Alternate days"]); }),
      () => retry(() => { const m1 = int(2, 6), w1 = m1 * pick([2, 3]), D = pick([12, 15, 18, 20, 24, 30]), m2 = int(1, 4), w2 = int(1, 6); const rate = m2 / (m1 * D) + w2 / (w1 * D); const T = 1 / rate; if (!Number.isInteger(T * 4)) return null;
        return mcq("atw.men_women", T, [D, (m1 * D) / m2, T + 2], days, `${m1} men or ${w1} women can do a piece of work in ${D} days. In how many days will ${m2} m${m2 === 1 ? "an" : "en"} and ${w2} wom${w2 === 1 ? "an" : "en"} do it?`, `1 man = ${w1 / m1} women. ${m2} men + ${w2} women = ${fmt(m2 * (w1 / m1) + w2)} women. Days = ${w1} × ${D} / ${fmt(m2 * (w1 / m1) + w2)} = ${fmt(T)}.`, ["Men and women"]); }),
    ],
    HARD: [
      () => retry(() => { const [a, b] = pick(SUMP), J = lcm(a, b), ra = J / a, rb = J / b, k = int(2, 5); const total = (J + k * ra) / (ra + rb); if (!Number.isInteger(total * 4) || total <= k) return null;
        return mcq("atw.leave_before", total, [(a * b) / (a + b), total + k, total - 1], days, `A and B can finish a job in ${a} and ${b} days respectively. They start together, but A leaves ${k} days before the job is finished. In how many days is the job finished?`, `Let total = t: B works t days, A works t − ${k}. ${ra}(t − ${k}) + ${rb}t = ${J} ⇒ t = ${fmt(total)}.`, ["Leaving early"]); }),
      () => retry(() => { const [a, b] = pick(SUMP), c = pick([20, 24, 30, 40, 60, 120]); const r = 1 / a + 1 / b - 1 / c; if (r <= 0) return null; const T = 1 / r; if (!Number.isInteger(T * 4)) return null;
        return mcq("atw.with_leak", T, [(a * b) / (a + b), 1 / (1 / a + 1 / b + 1 / c), T + 3], unit("hours"), `Pipes A and B can fill a tank in ${a} and ${b} hours. A leak can empty the full tank in ${c} hours. With all three working, how long will it take to fill the empty tank?`, `Net rate = 1/${a} + 1/${b} − 1/${c}; time = ${fmt(T)} hours.`, ["Pipes and leaks"]); }),
    ],
  },
};

// ---------- Topics assembled from harder generators of earlier chapters ----------
const mix = (slug: string, E: (() => ReturnType<Topic["gens"]["EASY"][0]>)[], I: typeof E, H: typeof E): Topic => ({ slug, category: "Advanced Placement Aptitude", gens: { EASY: E, INTERMEDIATE: I, HARD: H } });
export const advMath = mix("advanced-mathematical-reasoning", [...numberSystems.gens.INTERMEDIATE, ...hcfLcm.gens.INTERMEDIATE], [...numberSystems.gens.HARD, ...hcfLcm.gens.HARD], [...numberSystems.gens.HARD, ...hcfLcm.gens.HARD, ...simplification.gens.HARD]);
export const advPuzzles = mix("advanced-logical-puzzles", [...seating.gens.INTERMEDIATE, ...puzzles.gens.INTERMEDIATE], [...seating.gens.HARD, ...blood.gens.HARD], [...seating.gens.HARD, ...puzzles.gens.HARD, ...blood.gens.HARD]);
export const complexDI = mix("complex-data-interpretation", [...tables.gens.INTERMEDIATE, ...barGraphs.gens.INTERMEDIATE, ...pieCharts.gens.INTERMEDIATE], [...lineGraphs.gens.HARD, ...caselets.gens.HARD, ...dataComparison.gens.HARD], [...multiSource.gens.HARD, ...logicalData.gens.HARD, ...tables.gens.HARD, ...pieCharts.gens.HARD]);
export const advAnalytical = mix("advanced-analytical-problems", [...dataSufficiency.gens.EASY, ...venn.gens.INTERMEDIATE], [...syllogisms.gens.HARD, ...dataSufficiency.gens.HARD, ...venn.gens.HARD], [...syllogisms.gens.HARD, ...dataSufficiency.gens.HARD, ...venn.gens.HARD, ...probability.gens.HARD, ...pnc.gens.HARD]);

