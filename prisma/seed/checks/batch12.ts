import type { ContentChecks } from "./types";
import { SOLVERS } from "../bank/index";
import { COMPANY_NOTES, FINAL_NOTES, type NoteKinds } from "../content/companies";

// Each company/final example is re-solved from its question text by the independent solver for its kind.
const resolve = (k: NoteKinds): ContentChecks => Object.fromEntries(Object.entries(k).map(([key, { kind, text }]) => [key, SOLVERS[kind](text)]));
export const CHECKS: Record<string, ContentChecks> = {
  ...Object.fromEntries(Object.entries(COMPANY_NOTES).map(([slug, v]) => [slug, resolve(v.kinds)])),
  "final-placement-readiness-assessment": resolve(FINAL_NOTES.kinds),
};
