import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Convert percentages to amounts and central angles.",
    "Compare sectors using differences and ratios.",
    "Work with pie charts given in degrees."
  ],
  "introduction": "A pie chart shows how a total is divided into parts. Each sector is a percentage of the total, or an angle out of 360°.\n\nAmount of a sector = percentage × total / 100. Central angle = percentage × 3.6°. If the chart is given in degrees, percentage = angle / 3.6.\n\nCompare two sectors directly by their percentages: if A is 30% and B is 20%, A is 1.5 times B, whatever the total.",
  "formulae": [
    {
      "name": "Amount",
      "formula": "% × total / 100"
    },
    {
      "name": "Angle",
      "formula": "% × 3.6"
    },
    {
      "name": "Percentage from angle",
      "formula": "angle / 3.6"
    }
  ],
  "shortcuts": [
    {
      "title": "Compare percentages, not amounts",
      "body": "Ratios between sectors equal the ratios of their percentages."
    }
  ],
  "memory": [
    {
      "title": "100% = 360°",
      "body": "1% = 3.6°, 10% = 36°, 25% = 90°."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "A ₹60,000 budget: rent 30%. How much is rent?",
        "understanding": "Percent of total.",
        "concept": "Amount = % × total.",
        "method": "0.30 × 60,000.",
        "steps": [
          "18,000"
        ],
        "answer": "₹18,000"
      }
    ],
    "intermediate": [
      {
        "question": "Food is 25% of the budget. What is its central angle?",
        "understanding": "Percent to degrees.",
        "concept": "× 3.6.",
        "method": "25 × 3.6.",
        "steps": [
          "90"
        ],
        "answer": "90°"
      }
    ],
    "hard": [
      {
        "question": "Rent is 30% and transport is 12% of ₹60,000. How much more is spent on rent than on transport?",
        "understanding": "Difference of sectors.",
        "concept": "Difference in % × total.",
        "method": "18% of 60,000.",
        "steps": [
          "30 − 12 = 18%",
          "18% of 60,000 = 10,800"
        ],
        "answer": "₹10,800"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using 360 instead of 100 when converting percentages.",
      "fix": "Percent uses 100; degrees use 360."
    }
  ],
  "strategy": [
    {
      "title": "Work in percentages",
      "body": "Convert to amounts only at the end."
    }
  ],
  "practice": [
    {
      "question": "15% of 360°?",
      "answer": "54°"
    },
    {
      "question": "A sector of 72°. Percentage?",
      "answer": "20%"
    },
    {
      "question": "20% of ₹50,000?",
      "answer": "₹10,000"
    }
  ]
};

export default content;
