import { type Topic, mcq, choice, pick, int, fmt, shuffle, rand } from "./core";

const plain = fmt;
export const ordinal = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
const LET = (p: number) => String.fromCharCode(64 + p);
const POS = (c: string) => c.charCodeAt(0) - 64;
const terms = (n: number, f: (i: number) => number) => Array.from({ length: n }, (_, i) => f(i));
const seriesQ = (kind: string, xs: number[], next: number, rule: string, tag: string) =>
  mcq(kind, next, [next + (xs[xs.length - 1] - xs[xs.length - 2]), next - 1 === xs[xs.length - 1] ? next + 2 : next - 1, next + 2, 2 * xs[xs.length - 1] - xs[xs.length - 2]], plain, `Find the next term in the series: ${xs.join(", ")}, ?`, `${rule} Next term = ${next}.`, [tag], undefined, true);

export const numberSeries: Topic = {
  slug: "number-series",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const a = int(2, 40), d = int(2, 15), xs = terms(6, (i) => a + i * d); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Each term increases by ${d}.`, "Arithmetic"); },
      () => { const a = int(1, 6), r = pick([2, 3, 4]), xs = terms(5, (i) => a * r ** i); return seriesQ("ser.next", xs.slice(0, 4), xs[4], `Each term is multiplied by ${r}.`, "Geometric"); },
      () => { const k = int(1, 8), c = pick([0, 1, -1, 2]), xs = terms(6, (i) => (i + k) ** 2 + c); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Terms are n² ${c >= 0 ? "+" : "−"} ${Math.abs(c)} for n = ${k}, ${k + 1}, ….`, "Squares"); },
    ],
    INTERMEDIATE: [
      () => { const a = int(1, 9), m = pick([2, 3]), b = pick([-2, -1, 1, 2, 3]); const xs = [a]; for (let i = 0; i < 5; i++) xs.push(xs[i] * m + b); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Each term is × ${m} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}.`, "Mixed operations"); },
      () => { const a = int(2, 30), d = int(1, 6), s = int(1, 4); const xs = [a]; for (let i = 0; i < 5; i++) xs.push(xs[i] + d + i * s); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Differences increase by ${s}: ${xs.slice(1).map((v, i) => v - xs[i]).join(", ")}.`, "Second differences"); },
      () => { const a = int(1, 20), d1 = int(2, 9), b = int(30, 70), d2 = -int(2, 6); const xs = terms(7, (i) => (i % 2 === 0 ? a + (i / 2) * d1 : b + ((i - 1) / 2) * d2)); return seriesQ("ser.next", xs.slice(0, 6), xs[6], `Two alternating series: ${xs.filter((_, i) => i % 2 === 0).join(", ")} (+${d1}) and ${xs.filter((_, i) => i % 2 === 1).join(", ")} (${d2}).`, "Alternating"); },
    ],
    HARD: [
      () => { const a = int(1, 20), k = int(0, 2); const xs = [a]; for (let i = 0; i < 5; i++) xs.push(xs[i] + (i + 1 + k) ** 2); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Differences are consecutive squares: ${xs.slice(1).map((v, i) => v - xs[i]).join(", ")}.`, "Square differences"); },
      () => { const k = int(1, 5), c = pick([0, 1, -1, 2, -2]), xs = terms(6, (i) => (i + k) ** 3 + c); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Terms are n³ ${c >= 0 ? "+" : "−"} ${Math.abs(c)}.`, "Cubes"); },
      () => { const a = int(1, 5), s = int(1, 2); const xs = [a]; for (let i = 0; i < 5; i++) xs.push(xs[i] * (i + s)); return seriesQ("ser.next", xs.slice(0, 5), xs[5], `Multipliers increase: × ${s}, × ${s + 1}, × ${s + 2}, ….`, "Increasing multipliers"); },
      () => { const k = int(1, 6), c = pick([0, 1, 2, -1]), xs = terms(7, (i) => (i + k) ** 2 + c); const i = int(2, 5); const wrong = xs[i] + pick([-3, -2, -1, 1, 2, 3]); const shown = [...xs]; shown[i] = wrong;
        return mcq("ser.wrong", wrong, [xs[i - 1], xs[i + 1], shown[0]], plain, `Find the wrong term in the series: ${shown.join(", ")}`, `Terms should be n² ${c >= 0 ? "+" : "−"} ${Math.abs(c)}: ${xs.join(", ")}. ${wrong} should be ${xs[i]}.`, ["Wrong term"]); },
      () => { const a = int(2, 30), d = int(3, 12), xs = terms(7, (i) => a + i * d * (i + 1) / 2); const i = int(2, 5); const wrong = xs[i] + pick([-2, -1, 1, 2, 3]) ; const shown = [...xs]; shown[i] = wrong;
        return mcq("ser.wrong", wrong, [xs[i + 1], shown[0], shown[6]], plain, `Find the wrong term in the series: ${shown.join(", ")}`, `Differences should be ${d}, ${2 * d}, ${3 * d}, …: correct series ${xs.join(", ")}. ${wrong} should be ${xs[i]}.`, ["Wrong term"]); },
    ],
  },
};

