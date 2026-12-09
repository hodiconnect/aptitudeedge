import { type Topic, mcq, pick, int, fmt, unit, lcm, gcd, shuffle } from "./core";

const years = unit("years"), days = unit("days");

/** Days as a mixed fraction when not whole, e.g. 10⅔ is shown as "10 2/3 days". */
export const daysFrac = (num: number, den: number) => {
  const g = gcd(num, den); num /= g; den /= g;
  if (den === 1) return `${num} days`;
  const w = Math.floor(num / den), r = num % den;
  return w ? `${w} ${r}/${den} days` : `${r}/${den} days`;
};

export const averages: Topic = {
  slug: "averages",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const k = int(4, 7), a = int(5, 30) * k, xs = Array.from({ length: k }, () => int(5, 60)); const s = xs.reduce((p, q) => p + q, 0); const target = Math.round(s / k) * k; xs[k - 1] += target - s; if (xs[k - 1] <= 0) xs[k - 1] = 1 + int(1, 9); const S = xs.reduce((p, q) => p + q, 0); void a;
        return mcq("avg.list", S / k, [S / (k - 1), S / k + 2, S / k - 3], fmt, `Find the average of ${xs.join(", ")}.`, `Sum = ${S}. Average = ${S} / ${k} = ${fmt(S / k)}.`, ["Basic average"]); },
      () => { const n = int(5, 20), a = int(10, 80);
        return mcq("avg.sum", n * a, [n + a, n * a + a, n * (a - 1)], fmt, `The average of ${n} numbers is ${a}. Find their sum.`, `Sum = Average × Count = ${a} × ${n} = ${n * a}.`, ["Basic average"]); },
      () => { const n = pick([10, 20, 25, 30, 40, 50, 60, 99, 100]);
        return mcq("avg.first_n", (n + 1) / 2, [n / 2, (n + 2) / 2, n / 2 - 1], fmt, `Find the average of the first ${n} natural numbers.`, `Average of 1 to n = (n + 1)/2 = ${fmt((n + 1) / 2)}.`, ["Consecutive numbers"]); },
    ],
    INTERMEDIATE: [
      () => { const n = pick([20, 24, 30, 35, 40]), a = int(10, 16), d = pick([1, 0.5, 2]), t = a + (n + 1) * d;
        return mcq("avg.new_member", t, [a + n * d, a + d, t + n], years, `The average age of ${n} students is ${a} years. When the teacher's age is included, the average rises by ${fmt(d)} year${d === 1 ? "" : "s"}. Find the teacher's age.`, `Teacher = old average + (n + 1) × increase = ${a} + ${n + 1} × ${fmt(d)} = ${fmt(t)} years.`, ["New member"], "New item = old average + (n + 1) × change."); },
      () => { const n1 = 10 * int(2, 6), n2 = 10 * int(2, 6), a1 = int(50, 70), a2 = int(55, 85), c = (n1 * a1 + n2 * a2) / (n1 + n2);
        return mcq("avg.combined", c, [(a1 + a2) / 2 === c ? c + 1 : (a1 + a2) / 2, c + 2, c - 2], fmt, `Section A has ${n1} students with an average of ${a1} marks; section B has ${n2} students with an average of ${a2}. Find the overall average.`, `(${n1} × ${a1} + ${n2} × ${a2}) / ${n1 + n2} = ${fmt(c)}.`, ["Weighted average"]); },
      () => { const n = int(5, 9), a = int(15, 40), d = int(1, 4), removed = n * a - (n - 1) * (a - d);
        return mcq("avg.removed", removed, [a + d, a, removed + n], fmt, `The average of ${n} numbers is ${a}. If one number is removed, the average of the rest becomes ${a - d}. Find the removed number.`, `Removed = ${n} × ${a} − ${n - 1} × ${a - d} = ${removed}.`, ["Removal"]); },
    ],
    HARD: [
      () => { const n = pick([5, 6, 8, 10, 12]), old = int(50, 70), d = pick([1.5, 2, 2.5, 3]), w = old + n * d;
        return mcq("avg.replace", w, [old + d, old + (n + 1) * d, w + 5], unit("kg"), `The average weight of ${n} persons increases by ${fmt(d)} kg when a person weighing ${old} kg is replaced by a new person. Find the new person's weight.`, `Increase in total = ${n} × ${fmt(d)} = ${fmt(n * d)} kg. New person = ${old} + ${fmt(n * d)} = ${fmt(w)} kg.`, ["Replacement"]); },
      () => { const k = int(10, 25), x = int(20, 45), d = pick([2, 3, 4]), score = x + (k) * d + d * 0; const s2 = x + k * d; void score;
        // k-th innings score raises average of (k-1) innings by d: score = x + k*d
        return mcq("avg.batsman", x + d, [x, s2 / k, x + 2 * d], fmt, `A batsman scores ${s2} runs in his ${k}th innings and thereby increases his average by ${d}. Find his average after the ${k}th innings.`, `Let old average = x: ${k - 1}x + ${s2} = ${k}(x + ${d}) ⇒ x = ${x}. New average = ${x + d}.`, ["Cricket averages"]); },
    ],
  },
};

