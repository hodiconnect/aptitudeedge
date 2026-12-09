import { collect, reseed, type GenQ, type Level, type Topic } from "./core";
import { TOPICS, SOLVERS } from "./index";

export const POOL: Record<Level, number> = { EASY: 30, INTERMEDIATE: 40, HARD: 40 };
export type Rejection = { slug: string; level: Level; kind: string; text: string; reason: string };

/** Canonical value of an option, so that "8 : 2" and "4 : 1", or "2/4" and "1/2", count as the same answer. */
export function canonical(o: string): string {
  const t = o.trim(); let m;
  if ((m = t.match(/^(-?[\d,]+(?:\.\d+)?) : ([\d,]+(?:\.\d+)?)$/))) return `ratio:${+(Number(m[1].replace(/,/g, "")) / Number(m[2].replace(/,/g, ""))).toFixed(9)}`;
  if ((m = t.match(/^(?:(\d+) )?(\d+)\/(\d+)(.*)$/))) return `num:${+((m[1] ? Number(m[1]) : 0) + Number(m[2]) / Number(m[3])).toFixed(9)}|${m[4].trim()}`;
  if ((m = t.match(/^(₹?)(-?[\d,]+(?:\.\d+)?)(.*)$/))) return `num:${+Number(m[2].replace(/,/g, "")).toFixed(9)}|${m[1]}${m[3].trim()}`;
  return `text:${t}`;
}

/** Second, independent check of one question. Returns a reason when it fails, else null. */
export function check(q: GenQ): string | null {
  const solver = SOLVERS[q.kind];
  if (!solver) return `no independent solver for kind "${q.kind}"`;
  if (q.options.length !== 4 || new Set(q.options).size !== 4) return "needs exactly four different options";
  if (new Set(q.options.map(canonical)).size !== 4) return "two options have the same value written differently";
  if (q.correctIndex < 0 || q.correctIndex >= q.options.length) return "correct index out of range";
  let expected: string;
  try { expected = solver(q.text); } catch (e) { return `solver error: ${(e as Error).message}`; }
  const hits = q.options.map((o, i) => (o === expected ? i : -1)).filter((i) => i >= 0);
  if (hits.length === 0) return `independent answer "${expected}" is not among the options [${q.options.join(" | ")}]`;
  if (hits.length > 1) return `independent answer matches several options`;
  if (hits[0] !== q.correctIndex) return `marked answer "${q.options[q.correctIndex]}" but independent answer is "${expected}"`;
  return null;
}

/** Generates a topic's pool, keeps only questions that pass the independent check. */
export function verifiedBank(topic: Topic) {
  reseed(topic.slug);
  const out = {} as Record<Level, GenQ[]>;
  const rejected: Rejection[] = [];
  for (const level of ["EASY", "INTERMEDIATE", "HARD"] as const) {
    // over-generate so the pool stays full after any rejections
    const raw = collect(topic.gens[level], POOL[level] + 15);
    out[level] = [];
    for (const q of raw) {
      const reason = check(q);
      if (reason) rejected.push({ slug: topic.slug, level, kind: q.kind, text: q.text, reason });
      else if (out[level].length < POOL[level]) out[level].push(q);
    }
  }
  return { bank: out, rejected };
}

// CLI: npx tsx prisma/seed/bank/verify.ts
if (process.argv[1]?.endsWith("verify.ts")) {
  let total = 0, bad = 0;
  for (const t of TOPICS) {
    const { bank, rejected } = verifiedBank(t);
    const counts = (["EASY", "INTERMEDIATE", "HARD"] as const).map((l) => bank[l].length);
    total += counts.reduce((a, b) => a + b, 0) + rejected.length; bad += rejected.length;
    console.log(`${t.slug.padEnd(40)} kept E/I/H = ${counts.join("/")}  rejected ${rejected.length}`);
    for (const r of rejected.slice(0, 5)) console.log(`   ✗ [${r.level}] ${r.kind}: ${r.reason}\n     ${r.text}`);
  }
  console.log(`\nChecked ${total} questions, rejected ${bad}.`);
  // Mutation test: the checker must catch a wrong answer key on every kept question.
  let caught = 0, tried = 0;
  for (const t of TOPICS) {
    const { bank } = verifiedBank(t);
    for (const q of [...bank.EASY, ...bank.INTERMEDIATE, ...bank.HARD]) {
      tried++;
      if (check({ ...q, correctIndex: (q.correctIndex + 1) % q.options.length })) caught++;
    }
  }
  console.log(`Mutation test: a deliberately wrong answer key was caught in ${caught}/${tried} questions.`);
}
