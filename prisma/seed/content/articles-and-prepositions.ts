import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Choose between a, an and the (or no article).",
    "Use common prepositions of time, place and direction correctly.",
    "Learn fixed preposition pairings (interested in, depend on)."
  ],
  "introduction": "Articles: 'a' and 'an' are used with singular countable nouns mentioned for the first time or in general; 'the' is used for something specific or already known.\n\n'A' or 'an' depends on the first sound, not the first letter: an hour (silent h), an MBA (em-), a university (yoo-), a European (yoo-).\n\nUse 'the' with unique things (the sun), superlatives (the best), oceans and rivers (the Indian Ocean), and things mentioned before.\n\nPrepositions show relationships of time and place. Time: at 5 p.m., on Monday, in March, in 2026. Place: at the gate, on the table, in the room.\n\nMany verbs and adjectives take fixed prepositions: interested in, good at, depend on, comply with, different from, prefer X to Y.",
  "formulae": [
    {
      "name": "A / an",
      "formula": "Decided by the first sound: an hour, a union, an honest man, a one-way road"
    },
    {
      "name": "Time",
      "formula": "at + clock time · on + day/date · in + month/year/season"
    }
  ],
  "shortcuts": [
    {
      "title": "Say it aloud",
      "body": "If the word starts with a vowel sound, use 'an'."
    }
  ],
  "memory": [
    {
      "title": "At-On-In pyramid",
      "body": "At (point) → On (day) → In (longer period)."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Fill in: She waited for ___ hour.",
        "understanding": "'hour' begins with a silent h.",
        "concept": "Vowel sound → an.",
        "method": "Say it aloud.",
        "steps": [
          "'hour' sounds like 'our'",
          "an hour"
        ],
        "answer": "an"
      }
    ],
    "intermediate": [
      {
        "question": "Fill in: He is ___ university professor.",
        "understanding": "'university' begins with a 'yoo' sound.",
        "concept": "Consonant sound → a.",
        "method": "Say it aloud.",
        "steps": [
          "'yoo' is a consonant sound",
          "a university"
        ],
        "answer": "a"
      },
      {
        "question": "Fill in: The meeting is ___ Monday ___ 10 a.m.",
        "understanding": "Day and clock time.",
        "concept": "on + day, at + time.",
        "method": "Apply each rule.",
        "steps": [
          "on Monday",
          "at 10 a.m."
        ],
        "answer": "on, at"
      }
    ],
    "hard": [
      {
        "question": "Fill in: She is very good ___ mathematics and interested ___ physics.",
        "understanding": "Fixed pairings.",
        "concept": "good at, interested in.",
        "method": "Recall the pairs.",
        "steps": [
          "good at",
          "interested in"
        ],
        "answer": "at, in"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "'A hour', 'an university'.",
      "fix": "Use the sound rule: an hour, a university."
    },
    {
      "mistake": "'Discuss about', 'return back'.",
      "fix": "Discuss (no 'about'); return (no 'back')."
    }
  ],
  "strategy": [
    {
      "title": "Learn pairs in context",
      "body": "Learn 'depend on', 'consist of', 'comply with' as whole phrases."
    }
  ],
  "practice": [
    {
      "question": "___ honest man (a / an)",
      "answer": "an"
    },
    {
      "question": "Born ___ 1999 (in / on / at)",
      "answer": "in"
    },
    {
      "question": "Different ___ others (from / than)",
      "answer": "from"
    }
  ]
};

export default content;
