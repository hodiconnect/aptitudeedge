import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Place people in a row or around a table from clues.",
    "Handle left/right correctly for people facing north, south or the centre.",
    "Use fixed clues first and test remaining cases quickly."
  ],
  "introduction": "Seating questions give clues about where people sit and ask about positions or neighbours.\n\nLinear (row) arrangements: unless stated, people face north, so their right is your right as you look at the page. \"A sits second to the right of B\" means count two seats to B's right.\n\nCircular arrangements: when people face the centre, their right is anticlockwise as seen from above and their left is clockwise. In a circle there are no ends; every person has two neighbours.\n\nStart with the most definite clue (someone at an end, or a fixed pair), draw the possible cases side by side, and eliminate cases that break any clue.",
  "formulae": [
    {
      "name": "Facing the centre",
      "formula": "Right = anticlockwise, Left = clockwise"
    },
    {
      "name": "Row facing north",
      "formula": "Right = your right on the page"
    }
  ],
  "shortcuts": [
    {
      "title": "Fix one person",
      "body": "In a circle, fix any one person's seat; only relative positions matter."
    }
  ],
  "memory": [
    {
      "title": "Definite first",
      "body": "Ends and fixed pairs first; 'not next to' clues last."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Five friends A, B, C, D, E sit in a row facing north. A is at the left end. B is to the immediate right of A. E is at the right end. D is to the immediate left of E. Who sits in the middle?",
        "understanding": "Five seats; four placed directly.",
        "concept": "Fill the definite seats.",
        "method": "Place A, B, E, D.",
        "steps": [
          "Seats 1–5: A, B, ?, D, E",
          "The only person left is C"
        ],
        "answer": "C"
      }
    ],
    "intermediate": [
      {
        "question": "Six people sit around a circular table facing the centre. P sits opposite Q. R is to the immediate right of P. Who sits opposite R?",
        "understanding": "Six seats; opposite = 3 seats away.",
        "concept": "Fix P and work around.",
        "method": "Seat P at 1, Q at 4, R at 2 (immediate right, anticlockwise).",
        "steps": [
          "Opposite of seat 2 is seat 5",
          "Seat 5 is not fixed by the clues"
        ],
        "answer": "Cannot be determined"
      }
    ],
    "hard": [
      {
        "question": "A, B, C, D sit in a row facing north. B is not at an end. C is to the immediate left of A. D is at the right end. Who is at the left end?",
        "understanding": "Four seats.",
        "concept": "Test cases.",
        "method": "D is seat 4; C–A is a pair.",
        "steps": [
          "If C–A were seats 2–3, B would be seat 1 (an end) — not allowed",
          "So C–A are seats 1–2 and B is seat 3"
        ],
        "answer": "C"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Mixing up left and right for people facing the centre.",
      "fix": "Facing the centre, their right is anticlockwise."
    },
    {
      "mistake": "Stopping at the first arrangement that fits.",
      "fix": "Check whether another arrangement also fits; then the answer may be 'cannot be determined'."
    }
  ],
  "strategy": [
    {
      "title": "Draw cases",
      "body": "Draw all possible cases side by side and cross out the ones that break a clue."
    }
  ],
  "practice": [
    {
      "question": "In a row facing north, A is left of B, and B is left of C. Who is in the middle?",
      "answer": "B"
    },
    {
      "question": "Around a circle of 4 facing the centre, how many neighbours does each person have?",
      "answer": "2"
    },
    {
      "question": "In a row of 7, how many people sit between the 2nd and the 6th seats?",
      "answer": "3"
    }
  ]
};

export default content;
