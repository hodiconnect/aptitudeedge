import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Fill several blanks in a passage using grammar and context.",
    "Keep tense, tone and logic consistent across the passage.",
    "Use collocations (common word partners)."
  ],
  "introduction": "A cloze test is a passage with several blanks. Each blank must fit the grammar of its sentence and the meaning of the whole passage.\n\nRead the whole passage once before filling any blank, to understand the topic and tone. Then fill each blank, checking tense consistency, articles and prepositions, and collocations (make a decision, take a break, pay attention).\n\nAfter filling all blanks, read the passage again to confirm it flows.",
  "formulae": [
    {
      "name": "Checks",
      "formula": "Grammar · Tense consistency · Collocation · Logic"
    }
  ],
  "shortcuts": [
    {
      "title": "Collocations",
      "body": "Many blanks test word partners: 'make progress', 'do research', 'take responsibility'."
    }
  ],
  "memory": [
    {
      "title": "Read twice",
      "body": "Once before filling, once after."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Fill: She ___ a decision after a long discussion. (did / made)",
        "understanding": "Collocation.",
        "concept": "make a decision.",
        "method": "Pick 'made'.",
        "steps": [
          "'make a decision' is the standard partner"
        ],
        "answer": "made"
      }
    ],
    "intermediate": [
      {
        "question": "Fill: Yesterday, the team ___ the project and ___ home early. (completes, goes / completed, went)",
        "understanding": "'Yesterday' → past.",
        "concept": "Tense consistency.",
        "method": "Both verbs past.",
        "steps": [
          "completed, went"
        ],
        "answer": "completed, went"
      }
    ],
    "hard": [
      {
        "question": "Fill: Despite ___ efforts, the target was not ___. (their, achieved / they, achieve)",
        "understanding": "Possessive before a noun; passive form.",
        "concept": "Grammar of each blank.",
        "method": "'their efforts', 'was not achieved'.",
        "steps": [
          "their efforts",
          "was not achieved"
        ],
        "answer": "their, achieved"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Filling blanks in isolation.",
      "fix": "Read the full passage first for tone and tense."
    }
  ],
  "strategy": [
    {
      "title": "Skip and return",
      "body": "Fill the certain blanks first; the passage then makes the harder ones clearer."
    }
  ],
  "practice": [
    {
      "question": "Fill: Please pay ___ to the instructions. (attention / notice)",
      "answer": "attention"
    },
    {
      "question": "Fill: He ___ research on solar energy. (does / makes)",
      "answer": "does"
    },
    {
      "question": "Fill: They ___ a break after two hours. (took / made)",
      "answer": "took"
    }
  ]
};

export default content;
