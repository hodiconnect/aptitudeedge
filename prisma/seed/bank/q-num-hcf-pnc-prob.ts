import { type Topic, mcq, choice, pick, int, fmt, unit, frac, gcd, lcm } from "./core";

const plain = fmt;
const minutes = unit("minutes"), cm = unit("cm");
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const nPr = (n: number, r: number) => fact(n) / fact(n - r);
const nCr = (n: number, r: number) => nPr(n, r) / fact(r);
const fracFiller = (den: number) => () => frac(int(1, den - 1), den);

export const numberSystems: Topic = {
  slug: "number-systems",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const n = int(10, 60), s = (n * (n + 1)) / 2;
        return mcq("ns.sum_n", s, [n * n, s + n, (n * (n - 1)) / 2], plain, `Find the sum of the first ${n} natural numbers.`, `n(n + 1)/2 = ${n} × ${n + 1}/2 = ${s}.`, ["Series sums"]); },
      () => { const d = pick([3, 9]), N = int(1000, 99999), r = N % d;
        return mcq("ns.rem_digit", r, [(r + 1) % d, (r + 2) % d, d - 1 === r ? 0 : d - 1], plain, `What is the remainder when ${N} is divided by ${d}?`, `Digit sum = ${[...String(N)].reduce((a, c) => a + Number(c), 0)}; its remainder on division by ${d} is ${r}.`, ["Divisibility"], "For 3 and 9, the remainder equals the digit sum's remainder.", true); },
      () => { const xs = [int(11, 99), int(11, 99), int(11, 99)], u = xs.reduce((a, b) => a * b, 1) % 10;
        return mcq("ns.unit_prod", u, [(u + 2) % 10, (u + 4) % 10, (u + 6) % 10], plain, `Find the unit digit of ${xs.join(" × ")}.`, `Multiply only the unit digits: ${xs.map((x) => x % 10).join(" × ")} → unit digit ${u}.`, ["Unit digit"], undefined, true); },
    ],
    INTERMEDIATE: [
      () => { const b = pick([2, 3, 7, 8, 13, 17, 22, 23, 27, 37, 43, 48, 57, 68, 73, 87, 92]), e = int(21, 199); let u = 1; for (let i = 0; i < e; i++) u = (u * b) % 10;
        return mcq("ns.unit_pow", u, [(b % 10), (u * (b % 10)) % 10, (u + 5) % 10], plain, `Find the unit digit of ${b}^${e}.`, `Unit digit of ${b} is ${b % 10}; its powers repeat every 4. ${e} mod 4 = ${e % 4 || 4} → unit digit ${u}.`, ["Unit digit"], "Cycle of 4.", true); },
      () => { const N = pick([36, 48, 60, 72, 84, 90, 96, 100, 108, 120, 144, 150, 180, 196, 200, 210, 216, 240, 252, 288, 300, 324, 360, 420, 432, 480, 500, 540, 600, 720, 840, 900, 1000, 1080]); let c = 0; for (let d = 1; d <= N; d++) if (N % d === 0) c++;
        return mcq("ns.factors", c, [c - 2, c + 2, c / 2], plain, `How many factors (divisors) does ${N} have?`, `Prime factorise ${N} and multiply (exponent + 1) for each prime: ${c} factors.`, ["Factors"]); },
      () => { const N = int(1000, 9999), d = pick([7, 11, 13, 17, 19, 23]), r = N % d, add = r === 0 ? 0 : d - r; if (add === 0) return numberSystems.gens.INTERMEDIATE[1]();
        return mcq("ns.smallest_add", add, [r, d, add + 1], plain, `What is the smallest number that must be added to ${N} to make it exactly divisible by ${d}?`, `${N} = ${d} × ${Math.floor(N / d)} + ${r}. Add ${d} − ${r} = ${add}.`, ["Divisibility"]); },
      () => { const n = int(5, 20), s = (n * (n + 1) * (2 * n + 1)) / 6;
        return mcq("ns.sum_sq", s, [((n * (n + 1)) / 2) ** 2, s + n * n, s - n], plain, `Find the sum of the squares of the first ${n} natural numbers.`, `n(n + 1)(2n + 1)/6 = ${n} × ${n + 1} × ${2 * n + 1}/6 = ${s}.`, ["Series sums"]); },
    ],
    HARD: [
      () => { const d = pick([5, 6, 7, 8, 9, 11, 12, 13]), r = int(2, d - 1), k = pick([2, 3]), ans = r ** k % d; const what = k === 2 ? "square" : "cube";
        return mcq("ns.rem_power_of_n", ans, [r, (r * k) % d, (ans + 1) % d], plain, `A number leaves a remainder of ${r} when divided by ${d}. What remainder does its ${what} leave when divided by ${d}?`, `Remainder of ${r}^${k} = ${r ** k} on division by ${d} = ${ans}.`, ["Remainders"], undefined, true); },
      () => { const n = int(30, 250); let z = 0; for (let p = 5; p <= n; p *= 5) z += Math.floor(n / p);
        return mcq("ns.trailing_zeros", z, [Math.floor(n / 5), Math.floor(n / 10), z + 1], plain, `How many zeros are there at the end of ${n}! (${n} factorial)?`, `Count factors of 5: ${[5, 25, 125].filter((p) => p <= n).map((p) => `⌊${n}/${p}⌋`).join(" + ")} = ${z}.`, ["Factorials"]); },
      () => { const a = pick([2, 3, 4, 5, 7]), m = pick([5, 6, 7, 9, 11, 13]), e = int(20, 99); if (gcd(a, m) !== 1) return numberSystems.gens.HARD[1](); let r = 1; for (let i = 0; i < e; i++) r = (r * a) % m;
        return mcq("ns.pow_rem", r, [(r + 1) % m, a % m, (r + m - 1) % m], plain, `What is the remainder when ${a}^${e} is divided by ${m}?`, `Powers of ${a} modulo ${m} repeat in a cycle; following the cycle to the ${e}th power gives ${r}.`, ["Remainders"], undefined, true); },
    ],
  },
};

