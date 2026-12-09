import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Use the twelve tense forms correctly.",
    "Choose between simple past and present perfect.",
    "Keep tense consistent within a sentence."
  ],
  "introduction": "Tense shows when an action happens. Each of past, present and future has four forms: simple, continuous, perfect and perfect continuous.\n\nSimple present: habits and facts (She works here; Water boils at 100 °C).\nPresent continuous: actions happening now (She is working).\nPresent perfect: past action with present relevance, or with 'since/for' up to now (She has worked here since 2020).\nSimple past: finished action at a stated past time (She worked there in 2019).\nPast perfect: the earlier of two past actions (The train had left when we arrived).\nFuture: will + base verb (She will work tomorrow).\n\nDo not use the present perfect with a finished past time: \"I have met him yesterday\" is wrong; say \"I met him yesterday\".",
  "formulae": [
    {
      "name": "Present perfect",
      "formula": "has/have + past participle"
    },
    {
      "name": "Past perfect",
      "formula": "had + past participle"
    },
    {
      "name": "Continuous",
      "formula": "be + verb-ing"
    },
    {
      "name": "Perfect continuous",
      "formula": "has/have/had been + verb-ing"
    }
  ],
  "shortcuts": [
    {
      "title": "Time-word clues",
      "body": "Yesterday, last year, ago → simple past. Since, for, already, yet, just → present perfect."
    },
    {
      "title": "Two past actions",
      "body": "The earlier one takes the past perfect."
    }
  ],
  "memory": [
    {
      "title": "Since point, for period",
      "body": "Since 2020 (a point in time); for five years (a period)."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Choose: She ___ (goes / is going) to the gym every morning.",
        "understanding": "A habit.",
        "concept": "Simple present for habits.",
        "method": "'every morning' = habit.",
        "steps": [
          "Habit → simple present",
          "goes"
        ],
        "answer": "goes"
      }
    ],
    "intermediate": [
      {
        "question": "Choose: I ___ (have finished / finished) the report yesterday.",
        "understanding": "'Yesterday' is a finished past time.",
        "concept": "Simple past with finished time.",
        "method": "Avoid present perfect.",
        "steps": [
          "'yesterday' → simple past",
          "finished"
        ],
        "answer": "finished"
      },
      {
        "question": "Choose: They ___ (live / have lived) here since 2015.",
        "understanding": "'since 2015' up to now.",
        "concept": "Present perfect with since.",
        "method": "has/have + past participle.",
        "steps": [
          "since → present perfect",
          "have lived"
        ],
        "answer": "have lived"
      }
    ],
    "hard": [
      {
        "question": "Choose: When we reached the station, the train ___ (left / had left).",
        "understanding": "Two past actions; the train left first.",
        "concept": "Past perfect for the earlier action.",
        "method": "had + past participle.",
        "steps": [
          "Leaving happened before reaching",
          "had left"
        ],
        "answer": "had left"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Present perfect with a finished time ('have seen him yesterday').",
      "fix": "Use the simple past with finished times."
    },
    {
      "mistake": "'Since' with a period ('since five years').",
      "fix": "Use 'for five years'."
    }
  ],
  "strategy": [
    {
      "title": "Underline time words",
      "body": "Time expressions usually decide the tense."
    }
  ],
  "practice": [
    {
      "question": "He ___ (has worked / worked) here for ten years and still works here.",
      "answer": "has worked"
    },
    {
      "question": "Look! It ___ (rains / is raining).",
      "answer": "is raining"
    },
    {
      "question": "By the time I arrived, the meeting ___ (ended / had ended).",
      "answer": "had ended"
    }
  ]
};

export default content;
