import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Apply conditions to rows of a data table.",
    "Count rows that meet one or more conditions.",
    "Combine ranking with data (highest total, best average)."
  ],
  "introduction": "Logical data analysis combines a data table with conditions: \"How many students scored more than 60 in all subjects?\" or \"Who has the highest total?\"\n\nGo row by row and mark which conditions each row satisfies. 'All' means every condition must hold; 'at least one' means any condition is enough.",
  "formulae": [
    {
      "name": "All",
      "formula": "every condition true"
    },
    {
      "name": "At least one",
      "formula": "any condition true"
    }
  ],
  "shortcuts": [
    {
      "title": "Tick marks",
      "body": "Put a tick for each condition a row meets, then count."
    }
  ],
  "memory": [
    {
      "title": "More than vs at least",
      "body": "'More than 60' excludes 60; 'at least 60' includes it."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Marks — Anu: 70, 65; Ravi: 55, 80; Meera: 60, 75. Who has the highest total?",
        "understanding": "Two subjects.",
        "concept": "Sum each row.",
        "method": "Compare totals.",
        "steps": [
          "Anu 135, Ravi 135, Meera 135"
        ],
        "answer": "All three are equal"
      }
    ],
    "intermediate": [
      {
        "question": "Marks — Anu: 70, 65; Ravi: 55, 80; Meera: 62, 75. How many scored more than 60 in both subjects?",
        "understanding": "Condition on both.",
        "concept": "Check each row.",
        "method": "Tick rows.",
        "steps": [
          "Anu: 70, 65 ✓",
          "Ravi: 55 ✗",
          "Meera: 62, 75 ✓"
        ],
        "answer": "2"
      }
    ],
    "hard": [
      {
        "question": "Using the same table (Anu 70, 65; Ravi 55, 80; Meera 62, 75), how many scored more than 70 in at least one subject?",
        "understanding": "'At least one'.",
        "concept": "Any condition.",
        "method": "Check each row.",
        "steps": [
          "Anu: 70 is not more than 70 ✗",
          "Ravi: 80 ✓",
          "Meera: 75 ✓"
        ],
        "answer": "2"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Treating 'more than 70' as 'at least 70'.",
      "fix": "Check strict versus inclusive limits."
    }
  ],
  "strategy": [
    {
      "title": "Row by row",
      "body": "Never try to count in your head across a table."
    }
  ],
  "practice": [
    {
      "question": "Values 45, 60, 75. How many are more than 50?",
      "answer": "2"
    },
    {
      "question": "Values 45, 60, 75. How many are at least 60?",
      "answer": "2"
    },
    {
      "question": "Totals 130, 145, 120. Highest?",
      "answer": "145"
    }
  ]
};

export default content;
