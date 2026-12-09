import { type Topic, mcq, choice, pick, int, fmt, shuffle } from "./core";

const plain = fmt;

// ---------------- Blood relations: answers come from a fixed family tree ----------------
type Person = { id: number; male: boolean; parents: number[]; spouse?: number };
const MALE = ["Arun", "Bala", "Dev", "Hari", "Jose", "Kiran", "Manu", "Nikhil", "Rahul", "Suresh", "Tom", "Vivek"];
const FEMALE = ["Anu", "Bindu", "Devi", "Gita", "Jaya", "Lekha", "Meera", "Nisha", "Priya", "Rani", "Sona", "Uma"];
function family() {
  const g = (male: boolean, parents: number[] = []): Person => ({ id: 0, male, parents });
  const P: Person[] = [g(true), g(false)]; // 0 grandfather, 1 grandmother
  P[0].spouse = 1; P[1].spouse = 0;
  const kids = [g(pick([true, false]), [0, 1]), g(pick([true, false]), [0, 1]), g(pick([true, false]), [0, 1])]; // 2,3,4
  P.push(...kids);
  const s2 = g(!P[2].male), s3 = g(!P[3].male); P.push(s2, s3); // 5 spouse of 2, 6 spouse of 3
  P[2].spouse = 5; P[5].spouse = 2; P[3].spouse = 6; P[6].spouse = 3;
  P.push(g(pick([true, false]), [2, 5]), g(pick([true, false]), [2, 5]), g(pick([true, false]), [3, 6])); // 7,8 children of 2; 9 child of 3
  const m = shuffle(MALE), f = shuffle(FEMALE); let mi = 0, fi = 0;
  const names = P.map((p, i) => { p.id = i; return p.male ? m[mi++] : f[fi++]; });
  return { P, names };
}
type Edge = "up" | "down" | "sib" | "spouse";
function edges(P: Person[], a: number): [number, Edge][] {
  const out: [number, Edge][] = [];
  P[a].parents.forEach((p) => out.push([p, "up"]));
  P.forEach((q) => { if (q.parents.includes(a)) out.push([q.id, "down"]); });
  P.forEach((q) => { if (q.id !== a && q.parents.length && q.parents.join() === P[a].parents.join()) out.push([q.id, "sib"]); });
  if (P[a].spouse !== undefined) out.push([P[a].spouse!, "spouse"]);
  return out;
}
/** Relation of x to y from tree facts (not from the path). */
function relation(P: Person[], x: number, y: number): string | null {
  const X = P[x], Y = P[y], m = X.male;
  const par = (a: number) => P[a].parents;
  const isParent = (a: number, b: number) => par(b).includes(a);
  const sib = (a: number, b: number) => a !== b && par(a).length > 0 && par(a).join() === par(b).join();
  if (isParent(x, y)) return m ? "Father" : "Mother";
  if (isParent(y, x)) return m ? "Son" : "Daughter";
  if (sib(x, y)) return m ? "Brother" : "Sister";
  if (X.spouse === y) return m ? "Husband" : "Wife";
  if (par(y).some((p) => isParent(x, p))) return m ? "Grandfather" : "Grandmother";
  if (par(x).some((p) => isParent(y, p))) return m ? "Grandson" : "Granddaughter";
  if (par(y).some((p) => sib(x, p))) return m ? "Uncle" : "Aunt";
  if (par(x).some((p) => sib(y, p))) return m ? "Nephew" : "Niece";
  if (par(x).some((p) => par(y).some((q) => sib(p, q)))) return "Cousin";
  if (Y.spouse !== undefined && isParent(x, Y.spouse)) return m ? "Father-in-law" : "Mother-in-law";
  if (X.spouse !== undefined && isParent(y, X.spouse)) return m ? "Son-in-law" : "Daughter-in-law";
  if ((Y.spouse !== undefined && sib(x, Y.spouse)) || (X.spouse !== undefined && sib(X.spouse, y))) return m ? "Brother-in-law" : "Sister-in-law";
  if (par(y).some((p) => P[p].spouse !== undefined && sib(x, P[P[p].spouse!].id) && !par(y).includes(x))) return m ? "Uncle" : "Aunt";
  return null;
}
const WORD: Record<Edge, [string, string]> = { up: ["son", "daughter"], down: ["father", "mother"], sib: ["brother", "sister"], spouse: ["husband", "wife"] };
const RELS = ["Father", "Mother", "Son", "Daughter", "Brother", "Sister", "Husband", "Wife", "Grandfather", "Grandmother", "Grandson", "Granddaughter", "Uncle", "Aunt", "Nephew", "Niece", "Cousin", "Father-in-law", "Mother-in-law", "Son-in-law", "Daughter-in-law", "Brother-in-law", "Sister-in-law"];
function bloodQ(len: number) {
  for (let tries = 0; tries < 200; tries++) {
    const { P, names } = family();
    const x = int(0, P.length - 1);
    const dist = new Map([[x, 0]]); const queue = [x]; while (queue.length) { const u = queue.shift()!; for (const [v] of edges(P, u)) if (!dist.has(v)) { dist.set(v, dist.get(u)! + 1); queue.push(v); } }
    const far = [...dist.entries()].filter(([, d]) => d === len).map(([v]) => v); if (!far.length) continue;
    const y = pick(far);
    // walk back from y along a random shortest route (only shortest routes: longer ones make the relation a matter of convention)
    const path = [y]; const kinds: Edge[] = [];
    while (path[0] !== x) { const cur = path[0]; const prev = P.map((q) => q.id).filter((v) => dist.get(v) === dist.get(cur)! - 1 && edges(P, v).some(([w]) => w === cur)); const v = pick(prev); kinds.unshift(edges(P, v).find(([w]) => w === cur)![1]); path.unshift(v); }
    if (kinds.some((k, i) => i && ((k === "up" && kinds[i - 1] === "down") || (k === "down" && kinds[i - 1] === "up")))) continue; // parent-of-child and back is ambiguous
    const rel = relation(P, x, y); if (!rel) continue;
    const st = kinds.map((k, i) => `${names[path[i]]} is the ${WORD[k][P[path[i]].male ? 0 : 1]} of ${names[path[i + 1]]}.`).join(" ");
    const male = P[x].male; const same = RELS.filter((r) => r !== rel && (["Cousin"].includes(r) || isMaleWord(r) === male));
    return { rel, text: `${st} How is ${names[x]} related to ${names[y]}?`, wrong: shuffle(same).slice(0, 3), steps: kinds.map((k, i) => `${names[path[i]]} → ${names[path[i + 1]]}: ${WORD[k][P[path[i]].male ? 0 : 1]}`).join("; ") };
  }
  throw new Error("blood relation generator failed");
}
const isMaleWord = (r: string) => /^(Father|Son|Brother|Husband|Grandfather|Grandson|Uncle|Nephew)/.test(r);
const bloodGen = (len: number) => () => { const q = bloodQ(len); return choice("blood.rel", q.rel, q.wrong, q.text, `${q.steps}. So the answer is ${q.rel.toLowerCase()}.`, ["Family tree"], "Draw the tree and mark genders."); };
export const blood: Topic = { slug: "blood-relations", category: "Logical Reasoning", gens: { EASY: [bloodGen(2)], INTERMEDIATE: [bloodGen(2), bloodGen(3)], HARD: [bloodGen(3)] } };

