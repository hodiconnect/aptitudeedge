import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Organise floor, box and schedule puzzles in a grid.",
    "Combine direct and relative clues to fix positions.",
    "Answer questions only after the arrangement is complete."
  ],
  "introduction": "Puzzles give several people and slots (floors, days, boxes) and a set of clues. The aim is to find the one arrangement that satisfies every clue.\n\nMake a grid with the slots as rows. Fill direct clues first (\"P lives on the top floor\"), then relative clues (\"Q lives two floors below R\"), and finally negative clues (\"S does not live on floor 2\").\n\nWhen a clue allows two placements, draw both cases and continue until one case breaks a clue.",
  "formulae": [
    {
      "name": "'Above' / 'below'",
      "formula": "'Immediately above' means the next floor up; 'above' means any higher floor"
    }
  ],
  "shortcuts": [
    {
      "title": "Count gaps",
      "body": "'Two floors below' means a gap of exactly one floor between them."
    }
  ],
  "memory": [
    {
      "title": "Grid first",
      "body": "Never solve puzzles in your head; a grid avoids losing track."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Three friends live on floors 1, 2 and 3 of a building. Ravi lives on the top floor. Sam lives immediately below Ravi. On which floor does Tara live?",
        "understanding": "Three floors.",
        "concept": "Direct then relative clues.",
        "method": "Ravi = 3, Sam = 2.",
        "steps": [
          "Ravi on 3",
          "Sam on 2",
          "Tara on the remaining floor"
        ],
        "answer": "Floor 1"
      }
    ],
    "intermediate": [
      {
        "question": "Four people A, B, C, D live on floors 1–4. A lives above C. D lives on floor 1. B lives immediately above D. Who lives on floor 4?",
        "understanding": "Four floors.",
        "concept": "Fix D and B, then A above C.",
        "method": "D = 1, B = 2.",
        "steps": [
          "Remaining floors 3 and 4 for A and C",
          "A above C: A = 4, C = 3"
        ],
        "answer": "A"
      }
    ],
    "hard": [
      {
        "question": "Five people P, Q, R, S, T live on floors 1–5. R lives on an even floor. P lives immediately above R. T lives on floor 1. Q lives above S. Who lives on floor 3?",
        "understanding": "Five floors.",
        "concept": "Try both even floors for R.",
        "method": "R = 2 or 4.",
        "steps": [
          "If R = 4, P = 5; Q and S take 2 and 3 with Q above S: Q = 3",
          "If R = 2, P = 3; then Q and S take 4 and 5",
          "Two arrangements give different answers for floor 3"
        ],
        "answer": "Cannot be determined"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Reading 'above' as 'immediately above'.",
      "fix": "Only 'immediately' means adjacent."
    }
  ],
  "strategy": [
    {
      "title": "Case split",
      "body": "When a clue has two options, split into cases early."
    }
  ],
  "practice": [
    {
      "question": "Floors 1–3: X is on 1, Y is above Z. Who is on 3?",
      "answer": "Y"
    },
    {
      "question": "Floors 1–4: how many floors are between floors 1 and 4?",
      "answer": "2"
    },
    {
      "question": "Floors 1–5: A is on 5, B immediately below A. B's floor?",
      "answer": "4"
    }
  ]
};

export default content;
