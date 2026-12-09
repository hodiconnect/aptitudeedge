import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Apply BODMAS (order of operations) without error.",
    "Simplify expressions with fractions, decimals, squares and square roots.",
    "Approximate quickly by rounding to convenient numbers.",
    "Use algebraic identities to simplify numerical expressions.",
  ],
  introduction: `Simplification questions give a long expression and ask for its value. They test speed and accuracy more than ideas.

The order of operations is BODMAS: Brackets, Of, Division, Multiplication, Addition, Subtraction. Division and multiplication have equal priority and are done left to right; so are addition and subtraction. "Of" means multiply and is done before division.

Approximation questions use "≈" and give options far apart. Round each number to a convenient value (for example 49.87 → 50, 1,198 → 1,200), work out the result, and pick the closest option.

Algebraic identities turn hard arithmetic into easy arithmetic: 98 × 102 = (100 − 2)(100 + 2) = 10,000 − 4 = 9,996.`,
  formulae: [
    { name: "Order of operations", formula: "Brackets → Of → Division/Multiplication (left to right) → Addition/Subtraction (left to right)" },
    { name: "Difference of squares", formula: "a² − b² = (a + b)(a − b)" },
    { name: "Square of a sum", formula: "(a + b)² = a² + 2ab + b²" },
    { name: "Percent of", formula: "x% of y = xy/100" },
  ],
  shortcuts: [
    { title: "Squares near 100", body: "97² = (100 − 3)² = 10,000 − 600 + 9 = 9,409." },
    { title: "Multiply by 5, 25, 125", body: "× 5 = × 10 ÷ 2; × 25 = × 100 ÷ 4; × 125 = × 1,000 ÷ 8." },
    { title: "Fraction–percent pairs", body: "1/8 = 12.5%, 1/6 = 16.67%, 1/3 = 33.33%, 3/8 = 37.5%." },
  ],
  memory: [
    { title: "Squares to 30", body: "Learn squares up to 30 and cubes up to 15; they appear in almost every simplification set." },
  ],
  examples: {
    easy: [
      {
        question: "Simplify: 48 ÷ 6 × 2 + 5.",
        understanding: "Division and multiplication left to right, then addition.",
        concept: "BODMAS.",
        method: "48 ÷ 6 first.",
        steps: ["48 ÷ 6 = 8", "8 × 2 = 16", "16 + 5 = 21"],
        answer: "21",
      },
    ],
    intermediate: [
      {
        question: "Find the value of 25% of 480 + 3/4 of 120.",
        understanding: "Two parts, then add.",
        concept: "Percent of, fraction of.",
        method: "Compute each part.",
        steps: ["25% of 480 = 120", "3/4 of 120 = 90", "120 + 90 = 210"],
        answer: "210",
      },
      {
        question: "Compute 98 × 102.",
        understanding: "Numbers symmetric around 100.",
        concept: "(a − b)(a + b) = a² − b².",
        method: "100² − 2².",
        steps: ["10,000 − 4 = 9,996"],
        answer: "9,996",
      },
    ],
    hard: [
      {
        question: "Approximately, 49.89 × 20.12 + 299.7 ÷ 14.98 ≈ ?",
        understanding: "Options are far apart; round.",
        concept: "Approximation.",
        method: "50 × 20 + 300 ÷ 15.",
        steps: ["50 × 20 = 1,000", "300 ÷ 15 = 20", "1,000 + 20 = 1,020"],
        answer: "1,020",
      },
    ],
  },
  mistakes: [
    { mistake: "Doing multiplication before a division that comes first.", fix: "Division and multiplication have equal priority: go left to right." },
    { mistake: "Rounding every number in the same direction.", fix: "Round some up and some down where possible to keep the error small." },
  ],
  strategy: [
    { title: "Check the units digit", body: "When options differ in their last digit, compute only the units digit of the expression." },
  ],
  practice: [
    { question: "Simplify: 18 + 6 × 4 − 10 ÷ 2.", answer: "37" },
    { question: "Compute 103².", answer: "10,609" },
    { question: "Find 15% of 640.", answer: "96" },
  ],
};

export default content;
