import { type Topic, mcq, choice, pick, int, fmt, shuffle } from "./core";
import { ordinal } from "./q-lr1";

const plain = fmt;
const PEOPLE = ["A", "B", "C", "D", "E", "F", "G", "H"];

// ---------- Linear and circular seating: clues are true facts about a hidden arrangement ----------
type Clue = { text: string; ok: (pos: Map<string, number>) => boolean };
/** Backtracking count of arrangements (seat -> person) consistent with clues; used only to decide when enough clues exist. */
function answers(people: string[], clues: Clue[], ask: (pos: Map<string, number>) => string, circular: boolean) {
  const seen = new Set<string>(); const pos = new Map<string, number>(); const used = new Set<number>(); const nSeats = people.length;
  const rec = (i: number) => {
    if (seen.size > 1) return;
    if (i === people.length) { if (clues.every((c) => c.ok(pos))) seen.add(ask(pos)); return; }
    for (let s = 0; s < nSeats; s++) { if (used.has(s) || (circular && i === 0 && s !== 0)) continue; used.add(s); pos.set(people[i], s); rec(i + 1); used.delete(s); pos.delete(people[i]); }
  };
  rec(0); return seen;
}
function seatingQ(circular: boolean, n: number, maxClues: number) {
  for (let tries = 0; tries < 300; tries++) {
    const people = PEOPLE.slice(0, n); const order = shuffle(people); const seatOf = new Map(order.map((p, i) => [p, i]));
    const right = (s: number, k: number) => (circular ? (((s - k) % n) + n) % n : s + k); // circle: facing centre, right = anticlockwise (lower index)
    const pool: Clue[] = [];
    for (const x of people) for (const y of people) {
      if (x === y) continue; const sx = seatOf.get(x)!, sy = seatOf.get(y)!;
      for (const k of [1, 2]) {
        if (sx === right(sy, k)) pool.push({ text: `${x} sits ${k === 1 ? "immediately" : "second"} to the right of ${y}.`, ok: (p) => p.get(x) === right(p.get(y)!, k) });
        if (sx === right(sy, -k)) pool.push({ text: `${x} sits ${k === 1 ? "immediately" : "second"} to the left of ${y}.`, ok: (p) => p.get(x) === right(p.get(y)!, -k) });
      }
      const gap = circular ? Math.min((sx - sy + n) % n, (sy - sx + n) % n) : Math.abs(sx - sy);
      if (!circular && x < y) pool.push({ text: `Exactly ${gap - 1} ${gap - 1 === 1 ? "person sits" : "people sit"} between ${x} and ${y}.`, ok: (p) => Math.abs(p.get(x)! - p.get(y)!) === gap });
      if (circular && n % 2 === 0 && gap === n / 2 && x < y) pool.push({ text: `${x} sits opposite ${y}.`, ok: (p) => Math.abs(p.get(x)! - p.get(y)!) === n / 2 });
      if (gap > 1 && x < y) pool.push({ text: `${x} is not next to ${y}.`, ok: (p) => { const g = Math.abs(p.get(x)! - p.get(y)!); return circular ? g !== 1 && g !== n - 1 : g !== 1; } });
    }
    if (!circular) for (const x of people) { const s = seatOf.get(x)!; if (s === 0) pool.push({ text: `${x} sits at the left end.`, ok: (p) => p.get(x) === 0 }); if (s === n - 1) pool.push({ text: `${x} sits at the right end.`, ok: (p) => p.get(x) === n - 1 }); }
    const target = pick(people);
    const asks: [string, (p: Map<string, number>) => string][] = circular
      ? [[`Who sits immediately to the right of ${target}?`, (p) => [...p].find(([, s]) => s === right(p.get(target)!, 1))![0]], [`Who sits second to the left of ${target}?`, (p) => [...p].find(([, s]) => s === right(p.get(target)!, -2))![0]]]
      : [[`Who sits in the middle of the row?`, (p) => [...p].find(([, s]) => s === (n - 1) / 2)?.[0] ?? "-"], [`Who sits at the right end?`, (p) => [...p].find(([, s]) => s === n - 1)![0]], [`Who sits immediately to the left of ${target}?`, (p) => [...p].find(([, s]) => s === right(p.get(target)!, -1))?.[0] ?? "Nobody"]];
    const [askText, ask] = pick(asks.filter(([t]) => n % 2 === 1 || !/middle/.test(t)));
    const truth = ask(seatOf); if (truth === "-" ) continue;
    // never give the asked relation away in a single clue
    const giveaway = (c: Clue) => (askText.includes(target) && c.text.includes(target) && /immediately|second/.test(c.text)) || (/right end/.test(askText) && /right end/.test(c.text));
    const clues: Clue[] = []; const deck = shuffle(pool.filter((c) => !giveaway(c)));
    while (clues.length < maxClues && deck.length) { clues.push(deck.pop()!); if (clues.length >= 3 && answers(order.slice().sort(), clues, ask, circular).size === 1) break; }
    if (clues.length < 3 || answers(order.slice().sort(), clues, ask, circular).size !== 1) continue;
    const setup = circular ? `${people.join(", ")} sit around a circular table facing the centre.` : `${people.join(", ")} sit in a row facing north.`;
    return { text: `${setup} ${clues.map((c) => c.text).join(" ")} ${askText}`, ans: truth, others: people.filter((p) => p !== truth && !(askText.includes(` ${p}?`))), expl: `The clues fix the answer: ${circular ? "going clockwise from " + order[0] : "left to right"}, the arrangement ${circular ? "can be" : "is"} ${order.join(", ")}.` };
  }
  throw new Error("seating generator failed");
}
const seatGen = (circular: boolean, n: number, maxClues: number) => () => { const q = seatingQ(circular, n, maxClues); return choice(circular ? "seat.circle" : "seat.row", q.ans, shuffle(q.others).concat(["Nobody"]).slice(0, 3), q.text, q.expl, [circular ? "Circular seating" : "Linear seating"], circular ? "Facing the centre, a person's right is anticlockwise." : "Facing north, a person's right is your right."); };
export const seating: Topic = { slug: "seating-arrangements", category: "Logical Reasoning", gens: { EASY: [seatGen(false, 5, 5)], INTERMEDIATE: [seatGen(false, 6, 6), seatGen(true, 5, 5)], HARD: [seatGen(false, 7, 8), seatGen(true, 6, 7), seatGen(true, 7, 8)] } };