const letterQ = (kind: string, shown: string[], ans: string, rule: string, tag: string, fill: () => string) =>
  choice(kind, ans, [], `Find the next term in the series: ${shown.join(", ")}, ?`, `${rule} Next term = ${ans}.`, [tag], "Write the position of each letter (A = 1 … Z = 26).", fill);
const randLetter = () => LET(int(1, 26));
export const alphabetSeries: Topic = {
  slug: "alphabet-series",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const d = int(2, 5), a = int(1, 26 - 5 * d), xs = terms(5, (i) => a + i * d); const near = () => LET(Math.min(26, Math.max(1, xs[4] + int(-3, 3)))); return letterQ("alpha.next", xs.slice(0, 4).map(LET), LET(xs[4]), `Each letter moves ${d} places forward.`, "Letter jumps", near); },
      () => { const d = int(2, 4), a = int(5 * d + 1, 26), xs = terms(5, (i) => a - i * d); const near = () => LET(Math.min(26, Math.max(1, xs[4] + int(-3, 3)))); return letterQ("alpha.next", xs.slice(0, 4).map(LET), LET(xs[4]), `Each letter moves ${d} places back.`, "Letter jumps", near); },
      () => { const n = int(1, 26), fromRight = pick([true, false]); const ans = fromRight ? 27 - n : n;
        return mcq("alpha.position", ans, [n === 27 - n ? n + 1 : fromRight ? n : 27 - n, ans + 1, ans - 1], plain, `What is the position of the letter ${LET(n)} counted from the ${fromRight ? "right (Z = 1)" : "left (A = 1)"} end of the English alphabet?`, `${LET(n)} is letter ${n} from the left${fromRight ? `, so ${27 - n} from the right` : ""}.`, ["Positions"]); },
    ],
    INTERMEDIATE: [
      () => { const a = int(1, 5), xs = [a]; const s = int(1, 2); for (let i = 0; i < 4; i++) xs.push(xs[i] + s + i); if (xs[4] > 26) return alphabetSeries.gens.EASY[0](); const near = () => LET(Math.min(26, Math.max(1, xs[4] + int(-3, 3)))); return letterQ("alpha.next", xs.slice(0, 4).map(LET), LET(xs[4]), `Jumps grow by one: ${xs.slice(1).map((v, i) => v - xs[i]).join(", ")}.`, "Growing jumps", near); },
      () => { const a = int(1, 8), d = int(1, 3), xs = terms(5, (i) => a + i * d); const grp = (p: number) => LET(p) + LET(27 - p); const fill = () => { const p = int(1, 26); return LET(p) + LET(Math.min(26, Math.max(1, 27 - p + int(-2, 2)))); }; return letterQ("alpha.pairs", xs.slice(0, 4).map(grp), grp(xs[4]), `First letters move +${d}; second letters are their opposites (A↔Z, B↔Y …).`, "Letter groups", fill); },
      () => { const n = int(4, 22), k = int(2, 8), dir = pick(["right", "left"] as const), p = dir === "right" ? n + k : n - k; if (p < 1 || p > 26) return alphabetSeries.gens.EASY[2]();
        return choice("alpha.kth_of_nth", LET(p), [LET(dir === "right" ? Math.max(1, n - k) : Math.min(26, n + k)), LET(n)], `Which letter is ${ordinal(k)} to the ${dir} of the ${ordinal(n)} letter from the left in the English alphabet?`, `${n} ${dir === "right" ? "+" : "−"} ${k} = ${p} → ${LET(p)}.`, ["Positions"], undefined, randLetter); },
    ],
    HARD: [
      () => { const a = int(1, 6), b = int(1, 6), d1 = int(2, 4), d2 = int(1, 3); const g = (i: number) => LET(a + i * d1) + LET(b + i * d2); const fill = () => LET(int(1, 26)) + LET(int(1, 26)); if (a + 4 * d1 > 26 || b + 4 * d2 > 26) return alphabetSeries.gens.INTERMEDIATE[1](); return letterQ("alpha.pairs", [0, 1, 2, 3].map(g), g(4), `First letters move +${d1}, second letters move +${d2}.`, "Letter groups", fill); },
      () => { const a = int(1, 8), b = int(18, 26), d = int(1, 3); const g = (i: number) => LET(a + i * d) + LET(b - i * d) + LET(a + i * d + 1); if (b - 4 * d < 1 || a + 4 * d + 1 > 26) return alphabetSeries.gens.EASY[1](); const fill = () => LET(int(1, 26)) + LET(int(1, 26)) + LET(int(1, 26)); return letterQ("alpha.pairs", [0, 1, 2, 3].map(g), g(4), `Positions 1 and 3 move +${d}; position 2 moves −${d}.`, "Letter groups", fill); },
      () => { const a = int(1, 10), d1 = int(2, 4), b = int(15, 26), d2 = -int(1, 3); const xs = terms(7, (i) => (i % 2 === 0 ? a + (i / 2) * d1 : b + ((i - 1) / 2) * d2)); if (xs.some((x) => x < 1 || x > 26)) return alphabetSeries.gens.HARD[0](); const near = () => LET(Math.min(26, Math.max(1, xs[6] + int(-3, 3)))); return letterQ("alpha.next", xs.slice(0, 6).map(LET), LET(xs[6]), `Alternate letters form two series (+${d1} and ${d2}).`, "Alternating", near); },
    ],
  },
};

