// Independent recomputation of every numeric answer in a chapter's notes (solved examples and practice).
// Key = "examples.easy.0" | "practice.3" | ...; value = the number the answer text must contain.
export type ContentChecks = Record<string, number | string>;
