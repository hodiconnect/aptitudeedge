import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Compare two data series year by year.",
    "Find gaps, surpluses and deficits.",
    "Compare totals and ratios of two series."
  ],
  "introduction": "Data comparison questions give two related series (exports and imports, income and expenditure, boys and girls) and ask how they compare.\n\nFor each period compute the gap (A − B). Questions then ask in which period the gap was largest, in how many periods A exceeded B, or the ratio of the totals.",
  "formulae": [
    {
      "name": "Gap",
      "formula": "A − B for each period"
    },
    {
      "name": "Ratio of totals",
      "formula": "ΣA : ΣB"
    }
  ],
  "shortcuts": [
    {
      "title": "One column of gaps",
      "body": "Write the gap for each year once and answer several questions from it."
    }
  ],
  "memory": [
    {
      "title": "Deficit sign",
      "body": "Deficit = imports − exports (positive when imports are higher)."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Exports 120, imports 150. What is the trade deficit?",
        "understanding": "One year.",
        "concept": "Imports − exports.",
        "method": "150 − 120.",
        "steps": [
          "30"
        ],
        "answer": "30"
      }
    ],
    "intermediate": [
      {
        "question": "Exports: 120, 140, 160; imports: 150, 130, 170. In how many years did exports exceed imports?",
        "understanding": "Compare each year.",
        "concept": "Count A > B.",
        "method": "Check each pair.",
        "steps": [
          "120 < 150",
          "140 > 130",
          "160 < 170"
        ],
        "answer": "1"
      }
    ],
    "hard": [
      {
        "question": "Using the same data, what is the ratio of total exports to total imports?",
        "understanding": "Totals.",
        "concept": "ΣA : ΣB.",
        "method": "420 : 450.",
        "steps": [
          "420 : 450 = 14 : 15"
        ],
        "answer": "14 : 15"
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
      "title": "Signs",
      "body": "Keep the sign of each gap; it answers 'exceeded' questions directly."
    }
  ],
  "practice": [
    {
      "question": "Income 500, spending 420. Savings?",
      "answer": "80"
    },
    {
      "question": "Totals 300 and 400. Ratio?",
      "answer": "3 : 4"
    },
    {
      "question": "A: 10, 20; B: 15, 15. Years where A > B?",
      "answer": "1"
    }
  ]
};

export default content;
