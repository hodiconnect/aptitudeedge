import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Find the odd one out among numbers or letter groups.",
    "Test common number properties quickly.",
    "Spot letter-group patterns (gaps, opposites, vowels)."
  ],
  "introduction": "Classification (odd one out) gives four or five items; all but one share a property. Find the one that doesn't.\n\nFor numbers, test: perfect squares, perfect cubes, primes, even or odd, multiples of a number, and digit sums.\n\nFor letter groups, convert to positions and compare the gaps inside each group (for example ACE has gaps +2, +2).\n\nWord classification (which word does not belong) is covered in the Verbal Ability phase.",
  "formulae": [
    {
      "name": "Properties to test",
      "formula": "square, cube, prime, even/odd, multiple of k, digit sum"
    }
  ],
  "shortcuts": [
    {
      "title": "Strongest property wins",
      "body": "Choose the property that all other items share exactly; avoid weak coincidences."
    }
  ],
  "memory": [
    {
      "title": "Squares and primes",
      "body": "Know squares to 30 and primes to 100."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Find the odd one out: 16, 25, 36, 48, 64",
        "understanding": "Four are perfect squares.",
        "concept": "Squares.",
        "method": "Test each.",
        "steps": [
          "16, 25, 36, 64 are squares",
          "48 is not"
        ],
        "answer": "48"
      }
    ],
    "intermediate": [
      {
        "question": "Find the odd one out: 11, 13, 17, 21, 23",
        "understanding": "Primes.",
        "concept": "Primality.",
        "method": "Test each.",
        "steps": [
          "21 = 3 × 7 is not prime"
        ],
        "answer": "21"
      },
      {
        "question": "Find the odd one out: ACE, BDF, GIK, MOP",
        "understanding": "Gaps of 2.",
        "concept": "Letter gaps.",
        "method": "Compute gaps.",
        "steps": [
          "ACE, BDF, GIK: +2, +2",
          "MOP: +2, +1"
        ],
        "answer": "MOP"
      }
    ],
    "hard": [
      {
        "question": "Find the odd one out: 27, 64, 125, 196, 343",
        "understanding": "Cubes.",
        "concept": "Perfect cubes.",
        "method": "Test each.",
        "steps": [
          "3³, 4³, 5³, 7³",
          "196 = 14², not a cube"
        ],
        "answer": "196"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Picking a weak property.",
      "fix": "Prefer a property that clearly groups all the others."
    }
  ],
  "strategy": [
    {
      "title": "Order of tests",
      "body": "Squares/cubes, primes, then multiples."
    }
  ],
  "practice": [
    {
      "question": "Odd one out: 8, 27, 64, 100, 125",
      "answer": "100"
    },
    {
      "question": "Odd one out: 2, 3, 5, 9, 11",
      "answer": "9"
    },
    {
      "question": "Odd one out: 14, 21, 35, 45, 49",
      "answer": "45"
    }
  ]
};

export default content;