// ---------------- Ranking and ordering ----------------
const NAMES = ["Ajay", "Binu", "Chitra", "Deepa", "Eldho", "Fathima", "Gokul", "Hima"];
export const ranking: Topic = {
  slug: "ranking-and-ordering",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const k = int(3, 30), m = int(3, 30), name = pick(NAMES);
        return mcq("rank.total", k + m - 1, [k + m, k + m - 2, Math.abs(k - m) + 1], plain, `In a row of students, ${name} is ${k}th from the left and ${m}th from the right. How many students are there in the row?`, `${k} + ${m} − 1 = ${k + m - 1}.`, ["Total from both ends"], "Total = left + right − 1."); },
      () => { const N = int(20, 60), r = int(2, N - 1), name = pick(NAMES);
        return mcq("rank.other_end", N - r + 1, [N - r, N - r + 2, r], plain, `In a class of ${N} students, ${name} ranks ${r}th from the top. What is ${name}'s rank from the bottom?`, `${N} − ${r} + 1 = ${N - r + 1}.`, ["Other end"], "Other end = total − position + 1."); },
    ],
    INTERMEDIATE: [
      () => { const N = int(25, 60), p = int(2, N - 10), q = int(2, N - p - 2), [a, b] = shuffle(NAMES).slice(0, 2); const qL = N - q + 1; if (qL <= p) return ranking.gens.EASY[0](); const between = qL - p - 1;
        return mcq("rank.between", between, [between + 1, between - 1 || between + 2, N - p - q], plain, `In a row of ${N} people, ${a} is ${p}th from the left and ${b} is ${q}th from the right. How many people are there between ${a} and ${b}?`, `${b} is ${N} − ${q} + 1 = ${qL}th from the left. Between = ${qL} − ${p} − 1 = ${between}.`, ["People between"]); },
      () => { const ppl = shuffle(NAMES).slice(0, int(4, 5)); const stm = ppl.slice(0, -1).map((p, i) => (pick([true, false]) ? `${p} is taller than ${ppl[i + 1]}.` : `${ppl[i + 1]} is shorter than ${p}.`)); const ask = pick(["tallest", "shortest"] as const);
        return choice("rank.order", ask === "tallest" ? ppl[0] : ppl[ppl.length - 1], ppl.filter((_, i) => i !== (ask === "tallest" ? 0 : ppl.length - 1)), `${shuffle(stm).join(" ")} Who is the ${ask}?`, `Order from tallest: ${ppl.join(" > ")}.`, ["Ordering"]); },
    ],
    HARD: [
      () => { const ppl = shuffle(NAMES).slice(0, 5); const stm = ppl.slice(0, -1).map((p, i) => (pick([true, false]) ? `${p} scored more than ${ppl[i + 1]}.` : `${ppl[i + 1]} scored less than ${p}.`)); const pos = int(2, 4); const ord = ["", "", "second", "third", "fourth"][pos];
        return choice("rank.kth", ppl[pos - 1], ppl.filter((_, i) => i !== pos - 1), `${shuffle(stm).join(" ")} Who scored the ${ord} highest marks?`, `Order: ${ppl.join(" > ")}. ${ord[0].toUpperCase() + ord.slice(1)} highest = ${ppl[pos - 1]}.`, ["Ordering"]); },
      () => { const k = int(5, 20), m = int(5, 20), shift = int(2, 6), name = pick(NAMES); const N = k + m - 1;
        return mcq("rank.shift", m - shift, [m + shift, k + shift, N - k - shift], plain, `${name} is ${k}th from the left end of a row and ${m}th from the right end. If ${name} moves ${shift} places towards the right, what will be the new position from the right end?`, `Moving right reduces the position from the right by ${shift}: ${m} − ${shift} = ${m - shift}.`, ["Shifting positions"]); },
    ],
  },
};

