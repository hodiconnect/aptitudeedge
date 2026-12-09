import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Calculate simple interest, amount, principal, rate and time.",
    "Solve 'sum doubles / triples' problems instantly.",
    "Handle problems where the rate changes over time or sums are lent in parts.",
  ],
  introduction: `When you borrow money, the original sum is called the Principal (P). The extra money you pay for using it is Interest. Under simple interest, interest is charged only on the original principal, every year, at the same rate.

Simple Interest SI = P × R × T / 100, where R is the rate per cent per annum and T is the time in years. The Amount is A = P + SI.

Because interest is the same every year, simple interest grows in a straight line. If a sum earns ₹600 interest in 3 years, it earns ₹200 per year and ₹1,000 in 5 years.

If a sum becomes n times itself, the interest is (n − 1) × P. So R × T = (n − 1) × 100. A sum that doubles at 10% p.a. takes 10 years; it triples in 20 years.

Time must be in years. 9 months is 9/12 = 3/4 year. Days are divided by 365.`,
  formulae: [
    { name: "Simple interest", formula: "SI = P × R × T / 100" },
    { name: "Amount", formula: "A = P + SI = P(1 + RT/100)" },
    { name: "Principal", formula: "P = 100 × SI / (R × T)" },
    { name: "Rate", formula: "R = 100 × SI / (P × T)" },
    { name: "Time", formula: "T = 100 × SI / (P × R)" },
    { name: "Sum becomes n times", formula: "R × T = 100 (n − 1)" },
  ],
  shortcuts: [
    { title: "Per-year interest", body: "SI is linear: find interest for one year and scale. Amounts after 3 and 5 years are ₹X and ₹Y → yearly interest = (Y − X)/2." },
    { title: "Doubling rule", body: "Doubles in T years → rate = 100/T. Then becomes n times in (n − 1) × T years." },
  ],
  memory: [
    { title: "PRT over 100", body: "\"PRiTy hundred\" – P, R, T on top, 100 below." },
    { title: "Straight-line growth", body: "Picture simple interest as equal steps on a staircase: every year the same step." },
  ],
  examples: {
    easy: [
      {
        question: "Find the simple interest on ₹8,000 at 6% p.a. for 3 years.",
        understanding: "Direct SI calculation.",
        concept: "SI = PRT/100.",
        method: "Substitute values.",
        steps: ["8,000 × 6 × 3 / 100 = 1,440"],
        answer: "₹1,440",
      },
    ],
    intermediate: [
      {
        question: "A sum amounts to ₹7,200 in 3 years and ₹8,400 in 5 years at simple interest. Find the principal and the rate.",
        understanding: "Two amounts at different times; interest is linear.",
        concept: "Interest for 2 years = difference of amounts.",
        method: "Yearly SI = (8,400 − 7,200)/2.",
        steps: ["Yearly SI = 600", "SI for 3 years = 1,800", "P = 7,200 − 1,800 = 5,400", "R = 600/5,400 × 100 = 11.11%"],
        answer: "P = ₹5,400, R = 11 1/9 %",
      },
    ],
    hard: [
      {
        question: "A sum doubles itself in 8 years at simple interest. In how many years will it become 4 times itself?",
        understanding: "Doubling means SI = P.",
        concept: "R × T = 100(n − 1).",
        method: "Find R from doubling, then T for n = 4.",
        steps: ["R × 8 = 100 → R = 12.5%", "12.5 × T = 300 → T = 24 years"],
        answer: "24 years",
        alternative: "Interest of 1P takes 8 years, so 3P takes 3 × 8 = 24 years.",
      },
    ],
  },
  mistakes: [
    { mistake: "Using months directly as T.", fix: "Convert months to years (divide by 12)." },
    { mistake: "Confusing amount with interest.", fix: "Amount = Principal + Interest; read the question carefully." },
  ],
  strategy: [
    { title: "Linear thinking", body: "Most SI problems become trivial once you find the interest for one year." },
    { title: "Elimination", body: "SI questions often have one option equal to the amount instead of the interest. Double-check which is asked." },
  ],
  practice: [
    { question: "SI on ₹12,000 at 7.5% for 2 years?", answer: "₹1,800" },
    { question: "At what rate will ₹5,000 earn ₹1,200 in 4 years?", answer: "6%" },
    { question: "A sum triples in 15 years. Rate?", answer: "13 1/3 %" },
  ],
};

export default content;
