export type SolvedExample = {
  question: string;
  /** 1. Understanding the question */
  understanding: string;
  /** 2. Identifying the relevant concept */
  concept: string;
  /** 3. Selecting the formula or shortcut */
  method: string;
  /** 4. Step-by-step calculation */
  steps: string[];
  /** 5. Final answer */
  answer: string;
  /** 6. Alternative shortcut wherever applicable */
  alternative?: string;
};

export type ChapterContent = {
  objectives: string[];
  introduction: string; // paragraphs separated by blank lines
  formulae: { name: string; formula: string; note?: string }[];
  shortcuts: { title: string; body: string }[];
  memory: { title: string; body: string }[];
  examples: { easy: SolvedExample[]; intermediate: SolvedExample[]; hard: SolvedExample[] };
  mistakes: { mistake: string; fix: string }[];
  strategy: { title: string; body: string }[];
  practice: { question: string; answer: string; hint?: string }[];
};

export const SECTIONS = [
  { key: "objectives", letter: "A", label: "Learning Objectives" },
  { key: "introduction", letter: "B", label: "Concept Introduction" },
  { key: "formulae", letter: "C", label: "Important Formulae" },
  { key: "shortcuts", letter: "D", label: "Shortcuts and Tricks" },
  { key: "memory", letter: "E", label: "Memory Techniques" },
  { key: "examples", letter: "F", label: "Solved Examples" },
  { key: "mistakes", letter: "G", label: "Common Mistakes" },
  { key: "strategy", letter: "H", label: "Exam Strategy" },
  { key: "practice", letter: "I", label: "Practice Questions" },
] as const;
export type SectionKey = (typeof SECTIONS)[number]["key"];

export const emptyContent = (): ChapterContent => ({
  objectives: [],
  introduction: "",
  formulae: [],
  shortcuts: [],
  memory: [],
  examples: { easy: [], intermediate: [], hard: [] },
  mistakes: [],
  strategy: [],
  practice: [],
});

export const LEVELS = ["EASY", "INTERMEDIATE", "HARD"] as const;
export const LEVEL_LABEL = { EASY: "Easy", INTERMEDIATE: "Intermediate", HARD: "Hard" } as const;
