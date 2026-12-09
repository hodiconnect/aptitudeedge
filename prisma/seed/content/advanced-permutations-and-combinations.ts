import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Apply restrictions such as 'together' and 'not together'.",
    "Count circular arrangements.",
    "Count lines, diagonals and selections with conditions.",
    "Form numbers with divisibility conditions."
  ],
  "introduction": "Permutations count arrangements, where order matters; combinations count selections, where it does not.\n\nRestrictions are handled in two standard ways. To keep items together, tie them into one block, arrange the blocks, then arrange inside the block. To keep items apart, subtract the 'together' count from the total.\n\nIn circular arrangements one person is fixed to remove rotations, so n people can sit in (n − 1)! ways.\n\nFor selections with 'at least' or 'at most', add the separate cases, or subtract the unwanted cases from the total.",
  "formulae": [
    {
      "name": "Permutations",
      "formula": "nPr = n! / (n − r)!"
    },
    {
      "name": "Combinations",
      "formula": "nCr = n! / (r! (n − r)!)"
    },
    {
      "name": "Circular arrangements",
      "formula": "(n − 1)!"
    },
    {
      "name": "Lines through n points, k collinear",
      "formula": "nC2 − kC2 + 1"
    },
    {
      "name": "Diagonals of an n-gon",
      "formula": "nC2 − n"
    },
    {
      "name": "Repeated letters",
      "formula": "n! / (p! q! …)"
    }
  ],
  "shortcuts": [
    {
      "title": "Not together",
      "body": "Total − together. For two people around a table: (n − 1)! − 2 × (n − 2)!."
    },
    {
      "title": "Divisible by 5",
      "body": "The last digit must be 0 or 5; handle the two cases separately because 0 cannot lead."
    }
  ],
  "memory": [
    {
      "title": "Order? Then P. Group? Then C.",
      "body": "Committees, teams and handshakes are combinations; arrangements, numbers and passwords are permutations."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "At a meeting, 10 people each shake hands with every other person once. How many handshakes take place?",
        "understanding": "Each handshake is a pair.",
        "concept": "Combinations.",
        "method": "10C2.",
        "steps": [
          "10 × 9 / 2 = 45"
        ],
        "answer": "45"
      },
      {
        "question": "In how many ways can 6 people sit around a round table?",
        "understanding": "Rotations are the same arrangement.",
        "concept": "Circular permutation.",
        "method": "(n − 1)!.",
        "steps": [
          "5! = 120"
        ],
        "answer": "120"
      }
    ],
    "intermediate": [
      {
        "question": "In how many ways can the letters of LEADING be arranged so that the vowels come together?",
        "understanding": "7 different letters; vowels E, A, I.",
        "concept": "Block method.",
        "method": "Treat the 3 vowels as one block.",
        "steps": [
          "Units: L, D, N, G, [EAI] → 5! = 120",
          "Inside the block: 3! = 6",
          "Total = 720"
        ],
        "answer": "720"
      },
      {
        "question": "There are 10 points in a plane, of which exactly 4 are on one line. How many straight lines can be drawn?",
        "understanding": "Pairs of points make lines, but the 4 collinear points give only one line.",
        "concept": "nC2 − kC2 + 1.",
        "method": "10C2 − 4C2 + 1.",
        "steps": [
          "45 − 6 + 1 = 40"
        ],
        "answer": "40"
      }
    ],
    "hard": [
      {
        "question": "A committee of 4 is chosen from 5 men and 4 women. In how many ways can it include at least 2 women?",
        "understanding": "Cases: 2, 3 or 4 women.",
        "concept": "Add the cases.",
        "method": "Each case = women choices × men choices.",
        "steps": [
          "2W 2M: 6 × 10 = 60",
          "3W 1M: 4 × 5 = 20",
          "4W: 1",
          "Total = 81"
        ],
        "answer": "81"
      },
      {
        "question": "How many 3-digit numbers divisible by 5 can be formed from 0, 1, 2, 3, 5 without repetition?",
        "understanding": "The last digit is 0 or 5.",
        "concept": "Case split.",
        "method": "0 cannot be the first digit.",
        "steps": [
          "Ends in 0: 4 × 3 = 12",
          "Ends in 5: first digit from 1, 2, 3 (3 ways), middle from the remaining 3 → 9",
          "Total = 21"
        ],
        "answer": "21"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Forgetting to arrange letters inside the block.",
      "fix": "Multiply by the internal arrangements (k!)."
    },
    {
      "mistake": "Using n! for a round table.",
      "fix": "Use (n − 1)!."
    },
    {
      "mistake": "Letting 0 be the first digit.",
      "fix": "Count the cases with the last digit 0 separately."
    }
  ],
  "strategy": [
    {
      "title": "Total minus unwanted",
      "body": "If the cases you want are many, count what you don't want and subtract."
    },
    {
      "title": "Small check",
      "body": "Test your method on a tiny case you can list by hand."
    }
  ],
  "practice": [
    {
      "question": "In how many ways can 7 people sit around a table if two particular people must not sit together?",
      "answer": "480"
    },
    {
      "question": "In how many ways can the letters of ORANGE be arranged so that the vowels are NOT all together?",
      "answer": "576"
    },
    {
      "question": "In how many ways can 3 people be chosen from 8?",
      "answer": "56"
    },
    {
      "question": "How many diagonals does a decagon have?",
      "answer": "35"
    },
    {
      "question": "In how many ways can the letters of MISSISSIPPI be arranged?",
      "answer": "34,650",
      "hint": "11! / (4! 4! 2!)."
    }
  ]
};

export default content;
