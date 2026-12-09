import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Read values at each point of a line graph.",
    "Find the largest increase or decrease between consecutive points.",
    "Compute percentage changes and averages over periods."
  ],
  "introduction": "A line graph shows how a value changes over time. Each point is a value; the slope between points shows the change.\n\nThe steepest upward segment is the largest increase in absolute terms. For the largest percentage increase, divide each change by the earlier value — a smaller base can give a larger percentage.",
  "formulae": [
    {
      "name": "Change",
      "formula": "later − earlier"
    },
    {
      "name": "Percentage change",
      "formula": "change / earlier × 100"
    }
  ],
  "shortcuts": [
    {
      "title": "Steepest line",
      "body": "For absolute change, the steepest segment answers immediately."
    }
  ],
  "memory": [
    {
      "title": "Base matters",
      "body": "Same rise on a smaller base = bigger percentage."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Monthly sales: Jan 40, Feb 55, Mar 50. What is the change from Jan to Feb?",
        "understanding": "Two points.",
        "concept": "Subtract.",
        "method": "55 − 40.",
        "steps": [
          "15"
        ],
        "answer": "15"
      }
    ],
    "intermediate": [
      {
        "question": "Using the same data, what is the percentage change from Feb to Mar?",
        "understanding": "Decrease.",
        "concept": "(50 − 55)/55 × 100.",
        "method": "Divide by 55.",
        "steps": [
          "−5/55 = −0.0909",
          "−9.09%"
        ],
        "answer": "-9.09%"
      }
    ],
    "hard": [
      {
        "question": "Sales: Jan 40, Feb 55, Mar 50, Apr 70. In which month was the percentage increase over the previous month highest?",
        "understanding": "Compare growth rates.",
        "concept": "Change / previous.",
        "method": "Compute each.",
        "steps": [
          "Feb: 15/40 = 37.5%",
          "Mar: negative",
          "Apr: 20/50 = 40%"
        ],
        "answer": "Apr"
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
      "title": "List changes",
      "body": "Write the change for each segment once."
    }
  ],
  "practice": [
    {
      "question": "From 80 to 100. Percentage change?",
      "answer": "25%"
    },
    {
      "question": "Values 10, 20, 30, 40. Average?",
      "answer": "25"
    },
    {
      "question": "From 50 to 40. Change?",
      "answer": "-10"
    }
  ]
};

export default content;