// ---------------- Venn diagrams ----------------
const PAIRS = [["tea", "coffee"], ["cricket", "football"], ["French", "German"], ["Python", "Java"], ["music", "dance"], ["newspaper A", "newspaper B"]];
export const venn: Topic = {
  slug: "venn-diagrams",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const [x, y] = pick(PAIRS), both = int(3, 20), a = both + int(5, 30), b = both + int(5, 30);
        return mcq("venn.union", a + b - both, [a + b, a + b - 2 * both, a + both], plain, `In a group, ${a} people like ${x}, ${b} like ${y} and ${both} like both. How many like at least one of the two?`, `${a} + ${b} − ${both} = ${a + b - both}.`, ["Two sets"]); },
      () => { const [x, y] = pick(PAIRS), both = int(3, 20), a = both + int(5, 30);
        return mcq("venn.only", a - both, [a, a + both, both], plain, `${a} students study ${x}, and ${both} of them also study ${y}. How many study only ${x}?`, `${a} − ${both} = ${a - both}.`, ["Only one set"]); },
    ],
    INTERMEDIATE: [
      () => { const [x, y] = pick(PAIRS), both = int(5, 20), oa = int(5, 25), ob = int(5, 25), none = int(2, 15), T = both + oa + ob + none;
        return mcq("venn.both", both, [both + none, oa, both + 5], plain, `In a class of ${T}, ${oa + both} like ${x}, ${ob + both} like ${y} and ${none} like neither. How many like both?`, `At least one = ${T} − ${none} = ${T - none}. Both = ${oa + both} + ${ob + both} − ${T - none} = ${both}.`, ["Two sets"]); },
      () => { const [x, y] = pick(PAIRS), both = int(5, 20), oa = int(5, 25), ob = int(5, 25), none = int(2, 15), T = both + oa + ob + none;
        return mcq("venn.neither", none, [none + both, T - oa - ob, none + 5], plain, `Of ${T} people surveyed, ${oa + both} use ${x}, ${ob + both} use ${y} and ${both} use both. How many use neither?`, `At least one = ${oa + both} + ${ob + both} − ${both} = ${T - none}. Neither = ${T} − ${T - none} = ${none}.`, ["Two sets"]); },
    ],
    HARD: [
      () => { const abc = int(2, 8), ab = abc + int(2, 10), bc = abc + int(2, 10), ac = abc + int(2, 10), A = ab + ac - abc + int(5, 20), B = ab + bc - abc + int(5, 20), C = ac + bc - abc + int(5, 20); const U = A + B + C - ab - bc - ac + abc;
        return mcq("venn.three", U, [A + B + C - ab - bc - ac, A + B + C, U + abc], plain, `In a survey, ${A} read paper A, ${B} read paper B and ${C} read paper C; ${ab} read A and B, ${bc} read B and C, ${ac} read A and C, and ${abc} read all three. How many read at least one paper?`, `${A} + ${B} + ${C} − ${ab} − ${bc} − ${ac} + ${abc} = ${U}.`, ["Three sets"]); },
      () => { const abc = int(2, 8), ab = abc + int(2, 10), ac = abc + int(2, 10), onlyA = int(5, 20), A = onlyA + ab + ac - abc;
        return mcq("venn.only_three", onlyA, [A - ab - ac, A - ab, onlyA + abc], plain, `${A} students play chess. Of these, ${ab} also play carrom, ${ac} also play badminton, and ${abc} play all three games. How many play only chess?`, `Only chess = ${A} − ${ab} − ${ac} + ${abc} = ${onlyA}.`, ["Three sets"]); },
    ],
  },
};

