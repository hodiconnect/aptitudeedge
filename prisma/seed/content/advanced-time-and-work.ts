import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Use efficiency ratios to find individual times.",
    "Divide wages in the ratio of work done.",
    "Solve alternate-day and leaving-early problems.",
    "Combine men, women and pipes with leaks."
  ],
  "introduction": "Take the total work as the LCM of the individual times; each person's daily work is then a whole number of units. This avoids fractions.\n\nEfficiency is work per day, so it is inversely proportional to time. If A is twice as efficient as B, A takes half B's time.\n\nWages are shared in the ratio of work done, not time spent. For people who work for the same number of days, this is the ratio of their efficiencies.\n\nWhen someone leaves early, it is often easiest to work backwards from the end: find what the remaining worker does in the last days, then share the rest.",
  "formulae": [
    {
      "name": "Together",
      "formula": "1/T = 1/a + 1/b"
    },
    {
      "name": "Efficiency",
      "formula": "Efficiency ∝ 1 / time"
    },
    {
      "name": "Men and women",
      "formula": "M₁D₁ = M₂D₂ (in equivalent workers)"
    },
    {
      "name": "Pipes with a leak",
      "formula": "1/T = 1/a + 1/b − 1/c"
    }
  ],
  "shortcuts": [
    {
      "title": "LCM units",
      "body": "Total work = LCM of times; daily work = LCM / time."
    },
    {
      "title": "Alternate days",
      "body": "Add one day of each person to make a 2-day cycle, run full cycles, then finish the remainder day by day."
    }
  ],
  "memory": [
    {
      "title": "Pay follows work",
      "body": "Wages ∝ work done, never days present alone."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "A is twice as efficient as B. Together they finish a job in 10 days. How long will B take alone?",
        "understanding": "Efficiencies are 2 : 1.",
        "concept": "Work = efficiency × time.",
        "method": "Together = 3 units of B.",
        "steps": [
          "Work = 3 × 10 = 30 B-days",
          "B alone = 30 days"
        ],
        "answer": "30 days"
      },
      {
        "question": "A can do a job in 10 days and B in 15 days. Together they finish it and are paid ₹5,000. What is A's share?",
        "understanding": "They work the same days.",
        "concept": "Ratio of efficiencies.",
        "method": "1/10 : 1/15 = 3 : 2.",
        "steps": [
          "A's share = 5000 × 3/5"
        ],
        "answer": "₹3,000"
      }
    ],
    "intermediate": [
      {
        "question": "A can do a job in 10 days and B in 15 days. They work on alternate days, A starting. In how many days is the job finished?",
        "understanding": "Work = 30 units: A does 3, B does 2.",
        "concept": "2-day cycles.",
        "method": "Each cycle = 5 units.",
        "steps": [
          "6 cycles = 30 units",
          "Days = 12"
        ],
        "answer": "12 days"
      },
      {
        "question": "4 men or 6 women can do a job in 12 days. How long will 2 men and 6 women take?",
        "understanding": "1 man = 1.5 women.",
        "concept": "Convert to women.",
        "method": "2 men + 6 women = 9 women.",
        "steps": [
          "Work = 6 × 12 = 72 woman-days",
          "Days = 72 / 9 = 8"
        ],
        "answer": "8 days"
      }
    ],
    "hard": [
      {
        "question": "A and B can do a job in 20 and 30 days. They start together, but A leaves 5 days before the end. How long does the job take?",
        "understanding": "Only B works in the last 5 days.",
        "concept": "Work backwards.",
        "method": "B does 5/30 = 1/6 at the end.",
        "steps": [
          "Together they do 5/6",
          "Together rate = 1/20 + 1/30 = 1/12",
          "Time together = 5/6 × 12 = 10 days",
          "Total = 10 + 5 = 15 days"
        ],
        "answer": "15 days"
      },
      {
        "question": "Pipes A and B fill a tank in 12 and 15 hours; a leak empties it in 20 hours. With all three open, how long does it take to fill the tank?",
        "understanding": "The leak subtracts.",
        "concept": "Net rate.",
        "method": "LCM 60 units.",
        "steps": [
          "A = 5, B = 4, leak = −3 units/hour",
          "Net = 6 units/hour",
          "Time = 60 / 6 = 10 hours"
        ],
        "answer": "10 hours"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Dividing wages by days worked rather than work done.",
      "fix": "Share in the ratio of work done."
    },
    {
      "mistake": "Assuming alternate-day jobs end on a full cycle.",
      "fix": "Check whether the last day is partial."
    }
  ],
  "strategy": [
    {
      "title": "Choose LCM units",
      "body": "They turn every rate into a whole number and make checking easy."
    }
  ],
  "practice": [
    {
      "question": "A is three times as efficient as B. Together they finish a job in 6 days. How long will A take alone?",
      "answer": "8 days"
    },
    {
      "question": "A can do a job in 12 days and B in 18 days. Together they finish it and are paid ₹4,500. What is B's share?",
      "answer": "₹1,800"
    },
    {
      "question": "A can do a job in 6 days and B in 12 days. They work on alternate days, A starting. In how many days is it finished?",
      "answer": "8 days"
    },
    {
      "question": "A and B together finish a job in 15 days; A alone takes 20 days. How long will B take alone?",
      "answer": "60 days"
    },
    {
      "question": "12 men can finish a job in 18 days. After 6 days, 4 more men join. In how many days in total is the job finished?",
      "answer": "15 days"
    }
  ]
};

export default content;
