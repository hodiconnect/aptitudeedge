import type { ChapterContent, SolvedExample } from "../../../src/lib/content-types";
import { collect, reseed, type GenQ, type Topic } from "../bank/core";
import { check } from "../bank/verify";
import { COMPANY_MIX, COMPANY_TOPICS, finalAssessment } from "../bank/q-company";

// Company-pattern and final-assessment notes. Their worked examples and practice questions are drawn
// from the verified generators (with a separate seed from the test bank) and kept only if the
// independent solver agrees; checks/batch12.ts re-solves each one again from its text.
export type NoteKinds = Record<string, { kind: string; text: string }>;

function verifiedSample(topic: Topic, tag: string) {
  reseed(`${topic.slug}#notes-${tag}`);
  const pick = (l: "EASY" | "INTERMEDIATE" | "HARD", n: number) => collect(topic.gens[l], n * 6).filter((q) => !check(q)).slice(0, n);
  return { easy: pick("EASY", 2), intermediate: pick("INTERMEDIATE", 2), hard: pick("HARD", 2), practice: pick("INTERMEDIATE", 5) };
}
const toExample = (q: GenQ): SolvedExample => ({
  question: `${q.text}\nOptions: ${q.options.join(" | ")}`,
  understanding: `Topic: ${q.tags.join(", ")}.`,
  concept: q.tags[0] ?? "Aptitude",
  method: q.shortcut ?? "Apply the standard method for this topic, then match your value with an option.",
  steps: [q.explanation],
  answer: q.options[q.correctIndex],
});

function build(topic: Topic, intro: string, objectives: string[], strategy: { title: string; body: string }[]) {
  const s = verifiedSample(topic, "v1");
  const kinds: NoteKinds = {};
  const ex = (l: "easy" | "intermediate" | "hard") => s[l].map((q, i) => { kinds[`examples.${l}.${i}`] = { kind: q.kind, text: q.text }; return toExample(q); });
  const content: ChapterContent = {
    objectives, introduction: intro,
    formulae: [{ name: "Pace", formula: "Time per question = section time ÷ number of questions", note: "Work out your target pace before the test starts." }],
    shortcuts: [{ title: "Eliminate first", body: "Strike out options that are impossible (wrong units, wrong sign, too large) before calculating." }, { title: "Revisit the chapter notes", body: "Each question here comes from a chapter in Phases 1–5; open that chapter if a method feels unfamiliar." }],
    memory: [{ title: "Read – Plan – Solve – Check", body: "Read the question once fully, plan the method, solve, and check the answer against the question." }],
    examples: { easy: ex("easy"), intermediate: ex("intermediate"), hard: ex("hard") },
    mistakes: [{ mistake: "Spending too long on one question.", fix: "Mark it, move on, and return if time remains." }, { mistake: "Relying on an old pattern.", fix: "Check the latest official notification; recruiters change sections and timings." }],
    strategy,
    practice: s.practice.map((q, i) => { kinds[`practice.${i}`] = { kind: q.kind, text: q.text }; return { question: `${q.text}\nOptions: ${q.options.join(" | ")}`, answer: q.options[q.correctIndex] }; }),
  };
  return { content, kinds };
}

export const COMPANY_NOTES: Record<string, { content: ChapterContent; kinds: NoteKinds }> = {};
COMPANY_MIX.forEach((m, i) => {
  const t = COMPANY_TOPICS[i];
  COMPANY_NOTES[t.slug] = build(t,
    `This chapter gives timed practice in the areas ${m.company} commonly tests in its aptitude round: ${m.focus.join(", ")}.\n\nRecruitment patterns, section names, question counts and timings change from year to year and between hiring tracks. Treat this chapter as practice in the right areas, and always confirm the current pattern from the official notification or the placement cell. Placement admins can edit this chapter to record the latest pattern.\n\nEvery practice and test question in this chapter has been solved twice by independent methods before it was added.`,
    [`Practise the aptitude areas commonly tested by ${m.company}.`, "Build speed with a fixed time per question.", "Identify weak topics and revisit their chapters."],
    [{ title: "Simulate the test", body: "Take the chapter test in one sitting with the timer on, as you would on the day." }, { title: "Know the current pattern", body: `Before the ${m.company} drive, check the official notice for sections, timing and negative marking.` }, { title: "Accuracy first", body: "Placement cut-offs reward correct answers; avoid guessing where there is negative marking." }]);
});

export const FINAL_NOTES = build(finalAssessment,
  "The Final Placement Readiness Assessment brings together every major area of the programme: arithmetic, algebraic reasoning, logical reasoning and data interpretation.\n\nQualification here is the programme's final readiness check. As in every chapter, only the Intermediate or Hard assessment counts towards qualification; Easy is for warm-up.\n\nBefore attempting it, review the chapters where your earlier scores were lowest. Every question in this assessment has been solved twice by independent methods before it was added.",
  ["Demonstrate readiness across Quant, Reasoning and Data Interpretation.", "Manage time across mixed topics.", "Identify any remaining weak areas before placement drives."],
  [{ title: "Two passes", body: "First pass: answer everything you can solve quickly. Second pass: return to marked questions." }, { title: "Watch the clock", body: "Check time at the halfway mark; you should be about halfway through the questions." }]);