export const hcfLcm: Topic = {
  slug: "hcf-and-lcm",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const h = int(2, 15), a = h * int(2, 12), b = h * int(2, 12); if (a === b) return hcfLcm.gens.EASY[1](); const H = gcd(a, b);
        return mcq("hcf.two", H, [lcm(a, b), H * 2, Math.abs(a - b) === H ? H + 1 : Math.abs(a - b)], plain, `Find the HCF of ${a} and ${b}.`, `Euclid: HCF(${a}, ${b}) = ${H}.`, ["HCF"]); },
      () => { const a = int(4, 30), b = int(4, 30); if (a === b) return hcfLcm.gens.EASY[0](); const L = lcm(a, b);
        return mcq("hcf.lcm_two", L, [a * b === L ? L + a : a * b, gcd(a, b) === 1 ? L * 2 : gcd(a, b), L / 2], plain, `Find the LCM of ${a} and ${b}.`, `LCM = ${a} × ${b} / HCF ${gcd(a, b)} = ${L}.`, ["LCM"]); },
    ],
    INTERMEDIATE: [
      () => { const h = int(3, 16), p = int(2, 9), q = int(2, 11); if (gcd(p, q) !== 1 || p === q) return hcfLcm.gens.INTERMEDIATE[0](); const a = h * p, b = h * q, L = h * p * q;
        return mcq("hcf.product_rule", b, [a, L / h, b + h], plain, `The HCF of two numbers is ${h} and their LCM is ${L}. If one of the numbers is ${a}, find the other.`, `Other = HCF × LCM / ${a} = ${h} × ${L} / ${a} = ${b}.`, ["Product rule"], "HCF × LCM = product."); },
      () => { const xs = [pick([6, 8, 9, 10, 12]), pick([14, 15, 16, 18, 20]), pick([21, 24, 25, 30, 36, 40])]; const L = lcm(lcm(xs[0], xs[1]), xs[2]);
        return mcq("hcf.bells", L, [xs[0] * xs[1], L / 2, L + xs[0]], minutes, `Three bells ring at intervals of ${xs[0]}, ${xs[1]} and ${xs[2]} minutes. If they ring together now, after how many minutes will they next ring together?`, `LCM(${xs.join(", ")}) = ${L} minutes.`, ["LCM application"]); },
      () => { const h = pick([5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 25]), ks = [int(3, 15), int(3, 15), int(3, 15)]; const xs = ks.map((k) => k * h); const H = gcd(gcd(xs[0], xs[1]), xs[2]);
        return mcq("hcf.tape", H, [H * 2, H / 2, Math.min(...xs)], cm, `Find the greatest length of a measuring tape that can measure ${xs.join(" cm, ")} cm exactly.`, `Greatest common measure = HCF(${xs.join(", ")}) = ${H} cm.`, ["HCF application"]); },
    ],
    HARD: [
      () => { const xs = [pick([4, 6, 8, 9]), pick([10, 12, 15]), pick([16, 18, 20, 24])], r = int(1, Math.min(...xs) - 1), L = lcm(lcm(xs[0], xs[1]), xs[2]);
        return mcq("hcf.same_rem", L + r, [L, L - r, 2 * L + r], plain, `Find the least number which, when divided by ${xs.join(", ")}, leaves a remainder of ${r} in each case.`, `LCM(${xs.join(", ")}) + ${r} = ${L} + ${r} = ${L + r}.`, ["Remainders"]); },
      () => { const g = int(3, 23), r = int(1, g - 1), ks = [int(3, 20), int(21, 40), int(41, 70)]; const xs = ks.map((k) => k * g + r); const G = gcd(gcd(xs[1] - xs[0], xs[2] - xs[1]), xs[2] - xs[0]); if (G >= xs[0]) return hcfLcm.gens.HARD[0]();
        return mcq("hcf.diff_rem", G, [g === G ? G * 2 : g, r, G + r], plain, `Find the greatest number that divides ${xs.join(", ")} leaving the same remainder in each case.`, `HCF of the differences ${xs[1] - xs[0]}, ${xs[2] - xs[1]}, ${xs[2] - xs[0]} = ${G}.`, ["Remainders"]); },
      () => { const g = int(7, 40), r1 = int(1, g - 1), r2 = int(1, g - 1), k1 = int(5, 30), k2 = int(5, 30); const x = k1 * g + r1, y = k2 * g + r2; const G = gcd(x - r1, y - r2); if (G <= Math.max(r1, r2)) return hcfLcm.gens.HARD[0]();
        return mcq("hcf.two_rem", G, [gcd(x, y) === G ? G + 1 : gcd(x, y), G * 2, Math.abs(r1 - r2) || G + 3], plain, `Find the greatest number that divides ${x} and ${y} leaving remainders ${r1} and ${r2} respectively.`, `HCF(${x} − ${r1}, ${y} − ${r2}) = HCF(${x - r1}, ${y - r2}) = ${G}.`, ["Remainders"]); },
    ],
  },
};

