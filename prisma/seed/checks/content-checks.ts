import type { ChapterContent } from "../../../src/lib/content-types";
import type { ContentChecks } from "./types";
import { fmt } from "../bank/core";

/** Every example / practice answer must have a check, and the answer text must contain the checked value. */
export function checkContent(slug: string, c: ChapterContent, checks: ContentChecks | undefined, requireAll: boolean) {
  const errors: string[] = [];
  const items: [string, string][] = [];
  (["easy", "intermediate", "hard"] as const).forEach((l) => c.examples[l].forEach((e, i) => items.push([`examples.${l}.${i}`, e.answer])));
  c.practice.forEach((p, i) => items.push([`practice.${i}`, p.answer]));
  for (const [key, answer] of items) {
    const v = checks?.[key];
    if (v === undefined) { if (requireAll) errors.push(`${slug} ${key}: no independent check`); continue; }
    const want = typeof v === "number" ? fmt(v) : v;
    const normalised = answer.replace(/(\d),(?=\d)/g, "$1");
    const wantN = want.replace(/(\d),(?=\d)/g, "$1");
    if (!normalised.includes(wantN)) errors.push(`${slug} ${key}: answer "${answer}" does not contain independently computed "${want}"`);
  }
  return errors;
}