// ---------- Floor puzzles ----------
const NAMES = ["Anil", "Beena", "Chandra", "Dinesh", "Esha", "Farhan", "Geeta"];
function floorQ(n: number, maxClues: number) {
  for (let tries = 0; tries < 300; tries++) {
    const ppl = NAMES.slice(0, n); const order = shuffle(ppl); const fl = new Map(order.map((p, i) => [p, i + 1]));
    const pool: Clue[] = [];
    for (const x of ppl) { const f = fl.get(x)!; pool.push({ text: `${x} lives on floor ${f}.`, ok: (p) => p.get(x) === f }); pool.push({ text: `${x} lives on an ${f % 2 ? "odd" : "even"}-numbered floor.`, ok: (p) => p.get(x)! % 2 === f % 2 }); if (f === n) pool.push({ text: `${x} lives on the top floor.`, ok: (p) => p.get(x) === n }); }
    for (const x of ppl) for (const y of ppl) { if (x === y) continue; const d = fl.get(x)! - fl.get(y)!;
      if (d === 1) pool.push({ text: `${x} lives immediately above ${y}.`, ok: (p) => p.get(x)! - p.get(y)! === 1 });
      if (d > 1) pool.push({ text: `${x} lives above ${y}.`, ok: (p) => p.get(x)! > p.get(y)! });
      if (d === 2) pool.push({ text: `${x} lives two floors above ${y}.`, ok: (p) => p.get(x)! - p.get(y)! === 2 }); }
    const target = pick(ppl), floor = int(1, n);
    const asks: [string, (p: Map<string, number>) => string][] = [[`Who lives on floor ${floor}?`, (p) => [...p].find(([, f]) => f === floor)![0]], [`On which floor does ${target} live?`, (p) => `Floor ${p.get(target)}`]];
    const [askText, ask] = pick(asks);
    const clues: Clue[] = []; const deck = shuffle(pool.filter((c) => !c.text.endsWith(`floor ${floor}.`) && !c.text.startsWith(`${target} lives on floor`)));
    const count = () => { const seen = new Set<string>(); for (const perm of permsOf(ppl)) { const m = new Map(perm.map((p, i) => [p, i + 1])); if (clues.every((c) => c.ok(m))) seen.add(ask(m)); if (seen.size > 1) break; } return seen.size; };
    while (clues.length < maxClues && deck.length) { clues.push(deck.pop()!); if (count() === 1) break; }
    if (count() !== 1 || clues.length < 2) continue;
    const truth = ask(fl);
    const others = /Floor/.test(truth) ? Array.from({ length: n }, (_, i) => `Floor ${i + 1}`).filter((f) => f !== truth) : ppl.filter((p) => p !== truth);
    return { text: `${n} people ${ppl.join(", ")} live on different floors of a ${n}-storey building (floor 1 is the lowest). ${clues.map((c) => c.text).join(" ")} ${askText}`, truth, others, expl: `From the bottom: ${order.map((p, i) => `${i + 1}: ${p}`).join(", ")}.` };
  }
  throw new Error("floor generator failed");
}
function permsOf<T>(xs: T[]): T[][] { if (xs.length <= 1) return [xs]; return xs.flatMap((x, i) => permsOf([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); }
const floorGen = (n: number, maxClues: number) => () => { const q = floorQ(n, maxClues); return choice("puz.floor", q.truth, shuffle(q.others).slice(0, 3), q.text, q.expl, ["Floor puzzles"], "Place direct clues first, then relative clues."); };
export const puzzles: Topic = { slug: "puzzles", category: "Logical Reasoning", gens: { EASY: [floorGen(4, 4)], INTERMEDIATE: [floorGen(5, 5)], HARD: [floorGen(6, 7)] } };

// ---------- Data sufficiency (answer by linear algebra; solver brute-forces integer pairs) ----------
export const DS = ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are sufficient, but neither alone", "Each statement alone is sufficient", "Even both statements together are not sufficient"];
type Eq = { a: number; b: number; c: number; text: string };
function eqFor(x: number, y: number): Eq[] {
  return [
    { a: 1, b: 1, c: x + y, text: `x + y = ${x + y}` }, { a: 1, b: -1, c: x - y, text: `x − y = ${x - y}` }, { a: 2, b: 0, c: 2 * x, text: `2x = ${2 * x}` },
    { a: 0, b: 1, c: y, text: `y = ${y}` }, { a: 3, b: 0, c: 3 * x - 4, text: `3x − 4 = ${3 * x - 4}` }, { a: 1, b: 2, c: x + 2 * y, text: `x + 2y = ${x + 2 * y}` },
  ];
}
const dsGen = () => {
  const y = int(2, 20), x = y + int(1, 20); const eqs = eqFor(x, y); const e1 = pick(eqs); let e2 = pick(eqs);
  if (pick([true, false, false, false])) { const k = int(2, 4); e2 = { a: k * e1.a, b: k * e1.b, c: k * e1.c, text: `${k}x ${e1.b === 0 ? "" : e1.b * k > 0 ? `+ ${e1.b * k === 1 ? "" : e1.b * k}y ` : `− ${Math.abs(e1.b * k)}y `}= ${k * e1.c}`.replace(/\s+/g, " ") }; if (e1.a !== 1) return dsGen(); }
  if (e1.text === e2.text) return dsGen();
  const alone = (e: Eq) => e.a !== 0 && e.b === 0;
  const det = e1.a * e2.b - e2.a * e1.b;
  const ans = alone(e1) && alone(e2) ? 3 : alone(e1) ? 0 : alone(e2) ? 1 : det !== 0 ? 2 : 4;
  return choice("ds.linear", DS[ans], shuffle(DS.filter((_, i) => i !== ans)).slice(0, 3), `x and y are positive integers. What is the value of x? I. ${e1.text}  II. ${e2.text}`, `${alone(e1) ? "I alone fixes x." : "I alone leaves x open."} ${alone(e2) ? "II alone fixes x." : "II alone leaves x open."}${ans === 2 ? " Together they are two independent equations." : ans === 4 ? " Together they are the same equation." : ""}`, ["Data sufficiency"], "Check I alone, II alone, then both.");
};
export const dataSufficiency: Topic = { slug: "data-sufficiency", category: "Logical Reasoning", gens: { EASY: [dsGen], INTERMEDIATE: [dsGen], HARD: [dsGen] } };

// ---------- Logical sequences: dictionary order ----------
const GROUPS = [["PLAN", "PLANE", "PLANK", "PLANT", "PLANET", "PLANNER"], ["CAR", "CARD", "CARE", "CART", "CARGO", "CARPET", "CARROT"], ["STAR", "START", "STARE", "STARK", "STARCH", "STARLING"], ["TRAIN", "TRAINER", "TRAIT", "TRAP", "TRACK", "TRADE"], ["COMPUTE", "COMPUTER", "COMPANY", "COMPARE", "COMPASS", "COMPILE"], ["BRAIN", "BRAKE", "BRANCH", "BRAND", "BRASS", "BRAVE"], ["PRINT", "PRINCE", "PRISM", "PRIZE", "PRIME", "PRIOR"], ["MARK", "MARKET", "MARBLE", "MARCH", "MARGIN", "MARINE"]];
const wordSet = (k: number) => shuffle(pick(GROUPS)).slice(0, k);
const RANDOM_WORDS = ["MANGO", "APPLE", "BANANA", "CHERRY", "GRAPE", "LEMON", "MELON", "PEACH", "GUAVA", "PAPAYA", "ORANGE", "LITCHI", "BERRY", "OLIVE", "DATES"];
export const logicalSequences: Topic = {
  slug: "logical-sequences",
  category: "Logical Reasoning",
  gens: {
    EASY: [() => { const ws = shuffle(RANDOM_WORDS).slice(0, 4); const sorted = [...ws].sort(); const first = pick([true, false]);
      return choice("seq.dict_pos", first ? sorted[0] : sorted[3], ws.filter((w) => w !== (first ? sorted[0] : sorted[3])), `When the words ${ws.join(", ")} are arranged in dictionary order, which word comes ${first ? "first" : "last"}?`, `Dictionary order: ${sorted.join(", ")}.`, ["Dictionary order"]); }],
    INTERMEDIATE: [() => { const ws = wordSet(4); const sorted = [...ws].sort(); const k = int(2, 3);
      return choice("seq.dict_pos", sorted[k - 1], ws.filter((w) => w !== sorted[k - 1]), `When the words ${ws.join(", ")} are arranged in dictionary order, which word comes ${ordinal(k)}?`, `Dictionary order: ${sorted.join(", ")}.`, ["Dictionary order"], "A word that is the start of another comes first."); }],
    HARD: [() => { const ws = wordSet(5); const sorted = [...ws].sort(); const seq = sorted.map((w) => ws.indexOf(w) + 1).join(", "); const fake = () => shuffle([1, 2, 3, 4, 5]).join(", ");
      return choice("seq.dict_order", seq, [], `Arrange the words in dictionary order: ${ws.map((w, i) => `${i + 1}. ${w}`).join("  ")}`, `Dictionary order: ${sorted.join(", ")} → ${seq}.`, ["Dictionary order"], undefined, fake); }],
  },
};

// ---------- Non-verbal reasoning (text-describable figures) ----------
const EIGHT = ["North", "North-East", "East", "South-East", "South", "South-West", "West", "North-West"];
const C2 = (k: number) => (k * (k - 1)) / 2;
export const nonVerbal: Topic = {
  slug: "non-verbal-reasoning",
  category: "Logical Reasoning",
  gens: {
    EASY: [() => { const s = int(0, 7), step = pick([45, 90, 135]), cw = pick([true, false]), k = int(2, 5); const i = (((s + (cw ? 1 : -1) * (step / 45) * k) % 8) + 8) % 8;
      return choice("nv.arrow", EIGHT[i], [EIGHT[(i + 2) % 8], EIGHT[(i + 4) % 8], EIGHT[(i + 6) % 8]], `An arrow points ${EIGHT[s]}. In each step of a figure series it rotates ${step}° ${cw ? "clockwise" : "anticlockwise"}. Which way does it point after ${k} steps?`, `Total rotation = ${step * k}° ${cw ? "clockwise" : "anticlockwise"} → ${EIGHT[i]}.`, ["Rotation"], undefined, () => pick(EIGHT)); }],
    INTERMEDIATE: [
      () => nonVerbal.gens.EASY[0](),
      () => { const k = int(1, 8); return mcq("nv.triangles", C2(k + 2), [k + 2, 2 * (k + 1), C2(k + 2) + 1], plain, `In a triangle, ${k} straight line${k > 1 ? "s are" : " is"} drawn from the top vertex to the base. How many triangles are there in the figure?`, `There are ${k + 2} lines from the top vertex (including the two sides); every pair forms a triangle: ${k + 2}C2 = ${C2(k + 2)}.`, ["Counting figures"]); },
      () => { const n = int(2, 6), tot = Array.from({ length: n }, (_, i) => (i + 1) ** 2).reduce((a, b) => a + b, 0); return mcq("nv.squares", tot, [n * n, tot + n, 2 * n * n], plain, `How many squares are there in a ${n} × ${n} grid of unit squares?`, `Sum of squares 1² + … + ${n}² = ${tot}.`, ["Counting figures"]); },
    ],
    HARD: [
      () => { const m = int(2, 5), n = int(2, 6), tot = C2(m + 1) * C2(n + 1); return mcq("nv.rectangles", tot, [m * n, tot - m * n, C2(m + 1) + C2(n + 1)], plain, `How many rectangles (including squares) are there in a grid of ${m} rows and ${n} columns of unit squares?`, `Choose 2 of ${m + 1} horizontal and 2 of ${n + 1} vertical lines: ${C2(m + 1)} × ${C2(n + 1)} = ${tot}.`, ["Counting figures"]); },
      () => { const s = int(0, 7), a = pick([45, 90]), b = pick([90, 135]), k = int(2, 4); let d = s; for (let i = 0; i < k; i++) d = (d + (i % 2 === 0 ? a : -b) / 45 + 16) % 8;
        return choice("nv.alt_arrow", EIGHT[d], [EIGHT[(d + 1) % 8], EIGHT[(d + 4) % 8], EIGHT[(d + 7) % 8]], `An arrow points ${EIGHT[s]}. In a figure series it rotates alternately ${a}° clockwise and ${b}° anticlockwise, starting with the clockwise turn. Which way does it point after ${k} steps?`, `Apply the turns in order: the arrow ends pointing ${EIGHT[d]}.`, ["Rotation"], undefined, () => pick(EIGHT)); },
    ],
  },
};