const WORDS = ["LEVEL", "APPLE", "BANANA", "LETTER", "BALLOON", "COFFEE", "GOOGLE", "PEPPER", "SCHOOL", "ARRAY", "COMMIT", "SUCCESS", "TOOL", "MEET", "INDIA", "KERALA", "KOLLAM", "CAREER", "DEGREE", "ENGINEER", "OFFICE", "COOKIE", "TEACHER", "REFER"];
const wordCount = (w: string) => { const c: Record<string, number> = {}; for (const ch of w) c[ch] = (c[ch] ?? 0) + 1; return fact(w.length) / Object.values(c).reduce((a, k) => a * fact(k), 1); };

export const pnc: Topic = {
  slug: "permutations-and-combinations",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const n = int(3, 8);
        return mcq("pc.row", fact(n), [n * n, fact(n - 1), fact(n) / 2], plain, `In how many ways can ${n} people stand in a row?`, `${n}! = ${fact(n)}.`, ["Arrangements"]); },
      () => { const n = int(5, 12), r = int(2, Math.min(5, n - 2));
        return mcq("pc.choose", nCr(n, r), [nPr(n, r), nCr(n, r - 1), n * r], plain, `In how many ways can ${r} students be selected from a group of ${n}?`, `${n}C${r} = ${nCr(n, r)}.`, ["Combinations"]); },
      () => { const n = int(4, 10), r = int(2, 3);
        return mcq("pc.npr", nPr(n, r), [nCr(n, r), n ** r, nPr(n, r) / 2], plain, `In how many ways can ${r === 3 ? "a first, a second and a third" : "a first and a second"} prize be awarded among ${n} students${r === 3 ? "" : " (one prize each)"}, if no student gets more than one prize?`, `${n}P${r} = ${nPr(n, r)}.`, ["Permutations"]); },
    ],
    INTERMEDIATE: [
      () => { const w = pick(WORDS), c = wordCount(w);
        return mcq("pc.word", c, [fact(w.length), c * 2, c / 2], plain, `How many different arrangements can be made of all the letters of the word ${w}?`, `${w.length}! divided by the factorials of the repeated-letter counts = ${c}.`, ["Repeated letters"]); },
      () => { const n = int(4, 9);
        return mcq("pc.circle", fact(n - 1), [fact(n), fact(n - 1) / 2, fact(n - 2)], plain, `In how many ways can ${n} people be seated around a round table?`, `Circular arrangements = (${n} − 1)! = ${fact(n - 1)}.`, ["Circular arrangements"]); },
      () => { const k = int(5, 9), d = pick([3, 4]);
        return mcq("pc.digits", nPr(k, d), [k ** d, nCr(k, d), nPr(k, d - 1)], plain, `How many ${d}-digit numbers can be formed using the digits 1 to ${k} if no digit is repeated?`, `${k}P${d} = ${nPr(k, d)}.`, ["Forming numbers"]); },
      () => { const k = int(3, 9), d = pick([2, 3, 4]);
        return mcq("pc.digits_rep", k ** d, [nPr(k, d), k * d, k ** (d - 1)], plain, `How many ${d}-digit numbers can be formed using the digits 1 to ${k} if digits may be repeated?`, `Each of the ${d} places has ${k} choices: ${k}^${d} = ${k ** d}.`, ["Forming numbers"]); },
    ],
    HARD: [
      () => { const m = int(4, 7), w = int(3, 6), r = int(3, Math.min(5, m)), ans = nCr(m + w, r) - nCr(m, r);
        return mcq("pc.atleast_woman", ans, [nCr(m + w, r), w * nCr(m + w - 1, r - 1), ans - 1], plain, `A committee of ${r} is to be formed from ${m} men and ${w} women. In how many ways can this be done if the committee must include at least one woman?`, `Total ${m + w}C${r} = ${nCr(m + w, r)}; all-men ${m}C${r} = ${nCr(m, r)}. Answer = ${ans}.`, ["Committees"], "At least one = total − none."); },
      () => { const m = int(4, 8), w = int(3, 7), a = int(1, Math.min(3, m)), b = int(1, Math.min(3, w)), ans = nCr(m, a) * nCr(w, b);
        return mcq("pc.exact", ans, [nCr(m, a) + nCr(w, b), nCr(m + w, a + b), ans * 2], plain, `In how many ways can ${a} ${a === 1 ? "man" : "men"} and ${b} ${b === 1 ? "woman" : "women"} be selected from ${m} men and ${w} women?`, `${m}C${a} × ${w}C${b} = ${nCr(m, a)} × ${nCr(w, b)} = ${ans}.`, ["Committees"]); },
      () => { const n = int(4, 8), ans = 2 * fact(n - 1);
        return mcq("pc.together", ans, [fact(n - 1), fact(n) - ans, fact(n)], plain, `In how many ways can ${n} people stand in a row if two particular people must always stand together?`, `Treat the two as one block: (${n} − 1)! × 2! = ${fact(n - 1)} × 2 = ${ans}.`, ["Restrictions"]); },
    ],
  },
};

