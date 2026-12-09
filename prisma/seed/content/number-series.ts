import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Recognise difference, ratio, square/cube and alternating patterns.",
    "Find the missing term or the wrong term in a series.",
    "Use second differences for faster pattern detection."
  ],
  "introduction": "A number series is a list of numbers that follows a rule. You are asked for the next term, a missing term, or the one term that breaks the rule.\n\nStart with differences between consecutive terms. If the differences are constant, it is an arithmetic series. If the differences themselves form a pattern (2, 4, 6, 8 or 1, 4, 9, 16), take differences again.\n\nIf the terms grow very fast, check ratios: ×2, ×3, or mixed rules like ×2 + 1.\n\nOther common rules are squares and cubes (n², n³, n² ± 1), primes, and two interleaved series (odd positions follow one rule, even positions another).",
  "formulae": [
    {
      "name": "Arithmetic",
      "formula": "aₙ = a + (n − 1)d"
    },
    {
      "name": "Geometric",
      "formula": "aₙ = a × rⁿ⁻¹"
    },
    {
      "name": "Squares and cubes",
      "formula": "1, 4, 9, 16, 25 … and 1, 8, 27, 64, 125 …"
    }
  ],
  "shortcuts": [
    {
      "title": "Differences first",
      "body": "Write differences under the series. Two rounds of differences solve most questions."
    },
    {
      "title": "Fast growth means multiplication",
      "body": "If terms roughly double or triple, test × k and × k ± c."
    }
  ],
  "memory": [
    {
      "title": "Prime list",
      "body": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Find the next term: 2, 6, 12, 20, 30, ?",
        "understanding": "Terms increase by growing amounts.",
        "concept": "Differences.",
        "method": "Find differences.",
        "steps": [
          "Differences: 4, 6, 8, 10",
          "Next difference: 12",
          "30 + 12 = 42"
        ],
        "answer": "42",
        "alternative": "Also n(n + 1): 6 × 7 = 42."
      },
      {
        "question": "Find the next term: 3, 9, 27, 81, ?",
        "understanding": "Terms multiply.",
        "concept": "Geometric, ratio 3.",
        "method": "× 3.",
        "steps": [
          "81 × 3 = 243"
        ],
        "answer": "243"
      }
    ],
    "intermediate": [
      {
        "question": "Find the next term: 5, 11, 23, 47, 95, ?",
        "understanding": "Roughly doubling.",
        "concept": "× 2 + 1.",
        "method": "Test the rule.",
        "steps": [
          "5 × 2 + 1 = 11, 11 × 2 + 1 = 23 …",
          "95 × 2 + 1 = 191"
        ],
        "answer": "191"
      },
      {
        "question": "Find the wrong number: 2, 5, 10, 17, 26, 38, 50",
        "understanding": "Check against n² + 1.",
        "concept": "Squares plus one.",
        "method": "Compare each term.",
        "steps": [
          "1² + 1 = 2, 2² + 1 = 5, … 6² + 1 = 37",
          "38 should be 37"
        ],
        "answer": "38"
      }
    ],
    "hard": [
      {
        "question": "Find the next term: 7, 8, 12, 21, 37, ?",
        "understanding": "Differences 1, 4, 9, 16.",
        "concept": "Differences are squares.",
        "method": "Next difference 25.",
        "steps": [
          "37 + 25 = 62"
        ],
        "answer": "62"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Stopping at the first rule that fits two terms.",
      "fix": "Check the rule against every term."
    },
    {
      "mistake": "Ignoring alternating patterns.",
      "fix": "If differences look random, split odd and even positions."
    }
  ],
  "strategy": [
    {
      "title": "Time box",
      "body": "Spend at most a minute; if no pattern appears, try the options backwards."
    }
  ],
  "practice": [
    {
      "question": "4, 7, 12, 19, 28, ?",
      "answer": "39"
    },
    {
      "question": "2, 3, 5, 7, 11, 13, ?",
      "answer": "17"
    },
    {
      "question": "1, 8, 27, 64, ?",
      "answer": "125"
    }
  ]
};

export default content;
