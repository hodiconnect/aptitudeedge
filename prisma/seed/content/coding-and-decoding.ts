import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Identify letter-shift, reversal and position-number codes.",
    "Decode or encode a word with the discovered rule.",
    "Handle combined rules (shift then reverse)."
  ],
  "introduction": "In coding–decoding, a word is converted into a code by a hidden rule. You find the rule from an example and apply it to a new word.\n\nCommon rules: each letter moves forward or backward by a fixed number of places (CAT → DBU is +1); the word is reversed (PRINT → TNIRP); letters are replaced by their positions (A = 1, B = 2); or opposite letters are used (A ↔ Z).\n\nCompare the example word and its code letter by letter, writing the position difference for each pair. A constant difference means a shift; a mirror pattern means reversal.",
  "formulae": [
    {
      "name": "Shift by k",
      "formula": "code letter = letter + k (wrap after Z)"
    },
    {
      "name": "Opposite",
      "formula": "code position = 27 − position"
    }
  ],
  "shortcuts": [
    {
      "title": "Check first and last letters",
      "body": "If the first letter of the code is related to the last letter of the word, the word was reversed."
    }
  ],
  "memory": [
    {
      "title": "EJOTY",
      "body": "Use E = 5, J = 10, O = 15, T = 20, Y = 25 to find positions quickly."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "If CAT is coded as DBU, how is DOG coded?",
        "understanding": "Compare C→D, A→B, T→U.",
        "concept": "Each letter +1.",
        "method": "Shift DOG by +1.",
        "steps": [
          "D→E, O→P, G→H"
        ],
        "answer": "EPH"
      }
    ],
    "intermediate": [
      {
        "question": "If APPLE is coded as 1-16-16-12-5, how is MANGO coded?",
        "understanding": "Letters replaced by numbers.",
        "concept": "Alphabet positions.",
        "method": "M = 13, A = 1, N = 14, G = 7, O = 15.",
        "steps": [
          "MANGO → 13-1-14-7-15"
        ],
        "answer": "13-1-14-7-15"
      },
      {
        "question": "If PRINT is coded as TNIRP, how is CODE coded?",
        "understanding": "Code is the word backwards.",
        "concept": "Reversal.",
        "method": "Reverse CODE.",
        "steps": [
          "CODE → EDOC"
        ],
        "answer": "EDOC"
      }
    ],
    "hard": [
      {
        "question": "In a code, each letter is replaced by the letter two places after it, and the result is written in reverse order. How is LOGIC coded?",
        "understanding": "Two steps: shift, then reverse.",
        "concept": "+2 then reverse.",
        "method": "Apply in order.",
        "steps": [
          "L→N, O→Q, G→I, I→K, C→E: NQIKE",
          "Reverse: EKIQN"
        ],
        "answer": "EKIQN"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Forgetting to wrap around after Z.",
      "fix": "Y + 2 = A, Z + 1 = A."
    },
    {
      "mistake": "Applying two steps in the wrong order.",
      "fix": "Follow the order stated in the question."
    }
  ],
  "strategy": [
    {
      "title": "Eliminate with one letter",
      "body": "Encode just the first letter and eliminate options that don't match."
    }
  ],
  "practice": [
    {
      "question": "If BOOK is coded as CPPL, how is PEN coded?",
      "answer": "QFO"
    },
    {
      "question": "If A = 1, B = 2, …, what is the sum of the letters of BAD?",
      "answer": "7"
    },
    {
      "question": "If GOOD is coded as 7-15-15-4, how is BEST coded?",
      "answer": "2-5-19-20"
    }
  ]
};

export default content;