const WORDS = ["CAT", "DOG", "BOOK", "PEN", "FISH", "LAMP", "DESK", "TREE", "MILK", "GOLD", "STAR", "MOON", "RAIN", "WIND", "ROAD", "CODE", "DATA", "BYTE", "CHIP", "LOGIC", "TABLE", "CHAIR", "WATER", "LIGHT", "SOUND", "PRINT", "MOUSE", "PLANT", "BRAIN", "TRAIN", "CLOUD", "SMART", "QUICK", "FRESH", "GREEN", "MANGO", "APPLE", "HOUSE", "PAPER"];
const sh = (w: string, k: number) => [...w].map((c) => LET(((POS(c) - 1 + k + 26) % 26) + 1)).join("");
const rev = (w: string) => [...w].reverse().join("");
const opp = (w: string) => [...w].map((c) => LET(27 - POS(c))).join("");
const two = () => { const a = pick(WORDS); let b = pick(WORDS); while (b === a) b = pick(WORDS); return [a, b]; };
export const coding: Topic = {
  slug: "coding-and-decoding",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const [a, b] = two(), k = pick([1, 2, 3, -1, -2]); return choice("code.word", sh(b, k), [sh(b, -k), sh(b, k + 1), rev(sh(b, k))], `If ${a} is coded as ${sh(a, k)}, how is ${b} coded?`, `Each letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? "s" : ""} ${k > 0 ? "forward" : "back"}. ${b} → ${sh(b, k)}.`, ["Letter shift"]); },
      () => { const [a, b] = two(); return choice("code.word", rev(b), [sh(b, 1), rev(sh(b, 1)), b.slice(1) + b[0]], `If ${a} is coded as ${rev(a)}, how is ${b} coded?`, `The word is written backwards. ${b} → ${rev(b)}.`, ["Reversal"]); },
      () => { const [a, b] = two(); const num = (w: string) => [...w].map(POS).join("-"); return choice("code.num", num(b), [[...b].map((c) => POS(c) + 1).join("-"), [...b].map((c) => 27 - POS(c)).join("-"), num(rev(b))], `If ${a} is coded as ${num(a)}, how is ${b} coded?`, `Each letter is replaced by its alphabet position. ${b} → ${num(b)}.`, ["Number codes"]); },
    ],
    INTERMEDIATE: [
      () => { const [a, b] = two(); return choice("code.word", opp(b), [rev(b), sh(b, 13), rev(opp(b))], `If ${a} is coded as ${opp(a)}, how is ${b} coded?`, `Each letter is replaced by its opposite (A↔Z, B↔Y …). ${b} → ${opp(b)}.`, ["Opposite letters"]); },
      () => { const [a, b] = two(), k = pick([1, 2, 3, -1, -2]); const code = (w: string) => rev(sh(w, k)); return choice("code.word", code(b), [sh(b, k), rev(sh(b, -k)), sh(rev(b), k + 1)], `If ${a} is coded as ${code(a)}, how is ${b} coded?`, `Shift each letter ${k > 0 ? "+" : "−"}${Math.abs(k)} and reverse. ${b} → ${code(b)}.`, ["Combined rules"]); },
      () => { const [a, b] = two(); const sum = (w: string) => [...w].reduce((s, c) => s + POS(c), 0); return mcq("code.sum", sum(b), [sum(b) + b.length, sum(b) - 1, sum(a)], plain, `If ${a} is coded as ${sum(a)}, what is the code for ${b}?`, `Code = sum of letter positions. ${[...b].map(POS).join(" + ")} = ${sum(b)}.`, ["Number codes"]); },
    ],
    HARD: [
      () => { const w = pick(WORDS), k = pick([1, 2, 3, -1, -2]); return choice("code.rule", rev(sh(w, k)), [sh(w, k), rev(sh(w, -k)), sh(rev(w), k + (k > 0 ? 1 : -1))], `In a code language, each letter of a word is replaced by the letter ${Math.abs(k)} place${Math.abs(k) > 1 ? "s" : ""} ${k > 0 ? "after" : "before"} it in the alphabet, and the result is written in reverse order. How is ${w} coded?`, `${w} → ${sh(w, k)} → reversed ${rev(sh(w, k))}.`, ["Combined rules"]); },
      () => { const [a, b] = two(); const code = (w: string) => [...w].map((c, i) => LET(((POS(c) - 1 + i + 1) % 26) + 1)).join(""); return choice("code.word", code(b), [sh(b, 1), sh(b, b.length), rev(code(b))], `If ${a} is coded as ${code(a)}, how is ${b} coded?`, `The 1st letter moves +1, the 2nd +2, the 3rd +3, and so on. ${b} → ${code(b)}.`, ["Position-based shifts"]); },
      () => { const [a, b] = two(); return choice("code.decode", b, [rev(b), sh(b, 1), sh(b, -1)], `If ${a} is coded as ${sh(a, 2)}, which word is coded as ${sh(b, 2)}?`, `Each letter was moved 2 places forward; move back 2: ${sh(b, 2)} → ${b}.`, ["Decoding"]); },
    ],
  },
};

