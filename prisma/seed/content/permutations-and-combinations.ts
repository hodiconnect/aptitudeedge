import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Apply the fundamental counting principle (multiply for AND, add for OR).",
    "Distinguish arrangements (permutations) from selections (combinations).",
    "Count arrangements of words with repeated letters and with restrictions.",
    "Count committee selections with conditions.",
  ],
  introduction: `Counting problems ask "in how many ways". The fundamental principle: if one task can be done in m ways and another in n ways, both together can be done in m × n ways, and either one (but not both) in m + n ways.

A permutation is an arrangement, where order matters. The number of ways to arrange r items out of n distinct items is nPr = n!/(n − r)!. Arranging all n items gives n!.

A combination is a selection, where order does not matter. The number of ways to choose r items from n is nCr = n!/(r!(n − r)!).

If a word has repeated letters, divide by the factorial of each repetition count. MISSISSIPPI has 11 letters with I×4, S×4, P×2, so 11!/(4! 4! 2!) arrangements.

For "together" problems, tie the items into one block, arrange the blocks, then arrange inside the block.`,
  formulae: [
    { name: "Factorial", formula: "n! = n × (n − 1) × … × 1, and 0! = 1" },
    { name: "Permutations", formula: "nPr = n!/(n − r)!" },
    { name: "Combinations", formula: "nCr = n!/(r!(n − r)!)" },
    { name: "Symmetry", formula: "nCr = nC(n − r)" },
    { name: "Repeated items", formula: "n!/(p! q! r! …)" },
    { name: "Circular arrangement", formula: "(n − 1)!" },
  ],
  shortcuts: [
    { title: "Order matters?", body: "Arrange, rank, seat, form a number → permutation. Choose, select, form a team → combination." },
    { title: "Complement", body: "\"At least one\" = total − none." },
  ],
  memory: [
    { title: "P for Position", body: "Permutation cares about Position; Combination is a Crowd (order ignored)." },
    { title: "Small factorials", body: "3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5,040." },
  ],
  examples: {
    easy: [
      {
        question: "In how many ways can 5 people stand in a row?",
        understanding: "Arrange all 5.",
        concept: "n!.",
        method: "5!.",
        steps: ["5 × 4 × 3 × 2 × 1 = 120"],
        answer: "120",
      },
      {
        question: "In how many ways can 3 students be chosen from 8?",
        understanding: "Selection, order does not matter.",
        concept: "nCr.",
        method: "8C3.",
        steps: ["8C3 = (8 × 7 × 6)/(3 × 2 × 1)", "= 336 / 6 = 56"],
        answer: "56",
      },
    ],
    intermediate: [
      {
        question: "How many different arrangements can be made of the letters of the word LEVEL?",
        understanding: "5 letters: L×2, E×2, V×1.",
        concept: "n!/(p! q!).",
        method: "5!/(2! 2!).",
        steps: ["5! = 120", "2! × 2! = 4", "120 / 4 = 30"],
        answer: "30",
      },
      {
        question: "In how many ways can 6 people be seated around a round table?",
        understanding: "Circular arrangement.",
        concept: "(n − 1)!.",
        method: "5!.",
        steps: ["(6 − 1)! = 5! = 120"],
        answer: "120",
      },
    ],
    hard: [
      {
        question: "A committee of 4 is to be formed from 5 men and 4 women so that it has at least one woman. In how many ways can this be done?",
        understanding: "At least one woman.",
        concept: "Total − all-men committees.",
        method: "9C4 − 5C4.",
        steps: ["9C4 = 126", "5C4 = 5", "126 − 5 = 121"],
        answer: "121",
      },
      {
        question: "In how many ways can the letters of the word APPLE be arranged so that the two Ps are always together?",
        understanding: "Tie PP into one block.",
        concept: "Block method.",
        method: "Blocks: [PP], A, L, E = 4 items.",
        steps: ["4! = 24 arrangements of blocks", "Inside the block PP can be arranged in 1 way (identical letters)", "24 × 1 = 24"],
        answer: "24",
      },
    ],
  },
  mistakes: [
    { mistake: "Using permutation when order does not matter.", fix: "Ask: would swapping two chosen items give a new outcome? If not, use combinations." },
    { mistake: "Forgetting to divide for repeated letters.", fix: "Count each repeated letter and divide by its factorial." },
  ],
  strategy: [
    { title: "Complement saves time", body: "For \"at least\" conditions, subtract the unwanted cases from the total." },
  ],
  practice: [
    { question: "Value of 7P2?", answer: "42" },
    { question: "Value of 10C3?", answer: "120" },
    { question: "Arrangements of the letters of BANANA?", answer: "60" },
  ],
};

export default content;
