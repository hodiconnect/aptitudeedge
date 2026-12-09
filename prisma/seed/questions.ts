// Parameterised question generators for the starter question bank.
// Every answer is computed, not typed, so the bank is internally consistent.
// Output is deterministic (seeded RNG) so re-seeding produces the same bank.

export type GenQ = {
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  shortcut?: string;
  tags: string[];
};
type Level = "EASY" | "INTERMEDIATE" | "HARD";

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let R = rng(2026);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(R() * arr.length)];
const int = (lo: number, hi: number) => lo + Math.floor(R() * (hi - lo + 1));

/** Formats with Indian digit grouping, up to 2 decimals. */
export function fmt(n: number) {
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

/** Builds a 4-option MCQ. Wrong answers come from `wrong` first, then nearby values. */
function mcq(
  correct: number,
  wrong: number[],
  render: (n: number) => string,
  text: string,
  explanation: string,
  tags: string[],
  shortcut?: string,
): GenQ {
  const seen = new Set([render(correct)]);
  const opts: string[] = [];
  const tryAdd = (v: number) => {
    if (!Number.isFinite(v) || v <= 0) return;
    const s = render(v);
    if (!seen.has(s) && opts.length < 3) {
      seen.add(s);
      opts.push(s);
    }
  };
  wrong.forEach(tryAdd);
  const step = Math.max(1, Math.round(Math.abs(correct) * 0.1));
  for (let k = 1; opts.length < 3 && k < 50; k++) {
    tryAdd(correct + k * step);
    tryAdd(correct - k * step);
  }
  const pos = int(0, 3);
  opts.splice(pos, 0, render(correct));
  return { text, options: opts, correctIndex: pos, explanation, tags, shortcut };
}

const unit = (u: string) => (n: number) => `${fmt(n)} ${u}`;
const rupees = (n: number) => `₹${fmt(n)}`;
const pct = (n: number) => `${fmt(n)}%`;

type Gen = () => GenQ;

function collect(gens: Gen[], count: number): GenQ[] {
  const out: GenQ[] = [];
  const texts = new Set<string>();
  for (let guard = 0; out.length < count && guard < count * 50; guard++) {
    const q = gens[guard % gens.length]();
    if (texts.has(q.text)) continue;
    texts.add(q.text);
    out.push(q);
  }
  return out;
}

// ---------------- Time, Speed and Distance ----------------

const tsd: Record<Level, Gen[]> = {
  EASY: [
    () => {
      const x = 18 * int(1, 8);
      const c = (x * 5) / 18;
      return mcq(c, [(x * 18) / 5, c + 5, x / 3], unit("m/s"),
        `Convert ${x} km/h into metres per second.`,
        `Multiply by 5/18: ${x} × 5/18 = ${fmt(c)} m/s.`, ["Unit conversion"], "Every 18 km/h = 5 m/s.");
    },
    () => {
      const s = 5 * int(2, 10);
      const c = (s * 18) / 5;
      return mcq(c, [(s * 5) / 18, c - 18, c + 18], unit("km/h"),
        `A sprinter runs at ${s} m/s. Express this speed in km/h.`,
        `Multiply by 18/5: ${s} × 18/5 = ${fmt(c)} km/h.`, ["Unit conversion"]);
    },
    () => {
      const s = pick([30, 40, 45, 50, 60, 72, 80]), t = int(2, 6);
      const c = s * t;
      return mcq(c, [s + t, c + s, c - s], unit("km"),
        `A car moves at ${s} km/h for ${t} hours. What distance does it cover?`,
        `Distance = Speed × Time = ${s} × ${t} = ${c} km.`, ["Basic DST"]);
    },
    () => {
      const s = pick([12, 15, 20, 24, 30, 36, 40, 45, 48, 60]), m = pick([20, 30, 40, 45, 50, 90]);
      const d = (s * m) / 60;
      return mcq(s, [s * 1.5, s / 2, (d * 60) / (m + 10), s + 6], unit("km/h"),
        `A cyclist covers ${fmt(d)} km in ${m} minutes. Find the speed in km/h.`,
        `Time = ${m}/60 h. Speed = ${fmt(d)} ÷ (${m}/60) = ${s} km/h.`, ["Basic DST"]);
    },
    () => {
      const s = pick([40, 50, 60, 75, 80]), t = pick([1.5, 2.5, 3, 3.5, 4]);
      const d = s * t;
      return mcq(t, [t + 0.5, t - 0.5, d / (s + 10)], unit("hours"),
        `How long will a bus moving at ${s} km/h take to cover ${fmt(d)} km?`,
        `Time = Distance ÷ Speed = ${fmt(d)} ÷ ${s} = ${fmt(t)} hours.`, ["Basic DST"]);
    },
    () => {
      const x = 18 * int(2, 6), t = int(10, 40);
      const c = ((x * 5) / 18) * t;
      return mcq(c, [x * t, c * 2, c / 2], unit("m"),
        `A scooter travels at ${x} km/h. How many metres does it cover in ${t} seconds?`,
        `${x} km/h = ${fmt((x * 5) / 18)} m/s. Distance = ${fmt((x * 5) / 18)} × ${t} = ${fmt(c)} m.`, ["Unit conversion", "Basic DST"]);
    },
  ],
  INTERMEDIATE: [
    () => {
      const pairs = [[40, 60], [30, 60], [20, 30], [60, 90], [36, 45], [12, 24], [10, 15], [45, 90], [30, 45], [40, 120], [24, 40], [60, 84]];
      const [a, b] = pick(pairs);
      const c = (2 * a * b) / (a + b);
      return mcq(c, [(a + b) / 2, c + 2, c - 3], unit("km/h"),
        `A man travels from A to B at ${a} km/h and returns at ${b} km/h. Find his average speed for the round trip.`,
        `Equal distances: average = 2ab/(a + b) = 2 × ${a} × ${b} / ${a + b} = ${fmt(c)} km/h.`, ["Average speed"],
        "Never take the simple average for equal distances.");
    },
    () => {
      const s1 = pick([35, 40, 45, 50, 55, 60]), s2 = pick([45, 50, 60, 65, 70, 75]), t = int(2, 5);
      const gap = (s1 + s2) * t;
      return mcq(t, [gap / Math.abs(s2 - s1 || 1), t + 1, gap / s2], unit("hours"),
        `Two cars start at the same time from towns ${gap} km apart and drive towards each other at ${s1} km/h and ${s2} km/h. After how many hours do they meet?`,
        `Opposite directions: relative speed = ${s1} + ${s2} = ${s1 + s2} km/h. Time = ${gap} ÷ ${s1 + s2} = ${t} h.`, ["Relative speed"]);
    },
    () => {
      const b = int(3, 7), a = b - 1, late = pick([10, 12, 15, 20, 24, 30]);
      const c = late * a;
      return mcq(c, [late * b, late * (b - a + 1), c + late], unit("minutes"),
        `Walking at ${a}/${b} of his usual speed, a man reaches his office ${late} minutes late. Find his usual time.`,
        `Time becomes ${b}/${a} of usual, so the extra time is (${b}/${a} − 1) × T = T/${a} = ${late}. T = ${c} min.`, ["Speed–time ratio"],
        "Usual time = late × a/(b − a).");
    },
    () => {
      const vt = pick([6, 8, 10, 12]), diff = pick([2, 3, 4]), gapKm = pick([1, 1.5, 2, 3]);
      const t = (gapKm / diff) * 60;
      return mcq(t, [(gapKm / (vt * 2 + diff)) * 60, t / 2, t + 15], unit("minutes"),
        `A thief running at ${vt} km/h is chased by a policeman running at ${vt + diff} km/h. The thief has a ${fmt(gapKm)} km head start. In how many minutes is he caught?`,
        `Same direction: relative speed = ${diff} km/h. Time = ${fmt(gapKm)} ÷ ${diff} h = ${fmt(t)} minutes.`, ["Relative speed"]);
    },
    () => {
      const d1 = pick([60, 90, 120]), s1 = pick([30, 45, 60]), d2 = pick([80, 100, 150]), s2 = pick([40, 50]);
      const T = d1 / s1 + d2 / s2;
      const c = (d1 + d2) / T;
      return mcq(c, [(s1 + s2) / 2, (2 * s1 * s2) / (s1 + s2) + 3, c + 5], unit("km/h"),
        `A bus covers ${d1} km at ${s1} km/h and the next ${d2} km at ${s2} km/h. Find its average speed for the whole journey.`,
        `Total time = ${d1}/${s1} + ${d2}/${s2} = ${fmt(T)} h. Average = ${d1 + d2} ÷ ${fmt(T)} = ${fmt(c)} km/h.`, ["Average speed"]);
    },
    () => {
      const [s1, k] = pick([[40, 5], [40, 10], [50, 25], [60, 15], [45, 15], [30, 10], [60, 20], [48, 12]]);
      const s2 = s1 + k;
      const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
      const d = (s1 * s2) / g(s1, s2);
      const t1 = d / s1, t2 = d / s2;
      return mcq(t2, [t1, t1 - 1, (t1 * s2) / s1], unit("hours"),
        `A train covers ${d} km in ${fmt(t1)} hours. If its speed is increased by ${k} km/h, how long will the same journey take?`,
        `Original speed = ${d}/${fmt(t1)} = ${s1} km/h. New speed = ${s2} km/h. Time = ${d}/${s2} = ${fmt(t2)} h.`, ["Speed–time ratio"]);
    },
  ],
  HARD: [
    () => {
      // D = s1 s2/(s2 - s1) × (a + b)/60, choose values giving nice D
      const opts = [[4, 5], [5, 6], [3, 4], [6, 8], [10, 12], [12, 15], [30, 40], [40, 50]];
      const [s1, s2] = pick(opts);
      const k = (s1 * s2) / (s2 - s1);
      const tot = pick([6, 10, 12, 15, 20, 30]);
      const late = int(1, tot - 1), early = tot - late;
      const d = (k * tot) / 60;
      return mcq(d, [(k * Math.abs(late - early)) / 60, d * 2, d + 1], unit("km"),
        `Travelling at ${s1} km/h, a student reaches college ${late} minute${late === 1 ? "" : "s"} late. At ${s2} km/h he reaches ${early} minute${early === 1 ? "" : "s"} early. How far is the college?`,
        `Arrival times differ by ${late} + ${early} = ${tot} min = ${fmt(tot / 60)} h. D/${s1} − D/${s2} = ${fmt(tot / 60)} ⇒ D = ${fmt(k)} × ${fmt(tot / 60)} = ${fmt(d)} km.`,
        ["Late and early"], "D = S₁S₂/(S₂ − S₁) × (late + early).");
    },
    () => {
      const sq = [[1, 4], [4, 9], [9, 16], [4, 25], [9, 25], [16, 25], [16, 9], [25, 4]];
      const [ta, tb] = pick(sq); // times after meeting for A and B
      const ra = Math.sqrt(tb), rb = Math.sqrt(ta); // S_A : S_B = √tb : √ta
      const sa = ra * pick([6, 9, 12, 18]);
      const sb = (sa * rb) / ra;
      return mcq(sb, [(sa * ta) / tb, (sa * ra) / rb, sb + 6], unit("km/h"),
        `A and B start at the same time from P and Q towards each other. After meeting, A takes ${ta} h to reach Q and B takes ${tb} h to reach P. If A's speed is ${fmt(sa)} km/h, find B's speed.`,
        `S_A : S_B = √${tb} : √${ta} = ${ra} : ${rb}. S_B = ${fmt(sa)} × ${rb}/${ra} = ${fmt(sb)} km/h.`, ["Meeting problems"],
        "Speed ratio = square root of the inverse ratio of times after meeting.");
    },
    () => {
      const gap = pick([100, 150, 200, 250, 300]), vt = pick([8, 9, 10, 12]), diff = pick([1, 2, 3]);
      const c = (gap * vt) / diff;
      return mcq(c, [(gap * (vt + diff)) / diff, gap * vt, c / 2], unit("m"),
        `A thief is spotted by a policeman ${gap} m away. The thief runs at ${vt} km/h and the policeman at ${vt + diff} km/h. How far will the thief have run when he is caught?`,
        `The policeman gains ${diff} km/h while the thief runs ${vt} km/h, so the thief covers ${vt}/${diff} × ${gap} = ${fmt(c)} m.`, ["Relative speed"]);
    },
    () => {
      // D/s − D/(s+k) = diff hours; choose s,k,D such that diff is a clean number of minutes
      const s = pick([30, 40, 45, 50, 60]), k = pick([5, 10, 15]), D = pick([120, 180, 240, 300, 360]);
      const diffMin = (D / s - D / (s + k)) * 60;
      if (!Number.isInteger(Math.round(diffMin * 100) / 100) || diffMin % 1 !== 0) return tsd.HARD[0]();
      return mcq(s, [s + k, s - 5, s + 2 * k], unit("km/h"),
        `A car would take ${diffMin} minutes less to cover ${D} km if its speed were ${k} km/h more. Find its original speed.`,
        `${D}/s − ${D}/(s + ${k}) = ${diffMin}/60. Testing options: s = ${s} gives ${fmt(D / s)} h vs ${fmt(D / (s + k))} h, a difference of ${diffMin} min.`, ["Speed–time ratio"],
        "Substitute the options into D/s − D/(s + k) rather than solving the quadratic.");
    },
    () => {
      const a = pick([40, 45, 50, 60]), b = pick([50, 60, 70, 75]), head = 1; // A starts 1 h earlier
      const D = pick([300, 330, 360, 400, 420]);
      const t = (D - a * head) / (a + b); // hours after B starts
      const minutes = Math.round((head + t) * 60);
      if (Math.abs((head + t) * 60 - minutes) > 1e-9) return tsd.HARD[2]();
      const clock = (m: number) => {
        const h = 7 + Math.floor(m / 60), mm = m % 60;
        return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
      };
      const wrongs = [minutes + 30, minutes - 30, Math.round((D / (a + b)) * 60)];
      const opts = [minutes, ...wrongs.filter((w, i, arr) => w > 0 && w !== minutes && arr.indexOf(w) === i)].slice(0, 4);
      while (opts.length < 4) opts.push(opts[opts.length - 1] + 15);
      const order = opts.map((m) => ({ m, r: R() })).sort((x, y) => x.r - y.r).map((x) => x.m);
      return {
        text: `Towns P and Q are ${D} km apart. A leaves P at 7:00 AM at ${a} km/h towards Q. B leaves Q at 8:00 AM at ${b} km/h towards P. At what time do they meet?`,
        options: order.map(clock),
        correctIndex: order.indexOf(minutes),
        explanation: `By 8:00 AM A has covered ${a} km, leaving ${D - a} km. Relative speed = ${a + b} km/h, so they meet ${fmt(t)} h after 8:00 AM, at ${clock(minutes)}.`,
        tags: ["Meeting problems", "Relative speed"],
      };
    },
  ],
};

// ---------------- Percentages ----------------

const percentages: Record<Level, Gen[]> = {
  EASY: [
    () => {
      const x = pick([5, 12.5, 15, 20, 25, 35, 40, 45, 60, 75]), n = 40 * int(3, 30);
      const c = (n * x) / 100;
      return mcq(c, [c + n / 10, c * 2, (n * x) / 1000], (v) => fmt(v),
        `What is ${x}% of ${fmt(n)}?`, `${fmt(n)} × ${x}/100 = ${fmt(c)}.`, ["Basic percentage"]);
    },
    () => {
      const old = 100 * int(2, 40), p = pick([5, 8, 10, 12, 15, 20, 25]);
      const nw = (old * (100 + p)) / 100;
      const wrong = ((nw - old) / nw) * 100;
      return mcq(p, [wrong, p + 5, p * 2], pct,
        `A price increases from ₹${fmt(old)} to ₹${fmt(nw)}. Find the percentage increase.`,
        `Increase = ${fmt(nw - old)}. ${fmt(nw - old)}/${fmt(old)} × 100 = ${p}%.`, ["Percentage change"], "Always divide by the original value.");
    },
    () => {
      const whole = pick([40, 50, 80, 120, 160, 200, 250]), p = pick([10, 20, 25, 30, 40, 60, 75]);
      const part = (whole * p) / 100;
      return mcq(p, [(whole / part), p + 10, 100 - p], pct,
        `${fmt(part)} is what percent of ${whole}?`, `${fmt(part)}/${whole} × 100 = ${p}%.`, ["Basic percentage"]);
    },
    () => {
      const p = pick([10, 15, 20, 25, 40]), n = 20 * int(2, 25);
      const part = (n * p) / 100;
      return mcq(n, [(part * p) / 100, n + 20, n * 2], (v) => fmt(v),
        `${p}% of a number is ${fmt(part)}. Find the number.`, `Number = ${fmt(part)} × 100/${p} = ${fmt(n)}.`, ["Basic percentage"]);
    },
  ],
  INTERMEDIATE: [
    () => {
      const a = pick([10, 20, 25, 30, 40, 50]), b = -pick([10, 20, 25]);
      const c = a + b + (a * b) / 100;
      const r = (v: number) => (v >= 0 ? `${fmt(v)}% increase` : `${fmt(-v)}% decrease`);
      return mcq(c, [a + b, a + b - 5, c + 4], r,
        `A price is increased by ${a}% and then decreased by ${-b}%. Find the net change.`,
        `Net = a + b + ab/100 = ${a} − ${-b} − ${fmt((a * -b) / 100)} = ${fmt(c)}%.`, ["Successive change"]);
    },
    () => {
      const x = pick([20, 25, 50, 60, 100, 12.5]);
      const c = (x / (100 + x)) * 100;
      return mcq(c, [x, (x / (100 - x)) * 100, c + 5], pct,
        `If A's salary is ${x}% more than B's, by what percent is B's salary less than A's?`,
        `B is less by x/(100 + x) × 100 = ${x}/${100 + x} × 100 = ${fmt(c)}%.`, ["Reverse comparison"]);
    },
    () => {
      const pass = pick([33, 35, 40, 45]), got = pass - pick([5, 7, 10]), max = 100 * int(2, 8);
      const fail = ((pass - got) * max) / 100;
      return mcq(max, [max + 100, fail * 10, max - 100], (v) => `${fmt(v)} marks`,
        `A student scores ${got}% marks and fails by ${fmt(fail)} marks. The pass mark is ${pass}%. Find the maximum marks.`,
        `${pass}% − ${got}% = ${pass - got}% of max = ${fmt(fail)}. Max = ${fmt(fail)} × 100/${pass - got} = ${fmt(max)}.`, ["Exam marks"]);
    },
    () => {
      const x = pick([20, 25, 40, 50]);
      const c = (x / (100 - x)) * 100;
      return mcq(c, [x, (x / (100 + x)) * 100, c + 10], pct,
        `If B's income is ${x}% less than A's, by what percent is A's income more than B's?`,
        `A is more by x/(100 − x) × 100 = ${x}/${100 - x} × 100 = ${fmt(c)}%.`, ["Reverse comparison"]);
    },
  ],
  HARD: [
    () => {
      const r = pick([10, 20, 25, 30, 50, 60]);
      const c = (r / (100 + r)) * 100;
      return mcq(c, [r, (r / (100 - r)) * 100, c - 3], pct,
        `The price of petrol rises by ${r}%. By what percent should a family reduce consumption to keep expenditure unchanged?`,
        `Reduction = r/(100 + r) × 100 = ${r}/${100 + r} × 100 = ${fmt(c)}%.`, ["Consumption–expenditure"]);
    },
    () => {
      const P = 1000 * int(50, 200), a = pick([4, 5, 8, 10]), b = pick([5, 10, 4]);
      const c = P * (1 + a / 100) * (1 - b / 100);
      return mcq(c, [P * (1 + (a - b) / 100), P, c + 1000], (v) => fmt(v),
        `A town's population is ${fmt(P)}. It grows ${a}% in the first year and falls ${b}% in the second. Find the population after two years.`,
        `${fmt(P)} × ${1 + a / 100} × ${1 - b / 100} = ${fmt(c)}.`, ["Population"]);
    },
    () => {
      const w = pick([55, 60, 65, 70]), total = 1000 * int(5, 30);
      const margin = ((2 * w - 100) * total) / 100;
      return mcq(total, [margin * 2, total / 2, (margin * 100) / w], (v) => `${fmt(v)} votes`,
        `In an election between two candidates, the winner gets ${w}% of the valid votes and wins by ${fmt(margin)} votes. Find the total number of valid votes.`,
        `Margin = ${w}% − ${100 - w}% = ${2 * w - 100}% of total = ${fmt(margin)}. Total = ${fmt(margin)} × 100/${2 * w - 100} = ${fmt(total)}.`, ["Elections"]);
    },
    () => {
      const s = 1000 * int(20, 80), r = pick([20, 25, 30]), f = pick([20, 25, 40, 50]);
      const left = s * (1 - r / 100) * (1 - f / 100);
      return mcq(left, [s * (1 - (r + f) / 100), left + 1000, s * (r / 100)], rupees,
        `Anu earns ₹${fmt(s)} a month. She spends ${r}% on rent and ${f}% of the remainder on food. How much is left?`,
        `After rent: ${fmt(s)} × ${1 - r / 100} = ${fmt(s * (1 - r / 100))}. After food: × ${1 - f / 100} = ${fmt(left)}.`, ["Successive change"]);
    },
  ],
};

// ---------------- Profit and Loss ----------------

const profitLoss: Record<Level, Gen[]> = {
  EASY: [
    () => {
      const cp = 50 * int(4, 60), p = pick([5, 10, 12, 15, 20, 25]);
      const sp = (cp * (100 + p)) / 100;
      return mcq(p, [((sp - cp) / sp) * 100, p + 5, p - 2], pct,
        `An article is bought for ₹${fmt(cp)} and sold for ₹${fmt(sp)}. Find the profit percentage.`,
        `Profit = ${fmt(sp - cp)}. ${fmt(sp - cp)}/${fmt(cp)} × 100 = ${p}%.`, ["Profit %"]);
    },
    () => {
      const cp = 100 * int(2, 50), p = pick([8, 10, 12, 15, 20]);
      const sp = (cp * (100 + p)) / 100;
      return mcq(sp, [cp + p, (cp * (100 - p)) / 100, sp + 100], rupees,
        `CP of a watch is ₹${fmt(cp)}. It is sold at ${p}% profit. Find the selling price.`,
        `SP = ${fmt(cp)} × ${100 + p}/100 = ₹${fmt(sp)}.`, ["Profit %"]);
    },
    () => {
      const mp = 100 * int(5, 40), d = pick([5, 10, 15, 20, 25]);
      const sp = (mp * (100 - d)) / 100;
      return mcq(sp, [mp - d, (mp * d) / 100, sp - 100], rupees,
        `A shirt marked at ₹${fmt(mp)} is sold at a ${d}% discount. Find the selling price.`,
        `SP = ${fmt(mp)} × ${(100 - d) / 100} = ₹${fmt(sp)}.`, ["Discount"]);
    },
    () => {
      const cp = 100 * int(3, 40), l = pick([5, 10, 15, 20]);
      const sp = (cp * (100 - l)) / 100;
      return mcq(l, [((cp - sp) / sp) * 100, l + 5, l * 2], pct,
        `A bicycle bought for ₹${fmt(cp)} is sold for ₹${fmt(sp)}. Find the loss percentage.`,
        `Loss = ${fmt(cp - sp)}. ${fmt(cp - sp)}/${fmt(cp)} × 100 = ${l}%.`, ["Loss %"]);
    },
  ],
  INTERMEDIATE: [
    () => {
      const m = pick([20, 25, 30, 40, 50]), d = pick([10, 15, 20, 25]);
      const c = ((1 + m / 100) * (1 - d / 100) - 1) * 100;
      const r = (v: number) => (v >= 0 ? `${fmt(v)}% profit` : `${fmt(-v)}% loss`);
      return mcq(c, [m - d, c + 5, c - 5], r,
        `A trader marks goods ${m}% above cost and gives a ${d}% discount. Find his profit or loss percentage.`,
        `SP/CP = ${1 + m / 100} × ${1 - d / 100} = ${fmt((1 + m / 100) * (1 - d / 100))}, i.e. ${r(c)}.`, ["Mark-up and discount"]);
    },
    () => {
      const cp = 100 * int(5, 30), l = pick([5, 10, 15]), g = pick([5, 10, 15, 20]);
      const sp1 = (cp * (100 - l)) / 100, sp2 = (cp * (100 + g)) / 100;
      return mcq(sp2, [sp1 * (1 + g / 100), cp, sp2 + 50], rupees,
        `By selling an article for ₹${fmt(sp1)} a man loses ${l}%. At what price should he sell it to gain ${g}%?`,
        `CP = ${fmt(sp1)} × 100/${100 - l} = ${fmt(cp)}. Required SP = ${fmt(cp)} × ${(100 + g) / 100} = ₹${fmt(sp2)}.`, ["Profit %"]);
    },
    () => {
      const a = pick([10, 15, 20, 25, 30]), b = pick([5, 10, 15, 20]);
      const c = a + b - (a * b) / 100;
      return mcq(c, [a + b, c - 2, c + 3], pct,
        `Find the single discount equivalent to successive discounts of ${a}% and ${b}%.`,
        `a + b − ab/100 = ${a} + ${b} − ${fmt((a * b) / 100)} = ${fmt(c)}%.`, ["Discount"]);
    },
    () => {
      const p = pick([10, 20, 25, 50]);
      const c = (p / (100 - p)) * 100;
      return mcq(c, [p, (p / (100 + p)) * 100, c + 5], pct,
        `A shopkeeper's profit is ${p}% of the selling price. What is his profit as a percentage of cost price?`,
        `Let SP = 100, profit = ${p}, CP = ${100 - p}. Profit % on CP = ${p}/${100 - p} × 100 = ${fmt(c)}%.`, ["Profit %"]);
    },
  ],
  HARD: [
    () => {
      const fw = pick([800, 850, 900, 950, 960]);
      const c = ((1000 - fw) / fw) * 100;
      return mcq(c, [(1000 - fw) / 10, c + 2, c - 2], pct,
        `A dealer claims to sell at cost price but uses a ${fw} g weight for 1 kg. Find his gain percentage.`,
        `Gain % = (1000 − ${fw})/${fw} × 100 = ${fmt(c)}%.`, ["Dishonest dealer"]);
    },
    () => {
      const x = pick([5, 10, 12, 15, 20, 25]), sp = 100 * int(10, 99);
      const c = (x * x) / 100;
      return mcq(c, [0, x / 10, c * 2], (v) => `${fmt(v)}% loss`,
        `Two phones are each sold for ₹${fmt(sp)}. One is sold at ${x}% profit and the other at ${x}% loss. Find the overall loss percentage.`,
        `Same SP with equal % gain and loss always gives a loss of x²/100 = ${fmt(c)}%.`, ["Two articles"]);
    },
    () => {
      const mp = 1000 * int(2, 10), a = pick([10, 20]), b = pick([10, 5]), p = pick([20, 25, 50]);
      const sp = mp * (1 - a / 100) * (1 - b / 100);
      const cp = sp / (1 + p / 100);
      return mcq(cp, [sp * (1 - p / 100), sp, cp + 200], rupees,
        `On a marked price of ₹${fmt(mp)}, successive discounts of ${a}% and ${b}% are given and the trader still gains ${p}%. Find the cost price.`,
        `SP = ${fmt(mp)} × ${1 - a / 100} × ${1 - b / 100} = ${fmt(sp)}. CP = ${fmt(sp)} ÷ ${1 + p / 100} = ₹${fmt(cp)}.`, ["Mark-up and discount"]);
    },
    () => {
      const buyN = pick([10, 12, 15, 20]), buyP = pick([100, 120, 150]), sellN = pick([8, 10, 12]), sellP = pick([100, 120, 150]);
      const cp1 = buyP / buyN, sp1 = sellP / sellN;
      const c = ((sp1 - cp1) / cp1) * 100;
      if (c <= 0) return profitLoss.HARD[0]();
      return mcq(c, [((sp1 - cp1) / sp1) * 100, c + 5, c / 2], (v) => `${fmt(v)}% profit`,
        `A vendor buys ${buyN} pens for ₹${buyP} and sells ${sellN} pens for ₹${sellP}. Find his profit percentage.`,
        `CP per pen = ${fmt(cp1)}, SP per pen = ${fmt(sp1)}. Profit % = ${fmt(sp1 - cp1)}/${fmt(cp1)} × 100 = ${fmt(c)}%.`, ["Profit %"]);
    },
  ],
};

// ---------------- Simple Interest ----------------

const simpleInterest: Record<Level, Gen[]> = {
  EASY: [
    () => {
      const P = 1000 * int(2, 50), r = pick([4, 5, 6, 7.5, 8, 10, 12]), t = int(2, 6);
      const si = (P * r * t) / 100;
      return mcq(si, [P + si, (P * r) / 100, si * 2], rupees,
        `Find the simple interest on ₹${fmt(P)} at ${r}% per annum for ${t} years.`,
        `SI = PRT/100 = ${fmt(P)} × ${r} × ${t}/100 = ₹${fmt(si)}.`, ["Basic SI"]);
    },
    () => {
      const P = 500 * int(4, 40), r = pick([5, 6, 8, 10]), t = int(2, 5);
      const A = P + (P * r * t) / 100;
      return mcq(A, [(P * r * t) / 100, A + P / 10, P * (1 + r / 100) ** t], rupees,
        `What amount will ₹${fmt(P)} become in ${t} years at ${r}% simple interest per annum?`,
        `SI = ${fmt((P * r * t) / 100)}. Amount = ${fmt(P)} + ${fmt((P * r * t) / 100)} = ₹${fmt(A)}.`, ["Amount"]);
    },
    () => {
      const P = 1000 * int(2, 20), r = pick([4, 5, 6, 8, 10, 12]), t = int(2, 5);
      const si = (P * r * t) / 100;
      return mcq(r, [r + 2, r * t, (si / P) * 100], pct,
        `At what rate of simple interest will ₹${fmt(P)} earn ₹${fmt(si)} in ${t} years?`,
        `R = 100 × SI/(P × T) = 100 × ${fmt(si)}/(${fmt(P)} × ${t}) = ${r}%.`, ["Rate"]);
    },
  ],
  INTERMEDIATE: [
    () => {
      const P = 1000 * int(3, 12), yearly = 100 * int(3, 9), t1 = int(2, 3), t2 = t1 + 2;
      const a1 = P + yearly * t1, a2 = P + yearly * t2;
      return mcq(P, [a1 - yearly, a2 - a1, P + yearly], rupees,
        `A sum amounts to ₹${fmt(a1)} in ${t1} years and ₹${fmt(a2)} in ${t2} years at simple interest. Find the sum.`,
        `Interest for 2 years = ${fmt(a2 - a1)}, so ${fmt(yearly)} per year. Principal = ${fmt(a1)} − ${t1} × ${fmt(yearly)} = ₹${fmt(P)}.`, ["Principal"]);
    },
    () => {
      const P = 1000 * int(4, 20), r = pick([5, 8, 10, 12.5]), t = int(2, 8);
      const si = (P * r * t) / 100;
      return mcq(t, [t + 1, t - 1, t * 2], unit("years"),
        `In how many years will ₹${fmt(P)} earn ₹${fmt(si)} at ${r}% simple interest per annum?`,
        `T = 100 × SI/(P × R) = 100 × ${fmt(si)}/(${fmt(P)} × ${r}) = ${t} years.`, ["Time"]);
    },
    () => {
      const P = 1200 * int(2, 10), r = pick([5, 10, 12, 15]), m = pick([3, 6, 8, 9]);
      const si = (P * r * m) / 1200;
      return mcq(si, [(P * r * m) / 100, si * 2, si + 50], rupees,
        `Find the simple interest on ₹${fmt(P)} at ${r}% per annum for ${m} months.`,
        `T = ${m}/12 year. SI = ${fmt(P)} × ${r} × ${m}/12 ÷ 100 = ₹${fmt(si)}.`, ["Basic SI"], "Convert months to years first.");
    },
  ],
  HARD: [
    () => {
      const T = pick([5, 8, 10, 12.5, 20]), n = pick([3, 4, 5]);
      const c = (n - 1) * T;
      return mcq(c, [n * T, T * 2, c + T], unit("years"),
        `A sum doubles itself in ${T} years at simple interest. In how many years will it become ${n} times itself?`,
        `Doubling means interest of 1 × P takes ${T} years. ${n} times needs ${n - 1} × P interest, so ${n - 1} × ${T} = ${fmt(c)} years.`, ["Multiples of principal"]);
    },
    () => {
      const total = 1000 * int(10, 30), r1 = pick([5, 6, 8]), r2 = pick([10, 12]);
      const x = 1000 * int(2, total / 1000 - 2);
      const I = (x * r1) / 100 + ((total - x) * r2) / 100;
      return mcq(x, [total - x, x + 1000, total / 2], rupees,
        `₹${fmt(total)} is lent in two parts, one at ${r1}% and the other at ${r2}% simple interest. The total yearly interest is ₹${fmt(I)}. Find the part lent at ${r1}%.`,
        `Let x be at ${r1}%. ${r1}x/100 + ${r2}(${fmt(total)} − x)/100 = ${fmt(I)} ⇒ x = ₹${fmt(x)}.`, ["Split sums"]);
    },
    () => {
      const P = 1000 * int(5, 20), r1 = pick([6, 8]), t1 = int(2, 3), r2 = pick([10, 12]), t2 = int(2, 4);
      const si = (P * (r1 * t1 + r2 * t2)) / 100;
      return mcq(si, [(P * (r1 + r2) * (t1 + t2)) / 200, (P * r2 * (t1 + t2)) / 100, si + 500], rupees,
        `₹${fmt(P)} is borrowed at ${r1}% simple interest for the first ${t1} years and ${r2}% for the next ${t2} years. Find the total interest.`,
        `SI = ${fmt(P)} × (${r1} × ${t1} + ${r2} × ${t2})/100 = ₹${fmt(si)}.`, ["Changing rates"]);
    },
  ],
};

export const GENERATED: Record<string, Record<Level, Gen[]>> = {
  "time-speed-and-distance": tsd,
  percentages,
  "profit-and-loss": profitLoss,
  "simple-interest": simpleInterest,
};

export const POOL_SIZE: Record<Level, number> = { EASY: 30, INTERMEDIATE: 40, HARD: 40 };

export function generateBank(slug: string): Record<Level, GenQ[]> {
  R = rng([...slug].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7));
  const g = GENERATED[slug];
  return {
    EASY: collect(g.EASY, POOL_SIZE.EASY),
    INTERMEDIATE: collect(g.INTERMEDIATE, POOL_SIZE.INTERMEDIATE),
    HARD: collect(g.HARD, POOL_SIZE.HARD),
  };
}
