import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Find total numbers from positions counted from both ends.",
    "Find a person's position from the other end.",
    "Arrange people from comparison statements and answer order questions."
  ],
  "introduction": "Ranking questions give positions in a row or a class and ask for the total or another position.\n\nIf a person is kth from the left and mth from the right, the row has k + m − 1 people (the person is counted twice). The position from the other end is (total − position + 1).\n\nOrdering questions give comparisons such as \"A is taller than B\" and ask who is tallest, shortest, or in a given place. Build the order step by step, writing the people in a line from greatest to least.",
  "formulae": [
    {
      "name": "Total",
      "formula": "Total = left position + right position − 1"
    },
    {
      "name": "Other end",
      "formula": "Position from other end = total − position + 1"
    },
    {
      "name": "People between",
      "formula": "Between positions p and q from the same end: |p − q| − 1"
    }
  ],
  "shortcuts": [
    {
      "title": "Draw a line",
      "body": "Put the tallest at one end and insert each person as you read the clues."
    }
  ],
  "memory": [
    {
      "title": "Minus one",
      "body": "Counting from both ends counts the person twice: subtract 1."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "In a row of students, Ravi is 12th from the left and 9th from the right. How many students are in the row?",
        "understanding": "Positions from both ends.",
        "concept": "Total = k + m − 1.",
        "method": "12 + 9 − 1.",
        "steps": [
          "12 + 9 = 21",
          "21 − 1 = 20"
        ],
        "answer": "20"
      }
    ],
    "intermediate": [
      {
        "question": "In a class of 45 students, Meera is 18th from the top. What is her rank from the bottom?",
        "understanding": "Total and position known.",
        "concept": "Other end = total − position + 1.",
        "method": "45 − 18 + 1.",
        "steps": [
          "45 − 18 = 27",
          "27 + 1 = 28"
        ],
        "answer": "28"
      },
      {
        "question": "A is taller than B. C is shorter than B. D is taller than A. Who is the shortest?",
        "understanding": "Build the order.",
        "concept": "Comparisons.",
        "method": "Line up from tallest.",
        "steps": [
          "D > A > B",
          "C < B",
          "Order: D > A > B > C"
        ],
        "answer": "C"
      }
    ],
    "hard": [
      {
        "question": "In a row of 40 people, P is 15th from the left and Q is 12th from the right. How many people are between P and Q?",
        "understanding": "Convert to the same end.",
        "concept": "Other end formula.",
        "method": "Q from left = 40 − 12 + 1 = 29.",
        "steps": [
          "P = 15, Q = 29 from the left",
          "Between = 29 − 15 − 1 = 13"
        ],
        "answer": "13"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Forgetting to subtract 1 when adding positions.",
      "fix": "The person is counted in both positions."
    },
    {
      "mistake": "Mixing left and right positions.",
      "fix": "Convert both people to positions from the same end first."
    }
  ],
  "strategy": [
    {
      "title": "Same end",
      "body": "Always convert positions to the same end before subtracting."
    }
  ],
  "practice": [
    {
      "question": "A boy is 7th from the left and 14th from the right. Total in the row?",
      "answer": "20"
    },
    {
      "question": "In a class of 30, Anu ranks 11th from the top. Rank from the bottom?",
      "answer": "20"
    },
    {
      "question": "P > Q, R > P, Q > S. Who is the tallest?",
      "answer": "R"
    }
  ]
};

export default content;
