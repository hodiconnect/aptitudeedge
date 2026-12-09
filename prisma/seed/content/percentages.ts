import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Convert fluently between percentages, fractions and decimals.",
    "Calculate percentage increase, decrease and percentage change.",
    "Apply successive percentage changes with the a + b + ab/100 rule.",
    "Solve population, depreciation and consumption-expenditure problems.",
    "Answer 'what percent more/less' questions without confusing the base.",
  ],
  introduction: `Per cent means 'per hundred'. 25% means 25 out of every 100, which is 25/100 = 1/4 = 0.25. A percentage is just a fraction with denominator 100, so every percentage question is really a fraction question.

To find x% of a number N, compute N × x/100. For example 15% of 240 = 240 × 15/100 = 36. A faster way is to split: 10% of 240 = 24 and 5% = 12, so 15% = 36.

Percentage change always compares with the ORIGINAL value: change = (new − old)/old × 100. If a price rises from 80 to 100, the increase is 20/80 = 25%. If it then falls back from 100 to 80, the decrease is 20/100 = 20%. The base changed, so the percentages differ.

If A is x% more than B, then B is less than A by x/(100 + x) × 100 per cent. Example: if A is 25% more than B, B is 25/125 = 20% less than A.

Successive changes multiply. An increase of a% followed by b% gives a net change of a + b + ab/100 per cent (use negative values for decreases). A 20% rise followed by a 20% fall gives 20 − 20 − 400/100 = −4%, a net loss of 4%.

Population and depreciation follow the same idea repeated each year: P × (1 + r/100)ⁿ for growth and P × (1 − r/100)ⁿ for decline.`,
  formulae: [
    { name: "x% of N", formula: "N × x / 100" },
    { name: "Percentage change", formula: "(New − Old) / Old × 100" },
    { name: "A is x% more than B; B less than A by", formula: "x / (100 + x) × 100 %" },
    { name: "A is x% less than B; B more than A by", formula: "x / (100 − x) × 100 %" },
    { name: "Successive change a% then b%", formula: "Net = a + b + ab/100 %" },
    { name: "Population after n years", formula: "P(1 + r/100)ⁿ" },
    { name: "Depreciation after n years", formula: "V(1 − r/100)ⁿ" },
    { name: "Price up r%, keep expenditure same", formula: "Reduce consumption by r/(100 + r) × 100 %" },
  ],
  shortcuts: [
    { title: "Fraction equivalents", body: "1/2 = 50%, 1/3 = 33⅓%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16⅔%, 1/7 ≈ 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8⅓%. Use these to turn percentages into quick divisions." },
    { title: "Swap trick", body: "x% of y = y% of x. 16% of 25 = 25% of 16 = 4." },
    { title: "Build from 10% and 1%", body: "For 37% of 460: 10% = 46, so 30% = 138; 1% = 4.6, so 7% = 32.2; total 170.2." },
    { title: "Multiplying factor", body: "Increase by 15% → multiply by 1.15. Decrease by 15% → multiply by 0.85. Chains of changes become a single product." },
  ],
  memory: [
    { title: "Base is the 'from'", body: "'Percentage change FROM 80 TO 100' – the number after FROM is the denominator." },
    { title: "a + b + ab/100", body: "Say it as 'add, add, then add the product over hundred'. Plug signed values for decreases." },
    { title: "Fraction ladder", body: "Learn 1/n as a ladder: 50, 33.3, 25, 20, 16.7, 14.3, 12.5, 11.1, 10, 9.1, 8.3 for n = 2 to 12." },
  ],
  examples: {
    easy: [
      {
        question: "What is 35% of 640?",
        understanding: "Find a percentage of a number.",
        concept: "x% of N = N × x/100.",
        method: "Split 35% = 25% + 10%.",
        steps: ["25% of 640 = 160", "10% of 640 = 64", "Total = 224"],
        answer: "224",
      },
      {
        question: "A salary rises from ₹25,000 to ₹28,000. Find the percentage increase.",
        understanding: "Percentage change from old to new value.",
        concept: "Change ÷ original × 100.",
        method: "Base = 25,000.",
        steps: ["Increase = 3,000", "3,000 / 25,000 × 100 = 12%"],
        answer: "12%",
      },
    ],
    intermediate: [
      {
        question: "The price of an item is increased by 20% and then decreased by 10%. Find the net percentage change.",
        understanding: "Two successive changes on the same quantity.",
        concept: "Successive percentage change.",
        method: "Net = a + b + ab/100 with a = 20, b = −10.",
        steps: ["20 − 10 + (20 × −10)/100", "= 10 − 2 = 8"],
        answer: "Net increase of 8%",
        alternative: "1.2 × 0.9 = 1.08 → 8% increase.",
      },
      {
        question: "If A's income is 25% more than B's, by what percentage is B's income less than A's?",
        understanding: "Comparing in the reverse direction changes the base.",
        concept: "B less than A by x/(100 + x) × 100.",
        method: "x = 25.",
        steps: ["25 / 125 × 100 = 20%"],
        answer: "20%",
        alternative: "Let B = 100, A = 125. Difference 25 out of A = 125 → 20%.",
      },
    ],
    hard: [
      {
        question: "The price of sugar rises by 25%. By what percentage must a family reduce consumption so that expenditure is unchanged?",
        understanding: "Expenditure = price × consumption must stay constant.",
        concept: "If price is multiplied by 5/4, consumption must be multiplied by 4/5.",
        method: "Reduction = r/(100 + r) × 100.",
        steps: ["25 / 125 × 100 = 20%"],
        answer: "20%",
      },
      {
        question: "A town's population is 1,25,000. It increases by 4% in the first year and decreases by 5% in the second year. Find the population after two years.",
        understanding: "Two successive changes on the population.",
        concept: "Multiplying factors.",
        method: "1,25,000 × 1.04 × 0.95.",
        steps: ["1,25,000 × 1.04 = 1,30,000", "1,30,000 × 0.95 = 1,23,500"],
        answer: "1,23,500",
        alternative: "Net change = 4 − 5 − 0.2 = −1.2%; 1,25,000 × 0.988 = 1,23,500.",
      },
    ],
  },
  mistakes: [
    { mistake: "Using the new value as the base for percentage change.", fix: "Always divide by the original value." },
    { mistake: "Adding successive percentages directly (20% + 20% = 40%).", fix: "Use a + b + ab/100: 20% then 20% is 44%." },
    { mistake: "Assuming '25% more' and '25% less' are reversible.", fix: "Reverse comparisons use a different base; compute x/(100 ± x)." },
  ],
  strategy: [
    { title: "Time management", body: "Direct percentage calculations should take under 20 seconds with the 10%/1% method." },
    { title: "Assume 100", body: "Whenever no actual value is given, start with 100. Percentages then read off directly." },
    { title: "Elimination", body: "After an increase then an equal-sized decrease, the result is always below the original. Eliminate any option above it." },
  ],
  practice: [
    { question: "Find 12.5% of 968.", answer: "121" },
    { question: "A number is increased by 30% and then by 10%. Net change?", answer: "43% increase" },
    { question: "If B is 20% less than A, A is what percent more than B?", answer: "25%" },
    { question: "A machine worth ₹50,000 depreciates 10% per year. Value after 2 years?", answer: "₹40,500" },
  ],
};

export default content;
