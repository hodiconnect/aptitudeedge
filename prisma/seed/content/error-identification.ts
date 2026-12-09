import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Locate the part of a sentence that contains an error.",
    "Recognise common error types quickly.",
    "Choose 'No error' only after checking every part."
  ],
  "introduction": "In error identification, a sentence is split into parts (A), (B), (C), (D) and you must find the part with an error, or choose 'No error'.\n\nCommon errors: agreement (The list of names are), tense (had went), pronoun (between you and I), comparatives (more better), articles (an university), prepositions (discuss about), and redundancy (return back, repeat again).\n\nRead the whole sentence first for meaning, then check each part against the common error list.",
  "formulae": [
    {
      "name": "Common error list",
      "formula": "Agreement · Tense · Pronoun · Comparison · Article · Preposition · Redundancy"
    }
  ],
  "shortcuts": [
    {
      "title": "Double comparatives",
      "body": "'More better', 'most fastest' are always wrong."
    }
  ],
  "memory": [
    {
      "title": "Redundant pairs",
      "body": "Return back, repeat again, revert back, cousin brother — all wrong in formal English."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Find the error: (A) She is / (B) more smarter / (C) than her brother. / (D) No error",
        "understanding": "Comparison.",
        "concept": "Double comparative.",
        "method": "'more smarter' is wrong.",
        "steps": [
          "Use 'smarter' alone"
        ],
        "answer": "(B)"
      }
    ],
    "intermediate": [
      {
        "question": "Find the error: (A) The list of items / (B) are on / (C) the table. / (D) No error",
        "understanding": "Subject is 'list'.",
        "concept": "Agreement.",
        "method": "'are' should be 'is'.",
        "steps": [
          "list → is"
        ],
        "answer": "(B)"
      }
    ],
    "hard": [
      {
        "question": "Find the error: (A) Hardly had he / (B) reached the station / (C) than the train left. / (D) No error",
        "understanding": "'Hardly' pairs with 'when'.",
        "concept": "Fixed correlative.",
        "method": "'than' should be 'when'.",
        "steps": [
          "Hardly … when",
          "No sooner … than"
        ],
        "answer": "(C)"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Choosing 'No error' too quickly.",
      "fix": "Check every part against the error list first."
    }
  ],
  "strategy": [
    {
      "title": "Scan for signals",
      "body": "Words like each, neither, hardly, no sooner, since signal a rule to check."
    }
  ],
  "practice": [
    {
      "question": "Find the error: (A) He returned back / (B) from Delhi / (C) yesterday. / (D) No error",
      "answer": "(A)"
    },
    {
      "question": "Find the error: (A) Neither of them / (B) were / (C) present. / (D) No error",
      "answer": "(B)"
    },
    {
      "question": "Find the error: (A) She is / (B) an honest / (C) woman. / (D) No error",
      "answer": "(D)"
    }
  ]
};

export default content;
