import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Convert 'days to finish' into 'work per day' and back.",
    "Find the time taken when people work together, or join and leave midway.",
    "Use the LCM (total work units) method to avoid fractions.",
    "Solve efficiency and man-days problems (M₁D₁H₁/W₁ = M₂D₂H₂/W₂).",
  ],
  introduction: `If A can finish a job in 10 days, A does 1/10 of the job each day. This 'rate of work' idea is the heart of the chapter.

When people work together, their daily rates add. If A takes 10 days and B takes 15 days, together they do 1/10 + 1/15 = 1/6 of the job per day, so they finish in 6 days.

The LCM method avoids fractions. Take the total work as the LCM of the days, here LCM(10, 15) = 30 units. A does 3 units a day and B does 2 units a day. Together 5 units a day, so 30/5 = 6 days.

Efficiency is just the work rate. If A is twice as efficient as B, A takes half the time B takes.

For groups of workers, total work is proportional to men × days × hours. If 10 men working 8 hours a day finish a job in 12 days, the job is 10 × 12 × 8 = 960 man-hours. This gives M₁D₁H₁/W₁ = M₂D₂H₂/W₂.`,
  formulae: [
    { name: "Work per day", formula: "If a job takes n days, daily work = 1/n" },
    { name: "Together", formula: "1/T = 1/a + 1/b ⇒ T = ab/(a + b)" },
    { name: "Three people", formula: "1/T = 1/a + 1/b + 1/c" },
    { name: "A and B together T, A alone a", formula: "B alone = aT/(a − T)" },
    { name: "Man-days", formula: "M₁D₁H₁/W₁ = M₂D₂H₂/W₂" },
    { name: "Efficiency", formula: "Time ∝ 1/efficiency" },
  ],
  shortcuts: [
    { title: "LCM method", body: "Total work = LCM of the given days. Each person's daily units = total ÷ own days. Everything becomes whole numbers." },
    { title: "Two people, ab/(a + b)", body: "10 and 15 days → 150/25 = 6 days. Works for any two workers or pipes." },
    { title: "Pair rates", body: "If A+B take x, B+C take y, C+A take z days, then 2(A+B+C) = 1/x + 1/y + 1/z." },
  ],
  memory: [
    { title: "Rates add, times don't", body: "Never add days. Add daily work (rates), then invert." },
    { title: "Units picture", body: "Picture the job as a wall of 30 bricks. A lays 3 bricks a day, B lays 2." },
  ],
  examples: {
    easy: [
      {
        question: "A can finish a work in 12 days and B in 24 days. In how many days can they finish it together?",
        understanding: "Two rates add.",
        concept: "T = ab/(a + b).",
        method: "LCM 24 units.",
        steps: ["A = 2 units/day, B = 1 unit/day", "Together 3 units/day", "24 / 3 = 8 days"],
        answer: "8 days",
      },
    ],
    intermediate: [
      {
        question: "A and B together can finish a work in 12 days. A alone can finish it in 20 days. How long will B alone take?",
        understanding: "Combined rate and one individual rate are known.",
        concept: "B's rate = combined − A's rate.",
        method: "LCM(12, 20) = 60 units.",
        steps: ["A+B = 5 units/day, A = 3 units/day", "B = 2 units/day", "B alone = 60 / 2 = 30 days"],
        answer: "30 days",
      },
      {
        question: "10 men can build a wall in 12 days working 8 hours a day. How many days will 8 men take working 10 hours a day?",
        understanding: "Same work, different men and hours.",
        concept: "M₁D₁H₁ = M₂D₂H₂.",
        method: "10 × 12 × 8 = 8 × D × 10.",
        steps: ["960 = 80D", "D = 12"],
        answer: "12 days",
      },
    ],
    hard: [
      {
        question: "A can do a work in 15 days and B in 20 days. They work together for 4 days, then A leaves. In how many more days will B finish the remaining work?",
        understanding: "Joint work for 4 days, then B alone.",
        concept: "LCM units.",
        method: "Total 60 units; A = 4/day, B = 3/day.",
        steps: ["4 days together = 4 × 7 = 28 units", "Remaining = 32 units", "B takes 32 / 3 = 10⅔ days"],
        answer: "10⅔ days",
      },
      {
        question: "A is twice as efficient as B. Together they finish a work in 14 days. How long would A take alone?",
        understanding: "Efficiency ratio 2 : 1.",
        concept: "Work per day in units.",
        method: "A = 2 units/day, B = 1 unit/day.",
        steps: ["Total = 3 × 14 = 42 units", "A alone = 42 / 2 = 21 days"],
        answer: "21 days",
      },
    ],
  },
  mistakes: [
    { mistake: "Adding days instead of rates.", fix: "Convert to work per day (or units per day) before combining." },
    { mistake: "Forgetting work already done before someone leaves.", fix: "Subtract completed units first, then divide the remainder by the remaining rate." },
  ],
  strategy: [
    { title: "Always LCM", body: "Pick total work = LCM of the days. It turns every step into whole-number arithmetic." },
    { title: "Sanity check", body: "Two people together must finish faster than the faster person alone." },
  ],
  practice: [
    { question: "A: 10 days, B: 15 days, C: 30 days. Together?", answer: "5 days" },
    { question: "12 men finish a job in 18 days. How many days for 27 men?", answer: "8 days" },
    { question: "A and B take 8 days together; A alone takes 12. B alone?", answer: "24 days" },
  ],
};

export default content;