// ---------------- Syllogisms: answers from classical rules (solver uses model enumeration) ----------------
type St = { t: "All" | "Some" | "No" | "SomeNot"; a: string; b: string };
const say = (s: St) => (s.t === "All" ? `All ${s.a} are ${s.b}.` : s.t === "Some" ? `Some ${s.a} are ${s.b}.` : s.t === "No" ? `No ${s.a} are ${s.b}.` : `Some ${s.a} are not ${s.b}.`);
const TERMS = [["cats", "dogs", "birds"], ["pens", "books", "bags"], ["roses", "flowers", "plants"], ["cars", "buses", "trucks"], ["doctors", "teachers", "singers"], ["apples", "mangoes", "fruits"], ["chairs", "tables", "desks"], ["rings", "chains", "bangles"]];
function closure(given: St[]) {
  const F = new Map<string, St>(); const key = (s: St) => `${s.t}|${s.a}|${s.b}`; const add = (s: St) => { if (!F.has(key(s))) { F.set(key(s), s); return true; } return false; };
  given.forEach(add);
  for (let changed = true; changed;) {
    changed = false; const fs = [...F.values()];
    for (const s of fs) {
      if (s.t === "All") { changed = add({ t: "Some", a: s.a, b: s.b }) || changed; changed = add({ t: "Some", a: s.b, b: s.a }) || changed; }
      if (s.t === "Some") changed = add({ t: "Some", a: s.b, b: s.a }) || changed;
      if (s.t === "No") { changed = add({ t: "No", a: s.b, b: s.a }) || changed; changed = add({ t: "SomeNot", a: s.a, b: s.b }) || changed; }
      for (const r of fs) {
        if (s.b !== r.a || s.a === r.b) continue;
        if (s.t === "All" && r.t === "All") changed = add({ t: "All", a: s.a, b: r.b }) || changed;
        if (s.t === "Some" && r.t === "All") changed = add({ t: "Some", a: s.a, b: r.b }) || changed;
        if (s.t === "All" && r.t === "No") changed = add({ t: "No", a: s.a, b: r.b }) || changed;
        if (s.t === "Some" && r.t === "No") changed = add({ t: "SomeNot", a: s.a, b: r.b }) || changed;
      }
    }
  }
  return (c: St) => F.has(key(c));
}
const complementary = (x: St, y: St) => x.a === y.a && x.b === y.b && ((x.t === "Some" && y.t === "No") || (x.t === "No" && y.t === "Some") || (x.t === "All" && y.t === "SomeNot") || (x.t === "SomeNot" && y.t === "All"));
export const SYL_ANS = ["Only conclusion I follows", "Only conclusion II follows", "Either I or II follows", "Neither I nor II follows", "Both I and II follow"];
const sylGen = () => {
  const [A, B, C] = shuffle(pick(TERMS)); const types: St["t"][] = ["All", "Some", "No"];
  const s1: St = { t: pick(types), a: A, b: B }, s2: St = { t: pick(types), a: B, b: C };
  if (s1.t === "No" && s2.t === "No") return sylGen();
  const cand = (): St => { const [p, q] = pick([[A, C], [C, A], [A, B], [B, A], [B, C], [C, B]]); return { t: pick(["All", "Some", "No", "SomeNot"] as const), a: p, b: q }; };
  let c1 = cand(), c2 = cand(); if (pick([true, false, false])) { c1 = { t: pick(["Some", "All"] as const), a: A, b: C }; c2 = { t: c1.t === "Some" ? "No" : "SomeNot", a: A, b: C }; }
  if (say(c1) === say(c2)) return sylGen();
  const f = closure([s1, s2]); const i1 = f(c1), i2 = f(c2);
  const ans = i1 && i2 ? 4 : i1 ? 0 : i2 ? 1 : complementary(c1, c2) ? 2 : 3;
  return choice("syl.two", SYL_ANS[ans], SYL_ANS.filter((_, i) => i !== ans).slice(0, 3), `Statements: ${say(s1)} ${say(s2)} Conclusions: I. ${say(c1)} II. ${say(c2)} Which conclusion(s) follow?`, `${i1 ? "I follows" : "I does not definitely follow"}; ${i2 ? "II follows" : "II does not definitely follow"}${ans === 2 ? "; the two form a complementary pair, so one of them must be true" : ""}.`, ["Syllogisms"], "A conclusion follows only if it holds in every possible diagram.");
};
export const syllogisms: Topic = { slug: "syllogisms", category: "Logical Reasoning", gens: { EASY: [sylGen], INTERMEDIATE: [sylGen], HARD: [sylGen] } };

