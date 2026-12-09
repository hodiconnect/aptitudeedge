import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Arrange jumbled sentences into a coherent paragraph.",
    "Identify opening and closing sentences.",
    "Use linking words and pronouns to find pairs."
  ],
  "introduction": "Para jumbles give four to six sentences in a random order. You must arrange them into a logical paragraph.\n\nThe opening sentence introduces the topic and does not depend on anything before it (no 'this', 'he', 'however').\n\nFind mandatory pairs: a sentence with a pronoun (it, they, this) usually follows the sentence that names the noun. Linking words (however, therefore, for example) show the relationship with the previous sentence.\n\nThe closing sentence often concludes or summarises.",
  "formulae": [
    {
      "name": "Method",
      "formula": "Opener → mandatory pairs → linking words → closer"
    }
  ],
  "shortcuts": [
    {
      "title": "Use the options",
      "body": "Identify the opener and check which options start with it; this often leaves two to compare."
    }
  ],
  "memory": [
    {
      "title": "Pronouns point back",
      "body": "A pronoun's noun must come earlier."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Arrange: P. It was founded in 1975. Q. Microsoft is a technology company. R. Today it is one of the largest firms in the world.",
        "understanding": "Find the opener.",
        "concept": "Opener introduces the noun.",
        "method": "Q names Microsoft; P and R use 'it'.",
        "steps": [
          "Q first",
          "P (founded) before R (today)"
        ],
        "answer": "QPR"
      }
    ],
    "intermediate": [
      {
        "question": "Arrange: P. However, it is expensive. Q. Solar power is clean. R. Therefore, subsidies are needed.",
        "understanding": "Linking words.",
        "concept": "However → contrast; therefore → conclusion.",
        "method": "Q, then P, then R.",
        "steps": [
          "Q introduces",
          "P contrasts",
          "R concludes"
        ],
        "answer": "QPR"
      }
    ],
    "hard": [
      {
        "question": "Arrange: P. This led to a sharp rise in demand. Q. Prices were cut by half. R. As a result, the factory added a second shift. S. The company changed its pricing policy.",
        "understanding": "Cause and effect chain.",
        "concept": "Opener S; Q explains the change; P and R follow.",
        "method": "Track the chain.",
        "steps": [
          "S → Q (what changed)",
          "Q → P (this led to demand)",
          "P → R (as a result)"
        ],
        "answer": "SQPR"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Starting with a sentence that begins with a pronoun.",
      "fix": "Openers name the subject."
    }
  ],
  "strategy": [
    {
      "title": "Pairs first",
      "body": "Fix one or two certain pairs; the rest usually falls into place."
    }
  ],
  "practice": [
    {
      "question": "Can a sentence starting with 'However' be the opener?",
      "answer": "No"
    },
    {
      "question": "What does a pronoun need before it?",
      "answer": "The noun it refers to"
    },
    {
      "question": "Which sentence usually concludes?",
      "answer": "The summary or result"
    }
  ]
};

export default content;
