import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Read values accurately from tables and charts.",
    "Compute totals, averages, ratios and percentage changes from data.",
    "Approximate to answer quickly when options are far apart.",
  ],
  introduction: `Data Interpretation (DI) gives a table or chart and asks several questions about it. The arithmetic is simple; the skill is reading the right numbers quickly and avoiding long calculations.

The most common question types are: total or average of a row or column, percentage change from one year to the next, ratio of two values, and the year with the highest growth.

Percentage change = (new − old)/old × 100. Always divide by the old (earlier) value.

A pie chart shows parts of a whole. A sector of x% corresponds to x% of 360° = 3.6x degrees.

Before calculating, check whether the options are close or far apart. If far apart, round the data and estimate.`,
  formulae: [
    { name: "Percentage change", formula: "(new − old)/old × 100" },
    { name: "Share", formula: "part / total × 100" },
    { name: "Pie chart angle", formula: "percentage × 3.6°" },
    { name: "Average", formula: "total / number of items" },
  ],
  shortcuts: [
    { title: "Compare without dividing", body: "To find the highest growth, compare (new − old)/old by estimation; the exact value is rarely needed." },
  ],
  memory: [
    { title: "Old is the base", body: "Percentage change is always measured against the starting value." },
  ],
  examples: {
    easy: [
      {
        question: "A company's sales (₹ lakh) were 120 in 2022, 150 in 2023 and 180 in 2024. Find the average sales per year.",
        understanding: "Three values.",
        concept: "Average.",
        method: "Total / 3.",
        steps: ["120 + 150 + 180 = 450", "450 / 3 = 150"],
        answer: "₹150 lakh",
      },
    ],
    intermediate: [
      {
        question: "Using the same data (120, 150, 180), find the percentage increase in sales from 2022 to 2023.",
        understanding: "Old = 120, new = 150.",
        concept: "Percentage change.",
        method: "(150 − 120)/120 × 100.",
        steps: ["Increase = 30", "30/120 × 100 = 25%"],
        answer: "25%",
      },
      {
        question: "In a pie chart of a family's budget, food is 30%. What is the central angle of the food sector?",
        understanding: "Percent to degrees.",
        concept: "× 3.6.",
        method: "30 × 3.6.",
        steps: ["30 × 3.6 = 108"],
        answer: "108°",
      },
    ],
    hard: [
      {
        question: "Production (tonnes) of two plants: Plant A 240, 300, 330 and Plant B 200, 260, 280 in three years. What is the ratio of A's total production to B's?",
        understanding: "Sum each plant.",
        concept: "Ratio of totals.",
        method: "Totals then simplify.",
        steps: ["A = 240 + 300 + 330 = 870", "B = 200 + 260 + 280 = 740", "870 : 740 = 87 : 74"],
        answer: "87 : 74",
      },
    ],
  },
  mistakes: [
    { mistake: "Dividing by the new value for percentage change.", fix: "Divide by the earlier value." },
    { mistake: "Reading the wrong row or year.", fix: "Underline the row and column labels before reading a value." },
  ],
  strategy: [
    { title: "Read all questions first", body: "One set of totals often answers several questions in the set." },
  ],
  practice: [
    { question: "Sales went from 80 to 100. Percentage increase?", answer: "25%" },
    { question: "A pie sector is 72°. What percentage is it?", answer: "20%" },
    { question: "Values 45, 55, 60, 40. Average?", answer: "50" },
  ],
};

export default content;
