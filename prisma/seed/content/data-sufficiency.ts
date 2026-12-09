import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Decide whether given statements are sufficient to answer a question.",
    "Avoid solving fully when sufficiency is clear.",
    "Use the standard answer options correctly."
  ],
  "introduction": "Data sufficiency questions do not ask for the answer; they ask whether the given information is enough to find it.\n\nEach question has two statements, I and II. The standard options are:\n(A) I alone is sufficient, II alone is not;\n(B) II alone is sufficient, I alone is not;\n(C) both together are sufficient, but neither alone;\n(D) each alone is sufficient;\n(E) even both together are not sufficient.\n\nTest I alone, then II alone, then both together. Stop as soon as you know which option fits. Two different linear equations in two unknowns are usually enough together; one equation in two unknowns is not.",
  "formulae": [
    {
      "name": "Order of checking",
      "formula": "I alone → II alone → both together"
    }
  ],
  "shortcuts": [
    {
      "title": "Same equation twice",
      "body": "If II is just I multiplied by a number, together they still give only one equation."
    }
  ],
  "memory": [
    {
      "title": "A B C D E",
      "body": "I only, II only, Combined, Diverse (each), Eneither."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "What is x? I. 2x = 14  II. x + y = 10 (x, y are positive integers)",
        "understanding": "Test each statement.",
        "concept": "One equation in one unknown is enough.",
        "method": "I gives x = 7; II has many solutions.",
        "steps": [
          "I alone: x = 7 (sufficient)",
          "II alone: many (x, y) pairs"
        ],
        "answer": "I alone is sufficient"
      }
    ],
    "intermediate": [
      {
        "question": "What is x? I. x + y = 12  II. x − y = 4 (x, y are positive integers)",
        "understanding": "Two unknowns.",
        "concept": "Two independent equations.",
        "method": "Neither alone; together solve.",
        "steps": [
          "I alone: many pairs",
          "II alone: many pairs",
          "Together: x = 8, y = 4"
        ],
        "answer": "Both together are sufficient"
      }
    ],
    "hard": [
      {
        "question": "What is x? I. x + y = 10  II. 3x + 3y = 30 (x, y are positive integers)",
        "understanding": "II is 3 times I.",
        "concept": "Dependent equations.",
        "method": "Check whether II adds information.",
        "steps": [
          "II is the same as I",
          "Still one equation in two unknowns"
        ],
        "answer": "Even both together are not sufficient"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Solving fully when only sufficiency is needed.",
      "fix": "Stop once you know a unique value can be found."
    }
  ],
  "strategy": [
    {
      "title": "Look for dependence",
      "body": "Check whether one statement is a multiple of the other before combining."
    }
  ],
  "practice": [
    {
      "question": "What is x? I. x = 5  II. x² = 25 (x a positive integer)",
      "answer": "Each statement alone is sufficient"
    },
    {
      "question": "What is x? I. x + y = 9  II. y = 4",
      "answer": "Both together are sufficient"
    },
    {
      "question": "What is x? I. x > 3  II. x < 10",
      "answer": "Even both together are not sufficient"
    }
  ]
};

export default content;
