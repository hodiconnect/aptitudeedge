import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Understand how compound interest differs from simple interest.",
    "Calculate amount and compound interest for annual, half-yearly and quarterly compounding.",
    "Find the difference between CI and SI for 2 and 3 years instantly.",
    "Solve growth, depreciation and 'sum becomes n times' problems.",
  ],
  introduction: `Under compound interest, the interest earned at the end of each period is added to the principal, and the next period's interest is calculated on this larger amount. In other words, you earn interest on interest.

If ₹10,000 is invested at 10% per annum compounded annually, the first year's interest is ₹1,000, giving ₹11,000. The second year's interest is 10% of ₹11,000 = ₹1,100, giving ₹12,100. Under simple interest you would have only ₹12,000. The extra ₹100 is the interest on the first year's interest.

The general formula is A = P(1 + R/100)ⁿ, where n is the number of compounding periods. Compound interest CI = A − P.

When interest is compounded half-yearly, the rate per period is R/2 and the number of periods is 2n. For quarterly compounding, the rate per period is R/4 and the number of periods is 4n.

For two years, the difference between CI and SI is P(R/100)². For three years it is P(R/100)²(3 + R/100). These come up very often in placement tests.

The same formula describes growth (population, bacteria, investments) and, with a minus sign, depreciation: V = P(1 − R/100)ⁿ.`,
  formulae: [
    { name: "Amount (annual compounding)", formula: "A = P(1 + R/100)ⁿ" },
    { name: "Compound interest", formula: "CI = A − P" },
    { name: "Half-yearly compounding", formula: "A = P(1 + R/200)²ⁿ" },
    { name: "Quarterly compounding", formula: "A = P(1 + R/400)⁴ⁿ" },
    { name: "Different rates each year", formula: "A = P(1 + R₁/100)(1 + R₂/100)(1 + R₃/100)" },
    { name: "CI − SI for 2 years", formula: "P(R/100)²" },
    { name: "CI − SI for 3 years", formula: "P(R/100)²(3 + R/100)" },
    { name: "Depreciation", formula: "V = P(1 − R/100)ⁿ" },
    { name: "Becomes x times in n years", formula: "Becomes xᵏ times in kn years" },
  ],
  shortcuts: [
    { title: "Effective rate for 2 years", body: "Two years at R% compound = R + R + R²/100 per cent (successive change). At 10%: 21%. At 20%: 44%." },
    { title: "Effective rate for 3 years at 10%", body: "33.1% (1.1³ = 1.331). Memorise 1.1² = 1.21, 1.1³ = 1.331, 1.2² = 1.44, 1.2³ = 1.728, 1.05² = 1.1025." },
    { title: "Doubling and tripling", body: "If a sum doubles in 4 years under CI, it becomes 4 times in 8 years and 8 times in 12 years (each doubling takes the same time)." },
    { title: "Find P from the CI−SI difference", body: "At 10% for 2 years, difference = P/100. So a difference of ₹50 means P = ₹5,000." },
  ],
  memory: [
    { title: "Interest on interest", body: "CI − SI for 2 years is just the interest on the first year's interest: P × R/100 × R/100." },
    { title: "Halve the rate, double the periods", body: "Half-yearly: R/2 and 2n. Quarterly: R/4 and 4n." },
    { title: "Power table", body: "Keep a small table of (1.05)ⁿ, (1.1)ⁿ, (1.2)ⁿ for n = 2, 3. Most exam questions use these rates." },
  ],
  examples: {
    easy: [
      {
        question: "Find the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually.",
        understanding: "Principal, rate and time are given; CI is needed.",
        concept: "A = P(1 + R/100)ⁿ, CI = A − P.",
        method: "Use 1.1² = 1.21.",
        steps: ["A = 10,000 × 1.21 = 12,100", "CI = 12,100 − 10,000 = 2,100"],
        answer: "₹2,100",
        alternative: "Effective 2-year rate = 10 + 10 + 1 = 21%, and 21% of 10,000 = 2,100.",
      },
      {
        question: "Find the amount on ₹8,000 at 5% per annum for 2 years, compounded annually.",
        understanding: "Amount (principal + interest) is required.",
        concept: "A = P(1 + R/100)ⁿ.",
        method: "1.05² = 1.1025.",
        steps: ["A = 8,000 × 1.1025 = 8,820"],
        answer: "₹8,820",
      },
    ],
    intermediate: [
      {
        question: "Find the compound interest on ₹16,000 at 10% per annum for 1 year, compounded half-yearly.",
        understanding: "Half-yearly compounding over 1 year means 2 periods at 5% each.",
        concept: "A = P(1 + R/200)²ⁿ.",
        method: "Rate per period 5%, 2 periods.",
        steps: ["A = 16,000 × 1.05² = 16,000 × 1.1025 = 17,640", "CI = 17,640 − 16,000 = 1,640"],
        answer: "₹1,640",
        alternative: "SI for the year would be 1,600; the extra 40 is interest on the first half-year's 800 at 5%.",
      },
      {
        question: "The difference between CI and SI on a sum for 2 years at 10% per annum is ₹50. Find the sum.",
        understanding: "Only the difference is given.",
        concept: "CI − SI (2 years) = P(R/100)².",
        method: "P × (1/10)² = 50.",
        steps: ["P/100 = 50", "P = 5,000"],
        answer: "₹5,000",
      },
    ],
    hard: [
      {
        question: "A sum of money doubles itself in 5 years at compound interest. In how many years will it become 8 times itself?",
        understanding: "Each doubling takes the same time under CI.",
        concept: "If x becomes 2x in n years, it becomes 2ᵏx in kn years.",
        method: "8 = 2³, so k = 3.",
        steps: ["8 times = 2³ times", "Time = 3 × 5 = 15 years"],
        answer: "15 years",
      },
      {
        question: "Find the difference between CI and SI on ₹10,000 for 3 years at 10% per annum.",
        understanding: "Three-year difference is required.",
        concept: "CI − SI (3 years) = P(R/100)²(3 + R/100).",
        method: "Substitute directly.",
        steps: ["P(R/100)² = 10,000 × 0.01 = 100", "× (3 + 0.1) = 100 × 3.1 = 310"],
        answer: "₹310",
        alternative: "CI = 10,000 × 0.331 = 3,310; SI = 3,000; difference 310.",
      },
    ],
  },
  mistakes: [
    { mistake: "Using the annual rate and years directly for half-yearly compounding.", fix: "Halve the rate and double the number of periods." },
    { mistake: "Reporting the amount when the question asks for compound interest.", fix: "CI = A − P. Re-read the last line of the question." },
    { mistake: "Thinking a sum that doubles in 5 years becomes 4 times in 10 years only under SI.", fix: "Under CI it becomes 4 times in 10 years; under SI it becomes 3 times in 10 years." },
  ],
  strategy: [
    { title: "Prefer effective rates", body: "Convert multi-year compounding into one effective percentage using successive change; one multiplication finishes the problem." },
    { title: "Elimination", body: "CI is always at least SI for the same P, R and n (equal for 1 year with annual compounding). Discard options smaller than SI." },
    { title: "Time management", body: "Standard 2- and 3-year CI questions should take under 45 seconds with the power table memorised." },
  ],
  practice: [
    { question: "CI on ₹5,000 at 20% per annum for 2 years?", answer: "₹2,200" },
    { question: "Amount on ₹10,000 at 10% per annum for 3 years?", answer: "₹13,310" },
    { question: "CI − SI on ₹20,000 for 2 years at 5%?", answer: "₹50" },
    { question: "A machine worth ₹1,00,000 depreciates 20% a year. Value after 2 years?", answer: "₹64,000" },
  ],
};

export default content;