export const ages: Topic = {
  slug: "problems-on-ages",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const son = int(5, 20), gap = int(22, 35), sum = 2 * son + gap;
        return mcq("age.sum_diff", son, [son + gap, sum / 2, son + 5], years, `The sum of the present ages of a father and his son is ${sum} years. The father is ${gap} years older than the son. Find the son's age.`, `Son = (sum − difference)/2 = (${sum} − ${gap})/2 = ${son} years.`, ["Sum and difference"]); },
      () => { const b = int(10, 30), d = int(2, 8);
        return mcq("age.older_by", b, [b + d, (2 * b + d) / 2, b - d], years, `A is ${d} years older than B. The sum of their ages is ${2 * b + d} years. Find B's age.`, `2B + ${d} = ${2 * b + d} ⇒ B = ${b} years.`, ["Sum and difference"]); },
    ],
    INTERMEDIATE: [
      () => { const [a, b] = pick([[3, 4], [4, 5], [5, 6], [2, 3], [5, 7], [3, 5], [6, 7]]); const x = int(3, 9), t = int(3, 10); const p = a * x + t, q = b * x + t, g = gcd(p, q);
        if (p / g === a && q / g === b) return ages.gens.INTERMEDIATE[1]();
        return mcq("age.ratio_after", a * x, [b * x, a * x + t, a * (x + 1)], years, `The ratio of the present ages of A and B is ${a} : ${b}. After ${t} years the ratio will be ${p / g} : ${q / g}. Find A's present age.`, `Ages ${a}x and ${b}x: (${a}x + ${t})/(${b}x + ${t}) = ${p / g}/${q / g} ⇒ x = ${x}. A = ${a * x} years.`, ["Ratio of ages"]); },
      () => { const s = int(6, 15), k = pick([3, 4]), t = (k - 2) * s; // father = k*s, after t years twice
        return mcq("age.times_after", s, [s + t, k * s, s * 2], years, `A father is ${k} times as old as his son. After ${t} years he will be twice as old as his son. Find the son's present age.`, `${k}s + ${t} = 2(s + ${t}) ⇒ ${k - 2}s = ${t} ⇒ s = ${s} years.`, ["Multiples of age"]); },
    ],
    HARD: [
      () => { const d = int(12, 25), t = pick([5, 10]), mult1 = pick([3, 4, 5]); const m = mult1 * (d - t) + t; const fut = (m + t) / (d + t);
        if (!Number.isInteger(fut * 2) || fut <= 1) return ages.gens.INTERMEDIATE[0]();
        const futStr = Number.isInteger(fut) ? `${fut} times` : `${fmt(fut)} times`;
        return mcq("age.two_times", d, [d + t, m - d, d - 2], years, `${t} years ago, a mother was ${mult1} times as old as her daughter. ${t} years from now, she will be ${futStr} as old as her daughter. Find the daughter's present age.`, `Let daughter = d, mother = m. m − ${t} = ${mult1}(d − ${t}) and m + ${t} = ${fmt(fut)}(d + ${t}). Solving gives d = ${d} (mother ${m}).`, ["Two conditions"]); },
    ],
  },
};

