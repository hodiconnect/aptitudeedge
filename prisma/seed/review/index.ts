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

export const REVIEW_QUESTIONS: Record<string, ReviewQ[]> = {};
