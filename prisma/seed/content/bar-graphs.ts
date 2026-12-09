import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Read bar heights against the scale.",
    "Compare categories using differences, ratios and percentages.",
    "Find the categories above or below the average."
  ],
  "introduction": "A bar graph shows one value per category as a bar. The height (or length) of each bar is read against the scale on the axis.\n\nIn tests, read each bar's value carefully, write the values down once, and then answer all questions from your list.\n\nCommon questions: difference between the highest and lowest bars, a category's percentage of the total, ratio of two bars, average, and how many bars are above the average.",
  "formulae": [
    {
      "name": "Difference",
      "formula": "highest − lowest"
    },
    {
      "name": "Percentage of total",
      "formula": "bar / sum of bars × 100"
    }
  ],
  "shortcuts": [
    {
      "title": "Write values first",
      "body": "Write all bar values in one line before answering."
    }
  ],
  "memory": [
    {
      "title": "Scale check",
      "body": "Check the scale interval (5, 10, 20…) before reading any bar."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Bar graph — Students placed: CSE 120, ECE 90, ME 60. What is the difference between CSE and ME?",
        "understanding": "Two bars.",
        "concept": "Subtract.",
        "method": "120 − 60.",
        "steps": [
          "60"
        ],
        "answer": "60"
      }
    ],
    "intermediate": [
      {
        "question": "Using the same graph, what percentage of the total placements came from ECE?",
        "understanding": "Share of total.",
        "concept": "90 / 270 × 100.",
        "method": "Total = 270.",
        "steps": [
          "90/270 = 1/3",
          "33.33%"
        ],
        "answer": "33.33%"
      }
    ],
    "hard": [
      {
        "question": "Using the same graph, how many branches placed more students than the average?",
        "understanding": "Average first.",
        "concept": "Compare each bar.",
        "method": "Average = 270/3 = 90.",
        "steps": [
          "CSE 120 > 90",
          "ECE 90 is not more than 90",
          "ME 60 < 90"
        ],
        "answer": "1"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Dividing by the new value for a percentage change.",
      "fix": "Always divide by the earlier (base) value."
    },
    {
      "mistake": "Reading the wrong row or column.",
      "fix": "Point at the row and column labels before reading a value."
    }
  ],
  "strategy": [
    {
      "title": "Rank the bars",
      "body": "Order the bars once; highest/lowest questions become instant."
    }
  ],
  "practice": [
    {
      "question": "Bars 30, 50, 70, 50. Average?",
      "answer": "50"
    },
    {
      "question": "Bars 30, 50, 70. Ratio of first to last?",
      "answer": "3 : 7"
    },
    {
      "question": "Bars 20, 30, 50. Share of 50?",
      "answer": "50%"
    }
  ]
};

export default content;