const ang = (h: number, m: number) => { const d = Math.abs(30 * h - 5.5 * m); return d > 180 ? 360 - d : d; };
const deg = (n: number) => `${fmt(n)}°`;
const mixed = (num: number, den: number, h: number) => `${Math.floor(num / den)} ${num % den}/${den} minutes past ${h}`;
export const clocks: Topic = {
  slug: "clocks",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const h = int(1, 12), m = pick([0, 0, 30]); const a = ang(h, m);
        return mcq("clk.angle", a, [Math.abs(30 * h - 6 * m) % 360 > 180 ? 360 - (Math.abs(30 * h - 6 * m) % 360) : Math.abs(30 * h - 6 * m) % 360, 360 - a, a + 15], deg, `What is the smaller angle between the hands of a clock at ${h}:${String(m).padStart(2, "0")}?`, `θ = |30 × ${h} − 5.5 × ${m}| = ${fmt(Math.abs(30 * h - 5.5 * m))}°${Math.abs(30 * h - 5.5 * m) > 180 ? `; smaller angle = ${fmt(a)}°` : ""}.`, ["Angles"], "θ = |30h − 5.5m|."); },
      () => { const h = int(1, 11), m = int(1, 11), mm = 60 - m; return choice("clk.mirror", `${12 - h - 1 === 0 ? 12 : 12 - h - 1}:${String(mm).padStart(2, "0")}`, [`${12 - h}:${String(m).padStart(2, "0")}`, `${h}:${String(mm).padStart(2, "0")}`, `${12 - h}:${String(mm).padStart(2, "0")}`], `A clock shows ${h}:${String(m).padStart(2, "0")}. What time does its mirror image (mirror placed vertically on the right) appear to show?`, `Mirror time = 11:60 − ${h}:${String(m).padStart(2, "0")} = ${12 - h - 1 === 0 ? 12 : 12 - h - 1}:${String(mm).padStart(2, "0")}.`, ["Mirror images"], "Subtract from 11:60.", () => `${int(1, 12)}:${String(int(0, 59)).padStart(2, "0")}`); },
    ],
    INTERMEDIATE: [
      () => { const h = int(1, 12), m = pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]); const a = ang(h, m); const raw = Math.abs(30 * h - 6 * m); const naive = raw > 180 ? 360 - raw : raw;
        return mcq("clk.angle", a, [naive === a ? a + 5 : naive, 360 - a, a + 10], deg, `What is the smaller angle between the hands of a clock at ${h}:${String(m).padStart(2, "0")}?`, `θ = |30 × ${h} − 5.5 × ${m}| = ${fmt(Math.abs(30 * h - 5.5 * m))}°${Math.abs(30 * h - 5.5 * m) > 180 ? `; smaller angle = ${fmt(a)}°` : ""}.`, ["Angles"], "θ = |30h − 5.5m|."); },
      () => { const h = int(1, 10); return choice("clk.together", mixed(60 * h, 11, h), [mixed(60 * h + 30 * 2, 11, h), `${5 * h} minutes past ${h}`, mixed(60 * h - 11, 11, h)], `At what time between ${h} and ${h + 1} o'clock are the hands of a clock together?`, `m = 60 × ${h}/11 = ${mixed(60 * h, 11, h)}.`, ["Coinciding hands"], "m = 60h/11."); },
    ],
    HARD: [
      () => { const h = pick([7, 8, 9, 10, 11]), num = 60 * h - 360; return choice("clk.opposite", mixed(num, 11, h), [mixed(60 * h, 11, h), mixed(num + 11 * 3, 11, h), `${5 * h - 30} minutes past ${h}`], `At what time between ${h} and ${h + 1} o'clock are the hands of a clock exactly opposite each other (180° apart)?`, `5.5m − 30 × ${h} = 180 ⇒ m = (${30 * h} − 180)/5.5 = ${mixed(num, 11, h)}.`, ["Opposite hands"]); },
      () => { const g = pick([2, 3, 4, 5, 6]), lose = pick([true, false]), hrs = pick([5, 7, 9, 11]), start = pick([6, 7, 8, 9]); const endH = start + hrs; if (endH === 12) return clocks.gens.HARD[0](); const off = g * hrs; const shown = endH * 60 + (lose ? -off : off); const fmtT = (min: number) => { const H = Math.floor(min / 60) % 12 || 12, M = min % 60; return `${H}:${String(M).padStart(2, "0")} ${Math.floor(min / 60) % 24 < 12 ? "a.m." : "p.m."}`; };
        return choice("clk.gain", fmtT(shown), [fmtT(endH * 60 + (lose ? off : -off)), fmtT(endH * 60), fmtT(shown + (lose ? -g : g))], `A clock ${lose ? "loses" : "gains"} ${g} minutes every hour. It is set right at ${start}:00 a.m. What time will it show when the correct time is ${fmtT(endH * 60)}?`, `In ${hrs} hours it ${lose ? "loses" : "gains"} ${off} minutes, so it shows ${fmtT(shown)}.`, ["Fast and slow clocks"]); },
    ],
  },
};

