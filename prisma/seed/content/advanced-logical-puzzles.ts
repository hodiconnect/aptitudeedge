import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Solve row, floor and schedule puzzles with several conditions.",
    "Combine definite and conditional clues systematically.",
    "Decode multi-step blood relations and rankings."
  ],
  "introduction": "Advanced puzzles give 5–8 clues about people, positions and attributes. Solve them in a fixed order.\n\nFirst place the definite clues (\"R is in the middle\", \"L lives on the top floor\"). Next use clues that link two people (\"T is immediately right of P\"). Then use negative clues (\"D is not on Monday\") to eliminate cases.\n\nWhen a clue allows two placements, draw both cases and continue each until one breaks a condition. Most puzzles end with a unique arrangement; confirm every clue at the end.",
  "formulae": [
    {
      "name": "Rank from the other end",
      "formula": "Rank from bottom = Total − Rank from top + 1"
    },
    {
      "name": "Persons between two ranks",
      "formula": "Difference in positions − 1"
    }
  ],
  "shortcuts": [
    {
      "title": "Fix the anchor",
      "body": "Start with any clue that fixes an exact position."
    },
    {
      "title": "Case tables",
      "body": "Write one row per possible case; cross a row out the moment it breaks a clue."
    }
  ],
  "memory": [
    {
      "title": "Facing north in a row",
      "body": "Left of the reader is the left of each person."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Five friends P, Q, R, S and T sit in a row facing north. R is in the middle. P is at the left end. T is immediately to the right of P. Q is not at an end. Who is at the right end?",
        "understanding": "5 seats, numbered 1 to 5 from the left.",
        "concept": "Place definite clues first.",
        "method": "P, then T, then R.",
        "steps": [
          "P = 1, T = 2, R = 3",
          "Q is not at an end, so Q = 4",
          "S = 5"
        ],
        "answer": "S"
      },
      {
        "question": "Pointing to a photograph, Rahul says, \"She is the daughter of my grandfather's only son.\" How is the girl related to Rahul?",
        "understanding": "Grandfather's only son is Rahul's father.",
        "concept": "Decode from the inside out.",
        "method": "Daughter of Rahul's father.",
        "steps": [
          "Grandfather's only son = father",
          "Father's daughter = sister"
        ],
        "answer": "Sister"
      }
    ],
    "intermediate": [
      {
        "question": "J, K, L, M and N live on floors 1 to 5 (1 is the bottom), one per floor. L lives on the top floor. N lives immediately above K. J lives below K. M lives on an even-numbered floor above N. Who lives on floor 4?",
        "understanding": "Five floors, one person each.",
        "concept": "Place L, then try positions for K.",
        "method": "Check every clue.",
        "steps": [
          "L = 5",
          "If K = 3, N = 4 and M would need an even floor above 4: impossible",
          "So K = 2, N = 3, J = 1, M = 4"
        ],
        "answer": "M"
      },
      {
        "question": "In a class of 40, Ravi is 12th from the top. Anu is 5 ranks below Ravi. What is Anu's rank from the bottom?",
        "understanding": "Anu is 17th from the top.",
        "concept": "Rank from the other end.",
        "method": "40 − 17 + 1.",
        "steps": [
          "Anu from top = 17",
          "From bottom = 24"
        ],
        "answer": "24"
      }
    ],
    "hard": [
      {
        "question": "Five lectures A, B, C, D and E are held Monday to Friday, one a day. C is on Wednesday. A is the day immediately before B. D is not on Monday or Friday. E is after D. Which lecture is on Monday?",
        "understanding": "Five days, one lecture each.",
        "concept": "Case on D.",
        "method": "D can be Tuesday or Thursday.",
        "steps": [
          "If D = Tuesday, A–B must be Thursday–Friday and E Monday, but E must be after D: impossible",
          "So D = Thursday, E = Friday",
          "A = Monday, B = Tuesday"
        ],
        "answer": "A"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Placing a conditional clue in only one possible spot.",
      "fix": "Draw every case it allows."
    },
    {
      "mistake": "Stopping once an arrangement is found.",
      "fix": "Check every clue again; a missed clue often breaks the case."
    }
  ],
  "strategy": [
    {
      "title": "Budget time",
      "body": "Spend at most 2 minutes setting up; the follow-up questions are then quick."
    },
    {
      "title": "Skip and return",
      "body": "If no clue fixes a position, move on and come back."
    }
  ],
  "practice": [
    {
      "question": "Six people A to F sit in a row facing north. E is at the left end and C at the right end. A is third from the left. D is immediately left of A and B is immediately right of A. Who sits between B and C?",
      "answer": "F"
    },
    {
      "question": "In a row of 30 students, X is 9th from the left and Y is 14th from the right. How many students are between X and Y?",
      "answer": "7"
    },
    {
      "question": "W, X, Y and Z live on floors 1 to 4 (1 is the bottom). Y lives on floor 1. Z lives immediately above Y. W lives above X. Who lives on floor 4?",
      "answer": "W"
    },
    {
      "question": "A is the father of B. C is the mother of A. How is C related to B?",
      "answer": "Grandmother"
    }
  ]
};

export default content;
