import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Choose words that complete a sentence logically and grammatically.",
    "Use signal words (but, because, although) to predict the blank.",
    "Handle double-blank questions."
  ],
  "introduction": "Sentence completion gives a sentence with one or two blanks. The correct option fits both the grammar and the meaning.\n\nBefore looking at the options, predict the blank: is it positive or negative? Does it continue or contrast the idea?\n\nSignal words matter: 'although', 'but', 'however' show contrast; 'because', 'since', 'therefore' show cause or result; 'and', 'also' show continuation.\n\nFor two blanks, test the easier blank first and eliminate options.",
  "formulae": [
    {
      "name": "Signal words",
      "formula": "Contrast: although, but, however · Cause: because, since · Continuation: and, also"
    }
  ],
  "shortcuts": [
    {
      "title": "Predict first",
      "body": "Fill the blank with your own word, then match an option."
    }
  ],
  "memory": [
    {
      "title": "Contrast flips",
      "body": "After 'although', the blank usually has the opposite tone."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Fill: She was tired, ___ she kept working. (so / but)",
        "understanding": "Contrast between tired and kept working.",
        "concept": "Contrast word.",
        "method": "Pick 'but'.",
        "steps": [
          "tired vs kept working → contrast"
        ],
        "answer": "but"
      }
    ],
    "intermediate": [
      {
        "question": "Fill: Because the instructions were ___, everyone completed the task easily. (vague / clear)",
        "understanding": "Cause → easy completion.",
        "concept": "Positive word needed.",
        "method": "Pick 'clear'.",
        "steps": [
          "easy completion needs clear instructions"
        ],
        "answer": "clear"
      }
    ],
    "hard": [
      {
        "question": "Fill: Although the plan seemed ___, it proved ___ in practice. (sound, flawed / weak, useless)",
        "understanding": "Contrast between seeming and proving.",
        "concept": "Opposite tones.",
        "method": "Sound vs flawed.",
        "steps": [
          "seemed good → proved bad",
          "sound, flawed"
        ],
        "answer": "sound, flawed"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Ignoring signal words.",
      "fix": "Underline the signal word before choosing."
    }
  ],
  "strategy": [
    {
      "title": "Easier blank first",
      "body": "In double blanks, eliminate using whichever blank is clearer."
    }
  ],
  "practice": [
    {
      "question": "Fill: The road was ___, so we drove slowly. (wet / dry)",
      "answer": "wet"
    },
    {
      "question": "Fill: He is rich, ___ he lives simply. (and / yet)",
      "answer": "yet"
    },
    {
      "question": "Fill: The results were ___, so the team celebrated. (poor / excellent)",
      "answer": "excellent"
    }
  ]
};

export default content;