export const timeWork: Topic = {
  slug: "time-and-work",
  category: "Quantitative Aptitude",
  gens: {
    EASY: [
      () => { const [a, b] = pick([[12, 24], [10, 15], [20, 30], [6, 12], [12, 36], [15, 30], [8, 24], [20, 60], [18, 36], [10, 40]]); const T = (a * b) / (a + b);
        return mcq("work.together", T, [(a + b) / 2, a + b, T + 2], days, `A can finish a piece of work in ${a} days and B in ${b} days. In how many days can they finish it working together?`, `LCM = ${lcm(a, b)} units. A does ${lcm(a, b) / a}, B does ${lcm(a, b) / b} units a day. Together ${fmt(lcm(a, b) / T)} units a day ⇒ ${fmt(T)} days.`, ["Working together"], "Together = ab/(a + b)."); },
      () => { const m1 = pick([6, 8, 10, 12, 15, 18, 20]), d1 = pick([12, 15, 18, 20, 24, 30]), m2 = pick([4, 5, 6, 8, 9, 10, 12, 15, 20, 24, 30, 36]); const d2 = (m1 * d1) / m2;
        if (!Number.isInteger(d2) || m2 === m1) return timeWork.gens.EASY[0]();
        return mcq("work.men_days", d2, [(m2 * d1) / m1, d1, d2 + 2], days, `${m1} men can finish a job in ${d1} days. How many days will ${m2} men take to finish the same job?`, `Man-days = ${m1} × ${d1} = ${m1 * d1}. Days = ${m1 * d1} / ${m2} = ${d2}.`, ["Man-days"]); },
    ],
    INTERMEDIATE: [
      () => { const [T, a] = pick([[12, 20], [8, 12], [10, 15], [6, 10], [12, 18], [15, 20], [20, 30], [18, 30], [9, 12], [10, 30]]); const b = (a * T) / (a - T);
        return mcq("work.find_b", b, [a - T, a + T, b + 5], days, `A and B together can finish a work in ${T} days. A alone can finish it in ${a} days. How long will B alone take?`, `B's daily work = 1/${T} − 1/${a} = 1/${fmt(b)}. B alone takes ${fmt(b)} days.`, ["Working together"]); },
      () => { const m1 = pick([8, 10, 12, 16]), d1 = pick([10, 12, 15, 18]), h1 = pick([6, 8, 9]), m2 = pick([6, 8, 10, 12, 15, 20]), h2 = pick([6, 8, 9, 10, 12]); const d2 = (m1 * d1 * h1) / (m2 * h2);
        if (!Number.isInteger(d2)) return timeWork.gens.INTERMEDIATE[0]();
        return mcq("work.mdh", d2, [(m1 * d1) / m2, d1, d2 + 3], days, `${m1} men working ${h1} hours a day can build a wall in ${d1} days. How many days will ${m2} men take working ${h2} hours a day?`, `${m1} × ${d1} × ${h1} = ${m2} × D × ${h2} ⇒ D = ${d2}.`, ["Man-days"]); },
      () => { const [a, b, c] = pick([[10, 15, 30], [12, 15, 20], [6, 12, 12], [8, 12, 24], [20, 30, 60], [10, 20, 20], [15, 20, 60], [12, 24, 24]]); const T = 1 / (1 / a + 1 / b + 1 / c);
        return mcq("work.three", T, [(a + b + c) / 3, T + 1, T * 2], days, `A, B and C can finish a work in ${a}, ${b} and ${c} days respectively. How long will they take working together?`, `Daily work = 1/${a} + 1/${b} + 1/${c} = 1/${fmt(T)}. Together: ${fmt(T)} days.`, ["Working together"]); },
    ],
    HARD: [
      () => { const [a, b] = pick([[15, 20], [10, 15], [12, 18], [20, 30], [12, 16], [18, 24], [10, 20], [24, 36]]); const L = lcm(a, b), ra = L / a, rb = L / b; const k = int(2, Math.floor(L / (ra + rb)) - 1); const rem = L - k * (ra + rb);
        if (rem <= 0) return timeWork.gens.INTERMEDIATE[0]();
        const wrongs = [daysFrac(rem, ra), daysFrac(L, rb), daysFrac(rem + rb, rb)];
        const right = daysFrac(rem, rb);
        const opts = shuffle([...new Set([right, ...wrongs])]); while (opts.length < 4) opts.push(daysFrac(rem + rb * opts.length, rb));
        const options = opts.slice(0, 4);
        return { kind: "work.leaves", text: `A can do a work in ${a} days and B in ${b} days. They work together for ${k} days, then A leaves. In how many more days will B finish the remaining work?`, options, correctIndex: options.indexOf(right), explanation: `Total ${L} units; A = ${ra}/day, B = ${rb}/day. ${k} days together = ${k * (ra + rb)} units. Remaining ${rem} units ÷ ${rb} = ${right}.`, tags: ["Joining and leaving"] }; },
      () => { const e = pick([2, 3]), T = pick([10, 12, 14, 16, 18, 20, 24]); const A = (T * (e + 1)) / e;
        if (!Number.isInteger(A)) return timeWork.gens.HARD[0]();
        return mcq("work.efficiency", A, [T * (e + 1), T * 2, A + T], days, `A is ${e === 2 ? "twice" : "three times"} as efficient as B. Together they finish a work in ${T} days. How long would A take alone?`, `A = ${e} units/day, B = 1 unit/day. Total = ${e + 1} × ${T} = ${(e + 1) * T} units. A alone = ${(e + 1) * T}/${e} = ${fmt(A)} days.`, ["Efficiency"]); },
    ],
  },
};