type DieEv = { name: string; test: (x: number) => boolean };
const DIE: DieEv[] = [
  { name: "an even number", test: (x) => x % 2 === 0 }, { name: "an odd number", test: (x) => x % 2 === 1 },
  { name: "a prime number", test: (x) => [2, 3, 5].includes(x) }, { name: "a multiple of 3", test: (x) => x % 3 === 0 },
  { name: "a number greater than 4", test: (x) => x > 4 }, { name: "a number less than 3", test: (x) => x < 3 },
  { name: "a number greater than 2", test: (x) => x > 2 }, { name: "a perfect square", test: (x) => x === 1 || x === 4 },
];
const CARD: { name: string; count: number }[] = [
  { name: "a king", count: 4 }, { name: "an ace", count: 4 }, { name: "a red card", count: 26 }, { name: "a spade", count: 13 },
  { name: "a face card", count: 12 }, { name: "a black king", count: 2 }, { name: "a red face card", count: 6 }, { name: "the queen of hearts", count: 1 },
  { name: "a heart or a diamond", count: 26 }, { name: "a numbered card (2 to 10)", count: 36 },
];

export const probability: Topic = {
  slug: "probability",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const e = pick(DIE), f = [1, 2, 3, 4, 5, 6].filter(e.test).length;
        return choice("pr.die", frac(f, 6), [frac(6 - f, 6), frac(f, 12), frac(Math.max(1, f - 1), 6)], `A fair die is thrown once. What is the probability of getting ${e.name}?`, `Favourable outcomes = ${f} out of 6. P = ${frac(f, 6)}.`, ["Dice"], undefined, fracFiller(6)); },
      () => { const c = pick(CARD);
        return choice("pr.card", frac(c.count, 52), [frac(c.count, 26), frac(52 - c.count, 52), frac(1, c.count + 1)], `A card is drawn at random from a well-shuffled pack of 52 cards. What is the probability that it is ${c.name}?`, `There are ${c.count} such cards. P = ${c.count}/52 = ${frac(c.count, 52)}.`, ["Cards"], undefined, fracFiller(52)); },
      () => { const r = int(2, 9), b = int(2, 9), red = pick([true, false]);
        return choice("pr.bag_one", frac(red ? r : b, r + b), [frac(red ? b : r, r + b), frac(red ? r : b, r + b + 1), frac(1, r + b)], `A bag contains ${r} red and ${b} blue balls. One ball is drawn at random. What is the probability that it is ${red ? "red" : "blue"}?`, `P = ${red ? r : b}/${r + b} = ${frac(red ? r : b, r + b)}.`, ["Balls in a bag"], undefined, fracFiller(r + b)); },
    ],
    INTERMEDIATE: [
      () => { const s = int(2, 12), f = s <= 7 ? s - 1 : 13 - s;
        return choice("pr.dice_sum", frac(f, 36), [frac(f + 1, 36), frac(Math.max(1, f - 1), 36), frac(f, 12)], `Two fair dice are thrown together. What is the probability that the sum of the numbers is ${s}?`, `Ways to get ${s}: ${f} out of 36. P = ${frac(f, 36)}.`, ["Two dice"], "Sum s ≤ 7: s − 1 ways; s ≥ 8: 13 − s ways.", fracFiller(36)); },
      () => { const n = int(2, 4), t = 2 ** n;
        return choice("pr.coins_atleast", frac(t - 1, t), [frac(1, t), frac(n, t), frac(t - 2, t)], `${n === 2 ? "Two" : n === 3 ? "Three" : "Four"} fair coins are tossed together. What is the probability of getting at least one head?`, `P(no head) = 1/${t}. P(at least one) = 1 − 1/${t} = ${frac(t - 1, t)}.`, ["Coins"], "At least one = 1 − none.", fracFiller(2 * t)); },
      () => { const k = pick([1, 2, 3, 4, 5, 6]), ans = frac(6, 36);
        return choice("pr.doublet", ans, [frac(1, 36), frac(k, 36), frac(1, 12)], `Two fair dice are thrown. What is the probability of getting a doublet (the same number on both dice)?`, `Doublets: (1,1) … (6,6) = 6 outcomes. P = 6/36 = 1/6.`, ["Two dice"], undefined, fracFiller(36)); },
      () => { const N = pick([20, 25, 30, 40, 50, 60, 75, 80, 90, 100, 120, 150]), k = int(3, 9), f = Math.floor(N / k);
        return choice("pr.multiple", frac(f, N), [frac(f + 1, N), frac(1, k + 1), frac(Math.max(1, f - 1), N)], `A number is chosen at random from the numbers 1 to ${N}. What is the probability that it is a multiple of ${k}?`, `Multiples of ${k} up to ${N}: ${f}. P = ${f}/${N} = ${frac(f, N)}.`, ["Numbers"], undefined, fracFiller(N)); },
      () => { const r = int(2, 9), g = int(2, 9), b = int(2, 9), T = r + g + b, col = pick(["red", "green", "blue"] as const), c = { red: r, green: g, blue: b }[col];
        return choice("pr.not_colour", frac(T - c, T), [frac(c, T), frac(T - c, T + c), frac(T - c - 1, T)], `A bag contains ${r} red, ${g} green and ${b} blue balls. One ball is drawn at random. What is the probability that it is not ${col}?`, `Not ${col} = ${T - c} of ${T}. P = ${frac(T - c, T)}.`, ["Balls in a bag"], undefined, fracFiller(T)); },
    ],
    HARD: [
      () => { const r = int(3, 8), b = int(3, 8), T = (r + b) * (r + b - 1) / 2, f = (r * (r - 1)) / 2;
        return choice("pr.two_red", frac(f, T), [frac(r * r, (r + b) ** 2), frac(r, r + b), frac(r * b, T)], `A bag contains ${r} red and ${b} blue balls. Two balls are drawn at random together. What is the probability that both are red?`, `${r}C2 / ${r + b}C2 = ${f}/${T} = ${frac(f, T)}.`, ["Balls in a bag"], undefined, fracFiller(T)); },
      () => { const r = int(3, 8), b = int(3, 8), T = (r + b) * (r + b - 1) / 2, f = r * b;
        return choice("pr.one_each", frac(f, T), [frac((r * (r - 1)) / 2, T), frac(r * b, (r + b) ** 2), frac(1, 2)], `A bag contains ${r} red and ${b} blue balls. Two balls are drawn at random together. What is the probability that one is red and the other is blue?`, `${r}C1 × ${b}C1 / ${r + b}C2 = ${f}/${T} = ${frac(f, T)}.`, ["Balls in a bag"], undefined, fracFiller(T)); },
      () => { const s = int(6, 11), f = Array.from({ length: 36 }, (_, i) => [1 + Math.floor(i / 6), 1 + (i % 6)]).filter(([a, b]) => a + b > s).length;
        return choice("pr.dice_gt", frac(f, 36), [frac(36 - f, 36), frac(f + 1, 36), frac(f, 12)], `Two fair dice are thrown. What is the probability that the sum of the numbers is greater than ${s}?`, `Count outcomes with sum > ${s}: ${f} of 36. P = ${frac(f, 36)}.`, ["Two dice"], undefined, fracFiller(36)); },
    ],
  },
};
