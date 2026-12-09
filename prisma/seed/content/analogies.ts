import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Identify the relationship in a number or letter pair.",
    "Apply the same relationship to complete the analogy.",
    "Recognise common number relationships (squares, cubes, n² ± 1)."
  ],
  "introduction": "An analogy question gives a pair with a hidden relationship and asks you to complete a second pair with the same relationship: A : B :: C : ?\n\nFor numbers, test the common relationships in order: square, cube, square ± a constant, cube ± a constant, multiple, and n(n + 1).\n\nFor letters, convert to positions and look for a constant shift or an opposite-letter relationship.\n\nWord analogies (doctor : hospital :: teacher : school) test vocabulary and are covered in the Verbal Ability phase.",
  "formulae": [
    {
      "name": "Common number relations",
      "formula": "n², n³, n² ± k, n³ ± k, k × n, n(n + 1)"
    }
  ],
  "shortcuts": [
    {
      "title": "Check with the options",
      "body": "If several relations fit the first pair, the options usually rule out all but one."
    }
  ],
  "memory": [
    {
      "title": "Square and cube tables",
      "body": "Know squares to 30 and cubes to 15 by heart."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "4 : 16 :: 7 : ?",
        "understanding": "16 = 4².",
        "concept": "Square.",
        "method": "7².",
        "steps": [
          "7² = 49"
        ],
        "answer": "49"
      }
    ],
    "intermediate": [
      {
        "question": "6 : 35 :: 8 : ?",
        "understanding": "35 = 6² − 1.",
        "concept": "n² − 1.",
        "method": "8² − 1.",
        "steps": [
          "64 − 1 = 63"
        ],
        "answer": "63"
      },
      {
        "question": "AC : FH :: KM : ?",
        "understanding": "Each letter moves +5.",
        "concept": "Letter shift.",
        "method": "K + 5, M + 5.",
        "steps": [
          "K → P, M → R"
        ],
        "answer": "PR"
      }
    ],
    "hard": [
      {
        "question": "3 : 28 :: 5 : ?",
        "understanding": "28 = 3³ + 1.",
        "concept": "n³ + 1.",
        "method": "5³ + 1.",
        "steps": [
          "125 + 1 = 126"
        ],
        "answer": "126"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Choosing the first relation that fits.",
      "fix": "Check whether another relation fits and compare with the options."
    }
  ],
  "strategy": [
    {
      "title": "Quick tests",
      "body": "Square, cube, then ± 1: these three cover most number analogies."
    }
  ],
  "practice": [
    {
      "question": "5 : 125 :: 4 : ?",
      "answer": "64"
    },
    {
      "question": "9 : 80 :: 7 : ?",
      "answer": "48"
    },
    {
      "question": "BD : GI :: LN : ?",
      "answer": "QS"
    }
  ]
};

export default content;
