import { VERBAL } from "./verbal";

export type ReviewQ = {
  level: "EASY" | "INTERMEDIATE" | "HARD";
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  shortcut?: string;
  tags: string[];
  category: string;
  shuffle?: boolean;
};

/** Questions that need human verification: seeded as PENDING_REVIEW. */
export const REVIEW_QUESTIONS: Record<string, ReviewQ[]> = { ...VERBAL };
