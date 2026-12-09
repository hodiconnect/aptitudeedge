import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Read values from rows and columns accurately.",
    "Compute row and column totals, averages and percentage changes.",
    "Compare rows using ratios."
  ],
  "introduction": "A table arranges data in rows and columns. Each value is identified by its row label and column label.\n\nTypical questions ask for a row or column total, an average, a percentage change between two columns, a ratio between two rows, or the row with the highest or lowest value.\n\nBefore calculating, check the units in the title (₹ lakh, thousands, tonnes) and keep them in your answer.",
  "formulae": [
    {
      "name": "Percentage change",
      "formula": "(new − old) / old × 100"
    },
    {
      "name": "Share of total",
      "formula": "value / total × 100"
    },
    {
      "name": "Average",
      "formula": "sum / count"
    }
  ],
  "shortcuts": [
    {
      "title": "Approximate when options are far apart",
      "body": "Round values to the nearest 10 to estimate totals quickly."
    }
  ],
  "memory": [
    {
      "title": "Row × column",
      "body": "Every value has an address: row label + column label."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Sales (₹ lakh) — North: 2023 = 150, 2024 = 180; South: 2023 = 120, 2024 = 140. What is North's total over the two years?",
        "understanding": "Row total.",
        "concept": "Add across the row.",
        "method": "150 + 180.",
        "steps": [
          "150 + 180 = 330"
        ],
        "answer": "330"
      }
    ],
    "intermediate": [
      {
        "question": "Using the same table, what is the percentage change in South's sales from 2023 to 2024?",
        "understanding": "Old 120, new 140.",
        "concept": "Percentage change.",
        "method": "(140 − 120)/120 × 100.",
        "steps": [
          "20/120 = 0.1667",
          "16.67%"
        ],
        "answer": "16.67%"
      },
      {
        "question": "Using the same table, what is the average sales in 2024 across North and South?",
        "understanding": "Column average.",
        "concept": "Sum / count.",
        "method": "(180 + 140)/2.",
        "steps": [
          "320/2 = 160"
        ],
        "answer": "160"
      }
    ],
    "hard": [
      {
        "question": "Using the same table, what is the ratio of North's total to South's total?",
        "understanding": "Row totals.",
        "concept": "Ratio, simplified.",
        "method": "330 : 260.",
        "steps": [
          "North = 330, South = 260",
          "330 : 260 = 33 : 26"
        ],
        "answer": "33 : 26"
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
      "title": "Totals once",
      "body": "Compute row and column totals once; many questions reuse them."
    }
  ],
  "practice": [
    {
      "question": "Values 40, 60, 80. Average?",
      "answer": "60"
    },
    {
      "question": "From 50 to 65. Percentage change?",
      "answer": "30%"
    },
    {
      "question": "Ratio of 120 to 80?",
      "answer": "3 : 2"
    }
  ]
};

export default content;
