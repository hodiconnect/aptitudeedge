import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Identify leap years correctly, including century years.",
    "Count odd days to find the day of the week for any date.",
    "Find days after a given number of days or between two dates."
  ],
  "introduction": "The day of the week repeats every 7 days. The number of days left over after removing complete weeks is called the number of odd days.\n\nAn ordinary year has 365 days = 52 weeks + 1 odd day. A leap year has 366 days = 52 weeks + 2 odd days.\n\nA year is a leap year if it is divisible by 4, except century years, which must be divisible by 400. So 2024 and 2000 are leap years; 1900 and 2100 are not.\n\nTo find the day of a date from a known reference, count the odd days between them and move forward that many days.",
  "formulae": [
    {
      "name": "Odd days",
      "formula": "Ordinary year: 1; leap year: 2"
    },
    {
      "name": "Odd days in 100 years",
      "formula": "5; 200 years: 3; 300 years: 1; 400 years: 0"
    },
    {
      "name": "Month odd days",
      "formula": "31-day month: 3; 30-day month: 2; February: 0 or 1"
    }
  ],
  "shortcuts": [
    {
      "title": "Same weekday next year",
      "body": "A date moves forward 1 weekday after an ordinary year and 2 after a leap year (if 29 Feb lies in between)."
    }
  ],
  "memory": [
    {
      "title": "Century rule",
      "body": "Century years are leap years only if divisible by 400."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "How many odd days are there in an ordinary (non-leap) year?",
        "understanding": "365 days.",
        "concept": "Odd days = remainder after weeks.",
        "method": "365 mod 7.",
        "steps": [
          "365 = 52 × 7 + 1"
        ],
        "answer": "1"
      }
    ],
    "intermediate": [
      {
        "question": "If 1 January 2024 was a Monday, what day of the week was 1 March 2024?",
        "understanding": "2024 is a leap year.",
        "concept": "Count days from 1 Jan to 1 Mar.",
        "method": "January 31 + February 29.",
        "steps": [
          "31 + 29 = 60 days",
          "60 mod 7 = 4",
          "Monday + 4 = Friday"
        ],
        "answer": "Friday"
      },
      {
        "question": "Was 1900 a leap year?",
        "understanding": "Century year.",
        "concept": "Century years must be divisible by 400.",
        "method": "1900 ÷ 400.",
        "steps": [
          "1900 is not divisible by 400"
        ],
        "answer": "No"
      }
    ],
    "hard": [
      {
        "question": "What day of the week was 15 August 1947?",
        "understanding": "Count odd days from year 1.",
        "concept": "1600 years: 0, 300 years: 1, 46 years: 11 leap + 35 ordinary.",
        "method": "Add odd days up to 15 Aug 1947.",
        "steps": [
          "1600 years: 0; 300 years: 1",
          "46 years: 11 × 2 + 35 = 57 → 1",
          "Jan–Jul 1947: 3 + 0 + 3 + 2 + 3 + 2 + 3 = 16 → 2; August: 15 → 1",
          "Total = 0 + 1 + 1 + 2 + 1 = 5 → Friday"
        ],
        "answer": "Friday"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Treating every year divisible by 4 as a leap year.",
      "fix": "Apply the 400 rule for century years."
    },
    {
      "mistake": "Counting the starting day as a full day.",
      "fix": "Count the days that pass, not the dates listed."
    }
  ],
  "strategy": [
    {
      "title": "Use a known anchor",
      "body": "Use a recent date you know (such as today's) and count odd days forward or back."
    }
  ],
  "practice": [
    {
      "question": "How many odd days are there in a leap year?",
      "answer": "2"
    },
    {
      "question": "If 1 January 2023 was a Sunday, what day was 1 January 2024?",
      "answer": "Monday"
    },
    {
      "question": "How many days are there from 1 January to 31 March 2024, inclusive?",
      "answer": "91"
    }
  ]
};

export default content;
