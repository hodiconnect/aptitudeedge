import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Choose the word closest in meaning (synonym) or opposite (antonym).",
    "Use elimination when unsure of the exact meaning.",
    "Avoid traps such as words that look alike."
  ],
  "introduction": "A synonym has the same or nearly the same meaning (big → large). An antonym has the opposite meaning (big → small).\n\nRead the question carefully: many students lose marks by picking a synonym when an antonym is asked.\n\nLook-alike traps are common: for 'eminent' (famous), 'imminent' (about to happen) may appear as an option.\n\nIf unsure, decide whether the word is positive or negative, then eliminate options of the wrong tone.",
  "formulae": [
    {
      "name": "Synonym",
      "formula": "Same meaning"
    },
    {
      "name": "Antonym",
      "formula": "Opposite meaning"
    }
  ],
  "shortcuts": [
    {
      "title": "Tone first",
      "body": "Positive word → positive synonym, negative antonym."
    }
  ],
  "memory": [
    {
      "title": "Learn in triples",
      "body": "Word – synonym – antonym: brave – courageous – cowardly."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Synonym of 'rapid'?",
        "understanding": "Speed word.",
        "concept": "Same meaning.",
        "method": "Recall.",
        "steps": [
          "rapid = fast"
        ],
        "answer": "Fast"
      }
    ],
    "intermediate": [
      {
        "question": "Antonym of 'generous'?",
        "understanding": "Generous = willing to give.",
        "concept": "Opposite meaning.",
        "method": "Find the opposite.",
        "steps": [
          "opposite of giving freely = stingy"
        ],
        "answer": "Stingy"
      }
    ],
    "hard": [
      {
        "question": "Synonym of 'ephemeral'?",
        "understanding": "Describes duration.",
        "concept": "Same meaning.",
        "method": "Recall: lasting a very short time.",
        "steps": [
          "ephemeral = short-lived"
        ],
        "answer": "Transient"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Answering a synonym when an antonym is asked.",
      "fix": "Underline 'synonym' or 'antonym' in the question."
    },
    {
      "mistake": "Falling for look-alikes.",
      "fix": "Check the meaning, not the spelling."
    }
  ],
  "strategy": [
    {
      "title": "Eliminate",
      "body": "Remove options with the wrong tone first."
    }
  ],
  "practice": [
    {
      "question": "Synonym of 'begin'?",
      "answer": "Commence"
    },
    {
      "question": "Antonym of 'ancient'?",
      "answer": "Modern"
    },
    {
      "question": "Antonym of 'expand'?",
      "answer": "Contract"
    }
  ]
};

export default content;
