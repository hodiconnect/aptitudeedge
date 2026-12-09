import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Extract numbers from a paragraph of data.",
    "Organise caselet data into a table before calculating.",
    "Handle nested percentages (percent of a percent)."
  ],
  "introduction": "A caselet presents data as a paragraph instead of a table. The first step is always to turn it into a small table.\n\nWatch for nested percentages: \"40% of 500 employees are in IT, and 25% of the IT employees are women\" means 0.25 × 0.40 × 500 = 50 women in IT.\n\n'The rest' means what remains after the listed groups: if IT is 40% and HR is 15%, the rest is 45%.",
  "formulae": [
    {
      "name": "Nested percentage",
      "formula": "a% of b% of N = a × b × N / 10,000"
    },
    {
      "name": "The rest",
      "formula": "100% − listed percentages"
    }
  ],
  "shortcuts": [
    {
      "title": "Tabulate first",
      "body": "A 30-second table prevents most caselet errors."
    }
  ],
  "memory": [
    {
      "title": "Of means multiply",
      "body": "'25% of 40% of 500' = 0.25 × 0.40 × 500."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "A company has 500 employees; 40% work in IT. How many work in IT?",
        "understanding": "One percentage.",
        "concept": "% of total.",
        "method": "0.40 × 500.",
        "steps": [
          "200"
        ],
        "answer": "200"
      }
    ],
    "intermediate": [
      {
        "question": "Of the 200 IT employees, 25% are women. How many women work in IT?",
        "understanding": "Nested percentage.",
        "concept": "% of a group.",
        "method": "0.25 × 200.",
        "steps": [
          "50"
        ],
        "answer": "50"
      }
    ],
    "hard": [
      {
        "question": "In the same company, HR has 15% of employees and the rest are in Sales. How many work in Sales?",
        "understanding": "The rest.",
        "concept": "100 − 40 − 15 = 45%.",
        "method": "0.45 × 500.",
        "steps": [
          "45% of 500 = 225"
        ],
        "answer": "225"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Taking a percentage of the wrong base.",
      "fix": "Check whether the percentage is of the whole company or of a group."
    }
  ],
  "strategy": [
    {
      "title": "Label bases",
      "body": "Write the base next to every percentage."
    }
  ],
  "practice": [
    {
      "question": "30% of 400?",
      "answer": "120"
    },
    {
      "question": "50% of 30% of 200?",
      "answer": "30"
    },
    {
      "question": "Listed 25% and 35%. The rest?",
      "answer": "40%"
    }
  ]
};

export default content;