const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const mlen = (y: number, m: number) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
/** Day number of a date counted from 1 Jan of year y0, using odd-day arithmetic. */
const dayIndex = (y: number, m: number, d: number) => { let n = 0; for (let k = 0; k < m; k++) n += mlen(y, k); return n + d - 1; };
const weekdayFill = () => pick(WD);
/** Real weekday index (0 = Sunday) by counting odd days from 1 January of year 1 (a Monday). */
const realWd = (y: number, m: number, d: number) => { let k = 0; for (let yy = 1; yy < y; yy++) k += isLeap(yy) ? 2 : 1; return (k + dayIndex(y, m, d) + 1) % 7; };
export const calendars: Topic = {
  slug: "calendars",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const w = int(0, 6), n = int(10, 200); return choice("cal.after", WD[(w + n) % 7], [WD[(w + n + 1) % 7], WD[(w + n + 6) % 7], WD[w]], `If today is ${WD[w]}, what day of the week will it be ${n} days from today?`, `${n} = 7 × ${Math.floor(n / 7)} + ${n % 7}. ${WD[w]} + ${n % 7} = ${WD[(w + n) % 7]}.`, ["Odd days"], undefined, weekdayFill); },
      () => { const y = pick([1600, 1700, 1800, 1900, 2000, 2100, 2200, 2400, ...Array.from({ length: 30 }, () => int(1901, 2099))]); return choice("cal.leap", isLeap(y) ? "Yes" : "No", [isLeap(y) ? "No" : "Yes", "Cannot be determined", "Only if it begins on a Monday"], `Is ${y} a leap year?`, `${y % 100 === 0 ? `Century year: must be divisible by 400. ${y} ÷ 400 ${y % 400 === 0 ? "is" : "is not"} exact.` : `${y} ÷ 4 ${y % 4 === 0 ? "is" : "is not"} exact.`} So ${isLeap(y) ? "yes" : "no"}.`, ["Leap years"]); },
    ],
    INTERMEDIATE: [
      () => { const y = int(2001, 2035), w = realWd(y, 0, 1), m = int(1, 11), d = int(1, mlen(y, m)); const idx = dayIndex(y, m, d); return choice("cal.in_year", WD[(w + idx) % 7], [WD[(w + idx + 1) % 7], WD[(w + idx + 6) % 7], WD[(w + idx + 2) % 7]], `If 1 January ${y} was a ${WD[w]}, what day of the week was ${d} ${MONTHS[m]} ${y}?`, `Days elapsed = ${idx}; ${idx} mod 7 = ${idx % 7}. ${WD[w]} + ${idx % 7} = ${WD[(w + idx) % 7]}.`, ["Day of a date"], undefined, weekdayFill); },
      () => { const y = int(2001, 2040), m = pick([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), d = int(1, 28), w = realWd(y, m, d); const crosses = m >= 2 ? isLeap(y + 1) : isLeap(y); const k = crosses ? 2 : 1;
        return choice("cal.next_year", WD[(w + k) % 7], [WD[(w + 3 - k) % 7], WD[w], WD[(w + 6) % 7]], `${d} ${MONTHS[m]} ${y} was a ${WD[w]}. What day of the week was ${d} ${MONTHS[m]} ${y + 1}?`, `The year in between has ${crosses ? "366" : "365"} days → ${k} odd day${k > 1 ? "s" : ""}. ${WD[w]} + ${k} = ${WD[(w + k) % 7]}.`, ["Odd days"], undefined, weekdayFill); },
    ],
    HARD: [
      () => { const y = int(1950, 2040), m = int(0, 11), d = int(1, mlen(y, m)); let n = 0; for (let yy = 1; yy < y; yy++) n += isLeap(yy) ? 2 : 1; n += dayIndex(y, m, d) + 1; const wd = WD[n % 7];
        return choice("cal.date", wd, [WD[(n + 1) % 7], WD[(n + 6) % 7], WD[(n + 3) % 7]], `What day of the week was (or will be) ${d} ${MONTHS[m]} ${y}?`, `Count odd days from 1 January of year 1 (a Monday in the Gregorian count): total odd days ≡ ${n % 7} → ${wd}.`, ["Day of a date"], undefined, weekdayFill); },
      () => { const y = int(2001, 2030), m1 = int(0, 5), m2 = int(m1 + 1, 11), d1 = int(1, 28), d2 = int(1, 28), w = realWd(y, m1, d1); const gap = dayIndex(y, m2, d2) - dayIndex(y, m1, d1);
        return choice("cal.between", WD[(w + gap) % 7], [WD[(w + gap + 1) % 7], WD[(w + gap + 5) % 7], WD[(w + gap + 2) % 7]], `If ${d1} ${MONTHS[m1]} ${y} was a ${WD[w]}, what day of the week was ${d2} ${MONTHS[m2]} ${y}?`, `Days between = ${gap}; ${gap} mod 7 = ${gap % 7}. ${WD[w]} + ${gap % 7} = ${WD[(w + gap) % 7]}.`, ["Day of a date"], undefined, weekdayFill); },
    ],
  },
};