// ---------------- Analogies (number and letter) ----------------
const REL: { f: (n: number) => number; d: string }[] = [
  { f: (n) => n * n, d: "n²" }, { f: (n) => n ** 3, d: "n³" }, { f: (n) => n * n - 1, d: "n² − 1" }, { f: (n) => n * n + 1, d: "n² + 1" },
  { f: (n) => n ** 3 + 1, d: "n³ + 1" }, { f: (n) => n ** 3 - 1, d: "n³ − 1" }, { f: (n) => n * (n + 1), d: "n(n + 1)" }, { f: (n) => n * n + n * 2, d: "n² + 2n" },
];
const LET = (p: number) => String.fromCharCode(64 + p);
export const analogies: Topic = {
  slug: "analogies",
  category: "Logical Reasoning",
  gens: {
    EASY: [() => { const r = pick(REL.slice(0, 2)), a = int(4, 12), c = int(2, 12); if (a === c) return analogies.gens.EASY[0](); return mcq("ana.num", r.f(c), [r.f(c) + 1, r.f(c) - 1, c * a], plain, `${a} : ${r.f(a)} :: ${c} : ?`, `Relation: ${r.d}. ${c} → ${r.f(c)}.`, ["Number analogy"]); }],
    INTERMEDIATE: [
      () => { const r = pick(REL.slice(2, 4).concat(REL.slice(6))), a = int(4, 15), c = int(3, 15); if (a === c) return analogies.gens.INTERMEDIATE[0](); return mcq("ana.num", r.f(c), [c * c, r.f(c) + 2, r.f(c) - 2], plain, `${a} : ${r.f(a)} :: ${c} : ?`, `Relation: ${r.d}. ${c} → ${r.f(c)}.`, ["Number analogy"]); },
      () => { const k = int(2, 6), len = 2, a = int(1, 26 - k - 3), c = int(1, 26 - k - 3), g = int(1, 2); const grp = (p: number, s: number) => LET(p + s) + LET(p + s + g); void len;
        return choice("ana.letters", grp(c, k), [grp(c, k + 1), grp(c, k - 1), LET(c + k) + LET(c + k + g + 1)], `${grp(a, 0)} : ${grp(a, k)} :: ${grp(c, 0)} : ?`, `Each letter moves ${k} places forward. ${grp(c, 0)} → ${grp(c, k)}.`, ["Letter analogy"]); },
    ],
    HARD: [
      () => { const r = pick(REL.slice(4, 6)), a = int(3, 9), c = int(2, 9); if (a === c) return analogies.gens.HARD[0](); return mcq("ana.num", r.f(c), [c ** 3, r.f(c) + 2, r.f(c) - 2], plain, `${a} : ${r.f(a)} :: ${c} : ?`, `Relation: ${r.d}. ${c} → ${r.f(c)}.`, ["Number analogy"]); },
      () => { const k = int(1, 4), a = int(1, 9), c = int(1, 9); const w = (p: number) => LET(p) + LET(27 - p); if (a === c) return analogies.gens.HARD[0]();
        return choice("ana.letters", w(c + k), [LET(c + k) + LET(27 - c), LET(c) + LET(27 - c - k), w(c + k + 1)], `${w(a)} : ${w(a + k)} :: ${w(c)} : ?`, `First letters move +${k}; second letters move −${k} (each pair are opposites). ${w(c)} → ${w(c + k)}.`, ["Letter analogy"]); },
    ],
  },
};

