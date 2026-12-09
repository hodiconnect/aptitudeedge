import { checkContent } from "./content-checks";
import { CHECKS } from "./index";
import { CONTENT } from "../content/index";

/** Numeric chapters must have a check for every example and practice answer. Verbal chapters are reviewed by faculty. */
export function contentErrors() {
  let errs: string[] = [];
  for (const [slug, c] of Object.entries(CONTENT)) errs = errs.concat(checkContent(slug, c, CHECKS[slug], slug in CHECKS));
  return errs;
}
if (process.argv[1]?.endsWith("run.ts")) {
  const e = contentErrors();
  console.log(e.length ? e.join("\n") : `All worked-example and practice answers in ${Object.keys(CHECKS).length} checked chapters match independent computation.`);
  if (e.length) process.exit(1);
}
