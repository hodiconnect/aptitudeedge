import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Share profit between partners in the ratio of their investments.",
    "Handle partners who invest for different lengths of time (capital × time).",
    "Account for a working partner's salary or commission before sharing profit.",
    "Work backwards from profit shares to find an unknown investment or time.",
  ],
  introduction: `When two or more people invest money in a business, they are partners and share the profit (or loss).

If all partners invest for the same time, profit is shared in the ratio of their investments. If A invests ₹40,000 and B invests ₹60,000, profit is shared 40 : 60 = 2 : 3.

If partners invest for different periods, what matters is capital × time, sometimes called 'money-months'. If A invests ₹40,000 for 12 months and B invests ₹60,000 for 6 months, the ratio is 40,000 × 12 : 60,000 × 6 = 4,80,000 : 3,60,000 = 4 : 3.

When a partner adds or withdraws money partway through the year, split that partner's contribution into pieces: (first amount × months) + (new amount × remaining months).

A working partner may receive a salary or a percentage of profit for managing the business. Pay this first, then divide the remaining profit in the capital-time ratio.`,
  formulae: [
    { name: "Same time", formula: "Profit ratio = C₁ : C₂ : C₃" },
    { name: "Different times", formula: "Profit ratio = C₁T₁ : C₂T₂ : C₃T₃" },
    { name: "Changing capital", formula: "Contribution = Σ (capital × months for that capital)" },
    { name: "Share of a partner", formula: "Share = (own C×T / total C×T) × Profit" },
    { name: "Working partner", formula: "Distribute salary/commission first, then the rest by ratio" },
  ],
  shortcuts: [
    { title: "Cancel common factors early", body: "40,000 × 12 : 60,000 × 6 → 4 × 12 : 6 × 6 → 48 : 36 → 4 : 3. Drop the thousands at once." },
    { title: "Late joiner", body: "A partner who joins after m months of a 12-month year invests for 12 − m months." },
    { title: "One share known", body: "If A's share is known, total profit = A's share × (sum of ratio terms) / A's term." },
  ],
  memory: [
    { title: "Money-months", body: "Think of each rupee-month as one ticket in a lottery for profit. More money or more months buys more tickets." },
    { title: "Salary first", body: "\"Pay the worker, then split the rest\" – never split before paying the working partner." },
  ],
  examples: {
    easy: [
      {
        question: "A and B invest ₹30,000 and ₹50,000 for a year. The profit is ₹16,000. Find B's share.",
        understanding: "Same time, different capitals.",
        concept: "Ratio of capitals.",
        method: "30 : 50 = 3 : 5.",
        steps: ["Total parts = 8", "B = 5/8 × 16,000 = 10,000"],
        answer: "₹10,000",
      },
    ],
    intermediate: [
      {
        question: "A starts a business with ₹45,000. After 3 months B joins with ₹60,000. At the end of the year the profit is ₹28,000. Find A's share.",
        understanding: "B invests for 9 months only.",
        concept: "Capital × time.",
        method: "45 × 12 : 60 × 9.",
        steps: ["540 : 540 = 1 : 1", "A's share = 28,000 / 2 = 14,000"],
        answer: "₹14,000",
      },
    ],
    hard: [
      {
        question: "A invests ₹20,000 and after 4 months adds ₹10,000 more. B invests ₹40,000 but withdraws ₹10,000 after 6 months. Find the ratio of their profits at the end of the year.",
        understanding: "Both partners change capital during the year.",
        concept: "Sum capital × months for each piece.",
        method: "A: 20 × 4 + 30 × 8; B: 40 × 6 + 30 × 6.",
        steps: ["A = 80 + 240 = 320", "B = 240 + 180 = 420", "Ratio = 320 : 420 = 16 : 21"],
        answer: "16 : 21",
      },
      {
        question: "A and B invest ₹50,000 and ₹30,000. A is the working partner and gets 10% of the profit for managing. The rest is shared by capital. If the total profit is ₹40,000, find A's total earnings.",
        understanding: "Pay A's 10% first.",
        concept: "Working partner commission, then ratio.",
        method: "Commission 4,000; remaining 36,000 in 5 : 3.",
        steps: ["Commission = 10% of 40,000 = 4,000", "Remaining = 36,000", "A's share = 5/8 × 36,000 = 22,500", "A's total = 22,500 + 4,000 = 26,500"],
        answer: "₹26,500",
      },
    ],
  },
  mistakes: [
    { mistake: "Ignoring the time factor when partners join late.", fix: "Always multiply capital by months invested." },
    { mistake: "Splitting the whole profit before paying the working partner's commission.", fix: "Deduct salary or commission first." },
  ],
  strategy: [
    { title: "Reduce before multiplying", body: "Divide capitals by their common factor first. It keeps numbers small and avoids arithmetic slips." },
    { title: "Sanity check", body: "The partner with the larger capital × time product must get the larger share." },
  ],
  practice: [
    { question: "A, B and C invest ₹20,000, ₹30,000 and ₹50,000 for a year. Profit ₹25,000. C's share?", answer: "₹12,500" },
    { question: "A invests ₹60,000 for 12 months, B ₹80,000 for 9 months. Profit ratio?", answer: "1 : 1" },
    { question: "A and B share profit 3 : 2. A's share is ₹18,000. Total profit?", answer: "₹30,000" },
  ],
};

export default content;
