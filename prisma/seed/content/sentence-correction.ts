import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Find and fix grammatical errors in a sentence.",
    "Choose the most correct and concise version.",
    "Recognise parallelism and modifier errors."
  ],
  "introduction": "Sentence correction questions give a sentence (often with a part underlined) and ask for the best version. The correct option is grammatical, clear and concise, and keeps the original meaning.\n\nCheck in this order: subject–verb agreement, tense, pronoun agreement and case, parallel structure, modifiers, and idioms or prepositions.\n\nParallelism: items in a list or comparison must have the same form. \"She likes reading, writing and to swim\" should be \"reading, writing and swimming\".\n\nModifiers must be next to the word they describe. \"Walking to the office, the rain started\" suggests the rain was walking; say \"Walking to the office, I was caught in the rain\".",
  "formulae": [
    {
      "name": "Checklist",
      "formula": "Agreement → Tense → Pronoun → Parallelism → Modifier → Idiom"
    }
  ],
  "shortcuts": [
    {
      "title": "Shortest correct option",
      "body": "Between two correct options, the more concise one is usually right."
    }
  ],
  "memory": [
    {
      "title": "Same shape lists",
      "body": "Lists should look alike: -ing, -ing, -ing or to, to, to."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Correct the sentence: 'He don't like coffee.'",
        "understanding": "Subject 'He' is singular.",
        "concept": "Agreement.",
        "method": "Use 'doesn't'.",
        "steps": [
          "He + does not",
          "He doesn't like coffee."
        ],
        "answer": "He doesn't like coffee."
      }
    ],
    "intermediate": [
      {
        "question": "Correct: 'She enjoys singing, dancing and to paint.'",
        "understanding": "List items must match.",
        "concept": "Parallelism.",
        "method": "Change 'to paint' to 'painting'.",
        "steps": [
          "singing, dancing, painting"
        ],
        "answer": "She enjoys singing, dancing and painting."
      }
    ],
    "hard": [
      {
        "question": "Correct: 'Running for the bus, my bag fell open.'",
        "understanding": "The bag was not running.",
        "concept": "Dangling modifier.",
        "method": "Put the person after the comma.",
        "steps": [
          "Who was running? I was",
          "Running for the bus, I found my bag had fallen open."
        ],
        "answer": "Running for the bus, I found my bag had fallen open."
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Changing the meaning while fixing grammar.",
      "fix": "The corrected sentence must say the same thing."
    },
    {
      "mistake": "Ignoring parallelism in comparisons.",
      "fix": "Compare like with like: 'than that of', 'as … as'."
    }
  ],
  "strategy": [
    {
      "title": "Eliminate fast",
      "body": "Rule out options with an obvious error before comparing the rest."
    }
  ],
  "practice": [
    {
      "question": "Correct: 'Each of the boys have a bicycle.'",
      "answer": "Each of the boys has a bicycle."
    },
    {
      "question": "Correct: 'I have seen him yesterday.'",
      "answer": "I saw him yesterday."
    },
    {
      "question": "Correct: 'She is more taller than her sister.'",
      "answer": "She is taller than her sister."
    }
  ]
};

export default content;
