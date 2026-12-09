import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Express and simplify ratios, and combine ratios such as A:B and B:C into A:B:C.",
    "Divide a quantity in a given ratio.",
    "Use proportion, mean proportional and third/fourth proportional.",
    "Solve problems where ratios change after adding or removing quantities.",
  ],
  introduction: `A ratio compares two quantities of the same kind by division. If a class has 30 boys and 20 girls, the ratio of boys to girls is 30 : 20 = 3 : 2. A ratio has no unit and can be simplified like a fraction.

To divide a quantity in the ratio a : b, split it into a + b equal parts. ₹1,000 divided in the ratio 3 : 2 gives 3/5 × 1,000 = ₹600 and 2/5 × 1,000 = ₹400.

When two ratios share a term, make the common term equal. If A : B = 2 : 3 and B : C = 4 : 5, multiply the first by 4 and the second by 3 so that B becomes 12 in both: A : B : C = 8 : 12 : 15.

A proportion says two ratios are equal: a : b = c : d, which means ad = bc (product of extremes = product of means). Here d is the fourth proportional. In a : b = b : c, b is the mean proportional (b = √(ac)) and c is the third proportional (c = b²/a).

Many problems change a ratio by adding or removing something. Write the quantities as multiples of an unknown, say 3x and 5x, form one equation from the new condition, and solve for x.`,
  formulae: [
    { name: "Divide N in a : b", formula: "First = aN/(a + b), second = bN/(a + b)" },
    { name: "Combine A:B and B:C", formula: "Make B equal in both, then read A : B : C" },
    { name: "Proportion", formula: "a : b = c : d ⇔ ad = bc" },
    { name: "Fourth proportional to a, b, c", formula: "d = bc/a" },
    { name: "Third proportional to a, b", formula: "c = b²/a" },
    { name: "Mean proportional of a, c", formula: "b = √(ac)" },
    { name: "Duplicate / triplicate ratio", formula: "a² : b², a³ : b³" },
    { name: "Compounded ratio of a:b and c:d", formula: "ac : bd" },
  ],
  shortcuts: [
    { title: "Unit method", body: "If A : B = 3 : 5 and B gets ₹200 more than A, then 2 units = 200, so 1 unit = 100 and A = 300, B = 500." },
    { title: "Chain ratios quickly", body: "For A:B = a:b and B:C = c:d, A:B:C = ac : bc : bd." },
    { title: "Check with the total", body: "After dividing, add the parts; they must equal the original total." },
  ],
  memory: [
    { title: "Extremes and means", body: "In a : b :: c : d, a and d are the outer 'extremes', b and c the inner 'means'. Outer product = inner product." },
    { title: "Parts thinking", body: "Read 3 : 5 as '3 parts and 5 parts, 8 parts in all'." },
  ],
  examples: {
    easy: [
      {
        question: "Divide ₹1,200 between Ravi and Meera in the ratio 3 : 5.",
        understanding: "Total and ratio are given.",
        concept: "Share = ratio term / sum of terms × total.",
        method: "3 + 5 = 8 parts.",
        steps: ["1 part = 1,200 / 8 = 150", "Ravi = 3 × 150 = 450", "Meera = 5 × 150 = 750"],
        answer: "Ravi ₹450, Meera ₹750",
      },
      {
        question: "Find the fourth proportional to 4, 6 and 10.",
        understanding: "4 : 6 = 10 : d.",
        concept: "Product of extremes = product of means.",
        method: "d = bc/a.",
        steps: ["4d = 6 × 10 = 60", "d = 15"],
        answer: "15",
      },
    ],
    intermediate: [
      {
        question: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
        understanding: "Two ratios share B.",
        concept: "Make B the same in both.",
        method: "LCM of 3 and 4 is 12.",
        steps: ["A : B = 8 : 12", "B : C = 12 : 15", "A : B : C = 8 : 12 : 15"],
        answer: "8 : 12 : 15",
      },
      {
        question: "Two numbers are in the ratio 3 : 5. If 9 is added to each, the ratio becomes 3 : 4. Find the numbers.",
        understanding: "A changed ratio gives one equation.",
        concept: "Write the numbers as 3x and 5x.",
        method: "(3x + 9)/(5x + 9) = 3/4.",
        steps: ["4(3x + 9) = 3(5x + 9)", "12x + 36 = 15x + 27", "3x = 9, x = 3", "Numbers: 9 and 15"],
        answer: "9 and 15",
      },
    ],
    hard: [
      {
        question: "A bag has ₹1, 50 paise and 25 paise coins in the ratio 5 : 6 : 8, worth ₹210 in total. How many 50 paise coins are there?",
        understanding: "The ratio is of number of coins, not of value.",
        concept: "Convert counts to value: 5x × 1 + 6x × 0.5 + 8x × 0.25.",
        method: "Value per 'set' = 5 + 3 + 2 = ₹10.",
        steps: ["10x = 210", "x = 21", "50 paise coins = 6 × 21 = 126"],
        answer: "126",
      },
      {
        question: "Find the mean proportional between 9 and 64.",
        understanding: "9 : b = b : 64.",
        concept: "b = √(ac).",
        method: "√(9 × 64).",
        steps: ["9 × 64 = 576", "√576 = 24"],
        answer: "24",
      },
    ],
  },
  mistakes: [
    { mistake: "Treating a ratio of coin counts as a ratio of values.", fix: "Multiply each count by its coin value before adding." },
    { mistake: "Combining A:B and B:C without equalising B.", fix: "Scale both ratios so that B has the same number." },
    { mistake: "Adding the same number to both terms and assuming the ratio is unchanged.", fix: "Adding equal amounts changes the ratio; only multiplying both terms keeps it." },
  ],
  strategy: [
    { title: "Options as multiples", body: "The answer must fit the ratio. If numbers are in 3 : 5, both must be multiples of the same x; eliminate options that are not." },
    { title: "Time management", body: "Direct division-in-ratio questions should take 20–30 seconds." },
  ],
  practice: [
    { question: "Divide 360 in the ratio 4 : 5.", answer: "160 and 200" },
    { question: "Third proportional to 8 and 12?", answer: "18" },
    { question: "A : B = 3 : 4, B : C = 6 : 7. Find A : C.", answer: "9 : 14" },
    { question: "Salaries are in the ratio 2 : 3. If each gets ₹4,000 more, the ratio becomes 38 : 55. Find the smaller salary.", answer: "₹34,000" },
  ],
};

export default content;
