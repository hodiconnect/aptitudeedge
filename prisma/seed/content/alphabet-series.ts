import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Convert letters to positions (A = 1 … Z = 26) and back quickly.",
    "Find the next letter or letter group in a series.",
    "Answer position questions (nth letter from left or right)."
  ],
  "introduction": "Alphabet series work exactly like number series once each letter is replaced by its position: A = 1, B = 2, …, Z = 26.\n\nFind the pattern in the positions (constant jump, growing jump, alternating), then convert back to letters. When a position passes 26, subtract 26 to wrap around.\n\nLetter-group series (AZ, BY, CX) have a separate rule for each position in the group.\n\nPosition from the right: the nth letter from the right is letter number (27 − n) from the left.",
  "formulae": [
    {
      "name": "Opposite letter",
      "formula": "Position of opposite = 27 − position (A↔Z, B↔Y)"
    },
    {
      "name": "From the right",
      "formula": "nth from right = (27 − n)th from left"
    }
  ],
  "shortcuts": [
    {
      "title": "EJOTY",
      "body": "E = 5, J = 10, O = 15, T = 20, Y = 25. Use these anchors to find any position fast."
    },
    {
      "title": "Opposite pairs",
      "body": "Remember pairs that add to 27: A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N."
    }
  ],
  "memory": [
    {
      "title": "EJOTY",
      "body": "Say \"E-J-O-T-Y\": every fifth letter."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Find the next letter: A, C, E, G, ?",
        "understanding": "Skip one letter each time.",
        "concept": "+2 in positions.",
        "method": "1, 3, 5, 7 → 9.",
        "steps": [
          "Position 9 = I"
        ],
        "answer": "I"
      }
    ],
    "intermediate": [
      {
        "question": "Find the next group: AZ, BY, CX, ?",
        "understanding": "First letters go forward, second letters go backward.",
        "concept": "Two separate series.",
        "method": "A, B, C → D; Z, Y, X → W.",
        "steps": [
          "Next group = DW"
        ],
        "answer": "DW"
      },
      {
        "question": "Find the next letter: B, E, I, N, ?",
        "understanding": "Positions 2, 5, 9, 14.",
        "concept": "Jumps 3, 4, 5, 6.",
        "method": "14 + 6 = 20.",
        "steps": [
          "Position 20 = T"
        ],
        "answer": "T"
      }
    ],
    "hard": [
      {
        "question": "Which letter is 7th to the right of the 15th letter from the left in the English alphabet?",
        "understanding": "Start at the 15th letter, move 7 right.",
        "concept": "Positions add.",
        "method": "15 + 7.",
        "steps": [
          "15 + 7 = 22",
          "22nd letter = V"
        ],
        "answer": "V"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Off-by-one errors when counting from the right.",
      "fix": "Use 27 − n rather than counting on fingers."
    }
  ],
  "strategy": [
    {
      "title": "Write positions",
      "body": "Write the number under each letter before looking for a pattern."
    }
  ],
  "practice": [
    {
      "question": "Z, X, V, T, ?",
      "answer": "R"
    },
    {
      "question": "Position of M counted from the right end of the alphabet?",
      "answer": "14"
    },
    {
      "question": "D, G, J, M, ?",
      "answer": "P"
    }
  ]
};

export default content;
