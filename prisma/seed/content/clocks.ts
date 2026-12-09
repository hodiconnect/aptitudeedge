import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Find the angle between the hands at any time.",
    "Find times when the hands coincide, are opposite or at right angles.",
    "Solve problems on clocks gaining or losing time."
  ],
  "introduction": "The minute hand moves 6° per minute (360° in 60 minutes). The hour hand moves 0.5° per minute (30° per hour).\n\nAt h hours and m minutes, the angle between the hands is |30h − 5.5m| degrees. If this is more than 180°, subtract it from 360° to get the smaller angle.\n\nThe minute hand gains 5.5° per minute on the hour hand. The hands coincide 11 times in 12 hours (22 times a day), are opposite 11 times in 12 hours, and are at right angles 22 times in 12 hours.",
  "formulae": [
    {
      "name": "Angle",
      "formula": "θ = |30h − 5.5m|"
    },
    {
      "name": "Hands together between h and h + 1",
      "formula": "m = 60h/11 minutes past h"
    },
    {
      "name": "Relative speed",
      "formula": "5.5° per minute"
    }
  ],
  "shortcuts": [
    {
      "title": "Minute spaces",
      "body": "Each minute mark is 6°; each hour mark is 30°. At 3:00 the hands are 15 minute-spaces = 90° apart."
    }
  ],
  "memory": [
    {
      "title": "11, 11, 22",
      "body": "In 12 hours: together 11 times, opposite 11 times, right angle 22 times."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "What is the angle between the hands of a clock at 3:00?",
        "understanding": "h = 3, m = 0.",
        "concept": "θ = |30h − 5.5m|.",
        "method": "30 × 3.",
        "steps": [
          "θ = 90°"
        ],
        "answer": "90°"
      }
    ],
    "intermediate": [
      {
        "question": "What is the angle between the hands of a clock at 3:40?",
        "understanding": "h = 3, m = 40.",
        "concept": "θ = |30h − 5.5m|.",
        "method": "|90 − 220|.",
        "steps": [
          "30 × 3 = 90",
          "5.5 × 40 = 220",
          "|90 − 220| = 130°"
        ],
        "answer": "130°"
      },
      {
        "question": "How many times do the hands of a clock coincide in 12 hours?",
        "understanding": "Coincidences per 12 hours.",
        "concept": "The minute hand laps the hour hand.",
        "method": "Count laps.",
        "steps": [
          "Laps occur every 720/11 minutes",
          "720 ÷ (720/11) = 11"
        ],
        "answer": "11"
      }
    ],
    "hard": [
      {
        "question": "At what time between 4 and 5 o'clock are the hands of a clock together?",
        "understanding": "h = 4.",
        "concept": "m = 60h/11.",
        "method": "240/11.",
        "steps": [
          "m = 240/11 = 21 9/11"
        ],
        "answer": "21 9/11 minutes past 4"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Ignoring the hour hand's movement within the hour.",
      "fix": "Use 30h − 5.5m, not 30h − 6m."
    },
    {
      "mistake": "Giving the reflex angle.",
      "fix": "If θ > 180°, answer 360° − θ unless asked otherwise."
    }
  ],
  "strategy": [
    {
      "title": "Formula first",
      "body": "Every angle question is one line with θ = |30h − 5.5m|."
    }
  ],
  "practice": [
    {
      "question": "Angle between the hands at 6:30?",
      "answer": "15°"
    },
    {
      "question": "Angle between the hands at 9:00?",
      "answer": "90°"
    },
    {
      "question": "Angle between the hands at 2:20?",
      "answer": "50°"
    }
  ]
};

export default content;