const DIRS = ["North", "East", "South", "West"];
const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]];
const quad = (x: number, y: number) => (y === 0 ? (x > 0 ? "East" : "West") : x === 0 ? (y > 0 ? "North" : "South") : `${y > 0 ? "North" : "South"}-${x > 0 ? "East" : "West"}`);
const QUADS = ["North-East", "North-West", "South-East", "South-West", "North", "South", "East", "West"];
export const directions: Topic = {
  slug: "direction-sense",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const s = int(0, 3), turns = Array.from({ length: int(2, 4) }, () => pick(["right", "left"] as const)); let d = s; for (const t of turns) d = (d + (t === "right" ? 1 : 3)) % 4;
        return choice("dir.facing", DIRS[d], DIRS.filter((x) => x !== DIRS[d]), `A person is facing ${DIRS[s]}. They turn ${turns.join(", then ")}. Which direction are they facing now?`, `Right = 90° clockwise, left = 90° anticlockwise: ${turns.map((t) => t).join(" → ")} ends facing ${DIRS[d]}.`, ["Turns"]); },
      () => { const [a, b, c] = pick(TRIP), first = pick(["north", "south"]), second = pick(["east", "west"]);
        return mcq("dir.dist", c, [a + b, Math.abs(a - b) || c + 1, c + 2], (n) => `${fmt(n)} km`, `A man walks ${a} km ${first} and then ${b} km ${second}. How far is he from the starting point?`, `√(${a}² + ${b}²) = √${c * c} = ${c} km.`, ["Distance"], "Look for 3-4-5 type triples."); },
    ],
    INTERMEDIATE: [
      () => { const s = int(0, 3), d1 = int(2, 12), d2 = int(2, 12), t1 = pick(["left", "right"] as const), d3 = d1; const t2 = t1;
        const vec = [[0, 1], [1, 0], [0, -1], [-1, 0]]; let dd = s, x = 0, y = 0; const mv = (k: number) => { x += vec[dd][0] * k; y += vec[dd][1] * k; }; mv(d1); dd = (dd + (t1 === "right" ? 1 : 3)) % 4; mv(d2); dd = (dd + (t2 === "right" ? 1 : 3)) % 4; mv(d3);
        const ans = `${Math.hypot(x, y)} m ${quad(x, y)}`; const alt = (q: string) => `${Math.hypot(x, y)} m ${q}`;
        return choice("dir.walk", ans, QUADS.filter((q) => q !== quad(x, y)).slice(0, 2).map(alt).concat([`${d1 + d2} m ${quad(x, y)}`]), `Starting at a point, Asha walks ${d1} m ${DIRS[s].toLowerCase()}, turns ${t1} and walks ${d2} m, then turns ${t2} again and walks ${d3} m. How far and in which direction is she from the starting point?`, `Tracking position gives (${x}, ${y}) → ${ans}.`, ["Final position"]); },
      () => { const s = int(0, 3), deg = pick([90, 180, 270, 135, 45]), cw = pick([true, false]); const EIGHT = ["North", "North-East", "East", "South-East", "South", "South-West", "West", "North-West"]; const i = (s * 2 + (cw ? 1 : -1) * (deg / 45) + 16) % 8;
        return choice("dir.rotate", EIGHT[i], [EIGHT[(s * 2 - (cw ? 1 : -1) * (deg / 45) + 16) % 8], EIGHT[(i + 2) % 8], EIGHT[(i + 6) % 8]], `A person facing ${DIRS[s]} turns ${deg}° ${cw ? "clockwise" : "anticlockwise"}. Which direction is the person facing now?`, `${deg}° ${cw ? "clockwise" : "anticlockwise"} from ${DIRS[s]} is ${EIGHT[i]}.`, ["Turns"], undefined, () => pick(EIGHT)); },
    ],
    HARD: [
      () => { const [a, b, c] = pick(TRIP); const p = int(1, 6), q = int(1, 6); const N = a + p, Sx = b + q; // walks N north, Sx east, p south, q west → (b, a)
        const sgnX = pick([1, -1]), sgnY = pick([1, -1]); const ns = sgnY > 0 ? ["north", "south"] : ["south", "north"], ew = sgnX > 0 ? ["east", "west"] : ["west", "east"]; const x = sgnX * b, y = sgnY * a;
        const ans = `${c} km ${quad(x, y)}`;
        return choice("dir.multi", ans, [`${c} km ${quad(-x, y)}`, `${c} km ${quad(x, -y)}`, `${a + b} km ${quad(x, y)}`], `A cyclist rides ${N} km ${ns[0]}, then ${Sx} km ${ew[0]}, then ${p} km ${ns[1]}, and finally ${q} km ${ew[1]}. How far and in which direction is the cyclist from the starting point?`, `Net: ${N} − ${p} = ${a} km ${ns[0]}, ${Sx} − ${q} = ${b} km ${ew[0]}. Distance √(${a}² + ${b}²) = ${c} km, direction ${quad(x, y)}.`, ["Final position"]); },
      () => { const s = int(0, 3); const shadowSide = pick(["morning", "evening"] as const); // sun east in morning → shadow west
        const shadow = shadowSide === "morning" ? 3 : 1; const rel = ((shadow - s) % 4 + 4) % 4; const relName = ["in front of", "to the right of", "behind", "to the left of"][rel];
        return choice("dir.shadow", DIRS[s], DIRS.filter((x) => x !== DIRS[s]), `One ${shadowSide}, just after ${shadowSide === "morning" ? "sunrise" : "before sunset"}, a girl's shadow falls ${relName} her. Which direction is she facing?`, `In the ${shadowSide} the sun is in the ${shadowSide === "morning" ? "East" : "West"}, so shadows fall ${DIRS[shadow]}. A shadow ${relName} her means she faces ${DIRS[s]}.`, ["Shadows"]); },
    ],
  },
};
void shuffle; void rand;