// ---------------- Classification (odd one out, numbers and letter groups) ----------------
const isPrime = (n: number) => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every((d) => n % d);
export const classification: Topic = {
  slug: "classification",
  category: "Logical Reasoning",
  gens: {
    EASY: [
      () => { const ps = shuffle([5, 7, 11, 13, 17, 19, 23, 29, 31]); const base = ps.slice(0, 4).map((p) => p * p); const odd = ps[4] * ps[5]; const all = shuffle([...base, odd]);
        return mcq("cls.num", odd, all.filter((x) => x !== odd).slice(0, 3), plain, `Find the odd one out: ${all.join(", ")}`, `All except ${odd} are perfect squares (${odd} = ${ps[4]} × ${ps[5]}).`, ["Squares"]); },
      () => { const k = pick([7, 11, 13]), ms = shuffle([3, 5, 9, 15, 21, 25, 27, 33, 35, 39]).slice(0, 4); const base = ms.map((m) => k * m); const odd = k * pick([3, 5, 9, 15, 21]) + 2 * int(1, Math.floor((k - 1) / 2)); const all = shuffle([...base, odd]);
        return mcq("cls.num", odd, all.filter((x) => x !== odd).slice(0, 3), plain, `Find the odd one out: ${all.join(", ")}`, `All except ${odd} are multiples of ${k}.`, ["Multiples"]); },
    ],
    INTERMEDIATE: [
      () => { const primes = Array.from({ length: 100 }, (_, i) => i).filter(isPrime).filter((p) => p > 10); const base = shuffle(primes).slice(0, 4); let odd = pick(base) + pick([2, 4, 6]); while (isPrime(odd) || odd % 2 === 0) odd += 2; const all = shuffle([...base, odd]);
        return mcq("cls.num", odd, all.filter((x) => x !== odd).slice(0, 3), plain, `Find the odd one out: ${all.join(", ")}`, `All except ${odd} are prime numbers (${odd} is composite).`, ["Primes"]); },
      () => { const g = int(1, 3); const grp = (p: number, gaps: number[]) => LET(p) + LET(p + gaps[0]) + LET(p + gaps[0] + gaps[1]); const starts = shuffle(Array.from({ length: 18 }, (_, i) => i + 1)).slice(0, 5); const oddGaps = pick([[g, g + 1], [g + 1, g], [g, g + 2]]); const groups = starts.map((s, i) => (i === 4 ? grp(s, oddGaps) : grp(s, [g, g]))); const all = shuffle(groups);
        return choice("cls.letters", groups[4], groups.slice(0, 3), `Find the odd one out: ${all.join(", ")}`, `In every group except ${groups[4]} the letters are ${g} place${g > 1 ? "s" : ""} apart.`, ["Letter groups"]); },
    ],
    HARD: [
      () => { const base = shuffle([27, 125, 343, 1331, 2197, 4913, 6859]).slice(0, 4); const odd = pick([49, 121, 169, 289, 361, 529, 841, 961]); const all = shuffle([...base, odd]);
        return mcq("cls.num", odd, all.filter((x) => x !== odd).slice(0, 3), plain, `Find the odd one out: ${all.join(", ")}`, `All except ${odd} are perfect cubes.`, ["Cubes"]); },
      () => { const pairs = shuffle(Array.from({ length: 12 }, (_, i) => i + 1)).slice(0, 5); const groups = pairs.map((p, i) => (i === 4 ? LET(p) + LET(26 - p) : LET(p) + LET(27 - p))); const all = shuffle(groups);
        return choice("cls.letters", groups[4], groups.slice(0, 3), `Find the odd one out: ${all.join(", ")}`, `In every pair except ${groups[4]}, the two letters are opposites (positions add to 27).`, ["Letter groups"]); },
    ],
  },
};
