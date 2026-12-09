import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Classify numbers (natural, whole, integer, rational, prime, composite).",
    "Apply divisibility rules for 2 to 11 quickly.",
    "Find remainders, unit digits and the number of factors of a number.",
    "Find sums of natural numbers, squares and cubes.",
  ],
  introduction: `Number Systems is the foundation of quantitative aptitude. Questions test how numbers behave: which numbers divide others, what remainder is left, and what the last digit of a large power is.

Natural numbers are 1, 2, 3, …; whole numbers add 0; integers add the negatives. A prime number has exactly two factors, 1 and itself. 1 is neither prime nor composite, and 2 is the only even prime.

Every number greater than 1 can be written as a product of primes in exactly one way (prime factorisation). From the factorisation N = a^p × b^q × c^r, the number of factors is (p + 1)(q + 1)(r + 1).

The unit digit of a power repeats in a cycle of at most 4. For example, powers of 7 end in 7, 9, 3, 1, 7, 9, …, so 7^n depends only on n mod 4.

When a number is divided by d, Dividend = Divisor × Quotient + Remainder, with 0 ≤ Remainder < Divisor.`,
  formulae: [
    { name: "Division", formula: "Dividend = Divisor × Quotient + Remainder" },
    { name: "Number of factors", formula: "N = a^p b^q c^r ⇒ (p + 1)(q + 1)(r + 1) factors" },
    { name: "Sum of first n natural numbers", formula: "n(n + 1)/2" },
    { name: "Sum of first n squares", formula: "n(n + 1)(2n + 1)/6" },
    { name: "Sum of first n cubes", formula: "[n(n + 1)/2]²" },
    { name: "Sum of first n odd numbers", formula: "n²" },
  ],
  shortcuts: [
    { title: "Divisibility by 3 and 9", body: "Add the digits. If the sum is divisible by 3 (or 9), so is the number." },
    { title: "Divisibility by 11", body: "Alternate sum of digits (from the right) must be 0 or a multiple of 11. 2,728: 8 − 2 + 7 − 2 = 11, so divisible." },
    { title: "Divisibility by 4 and 8", body: "Last two digits divisible by 4; last three divisible by 8." },
    { title: "Unit digit cycles", body: "2: 2,4,8,6. 3: 3,9,7,1. 7: 7,9,3,1. 8: 8,4,2,6. 4: 4,6. 9: 9,1. 0,1,5,6 never change." },
  ],
  memory: [
    { title: "Cycle of four", body: "For any unit digit, use the exponent mod 4 (treat remainder 0 as 4)." },
    { title: "Primes below 50", body: "2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47: fifteen primes." },
  ],
  examples: {
    easy: [
      {
        question: "Is 7,425 divisible by 9?",
        understanding: "Test divisibility by 9.",
        concept: "Digit sum rule.",
        method: "Add the digits.",
        steps: ["7 + 4 + 2 + 5 = 18", "18 is divisible by 9"],
        answer: "Yes, digit sum 18",
      },
      {
        question: "Find the sum of the first 20 natural numbers.",
        understanding: "1 + 2 + … + 20.",
        concept: "n(n + 1)/2.",
        method: "20 × 21 / 2.",
        steps: ["20 × 21 = 420", "420 / 2 = 210"],
        answer: "210",
      },
    ],
    intermediate: [
      {
        question: "Find the unit digit of 7^95.",
        understanding: "Only the last digit is needed.",
        concept: "Powers of 7 cycle 7, 9, 3, 1.",
        method: "95 mod 4.",
        steps: ["95 = 4 × 23 + 3", "Third term of the cycle = 3"],
        answer: "3",
      },
      {
        question: "How many factors does 360 have?",
        understanding: "Count all divisors.",
        concept: "Prime factorise, then (p + 1)(q + 1)(r + 1).",
        method: "360 = 2³ × 3² × 5.",
        steps: ["Exponents 3, 2, 1", "(3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24"],
        answer: "24",
      },
    ],
    hard: [
      {
        question: "A number when divided by 6 leaves remainder 4. What is the remainder when the square of the number is divided by 6?",
        understanding: "N = 6k + 4.",
        concept: "Remainders multiply.",
        method: "Square the remainder and reduce.",
        steps: ["N² leaves the same remainder as 4² = 16", "16 = 6 × 2 + 4"],
        answer: "4",
      },
    ],
  },
  mistakes: [
    { mistake: "Calling 1 a prime number.", fix: "A prime has exactly two factors; 1 has only one." },
    { mistake: "Using exponent mod 4 = 0 as position 0.", fix: "When the exponent is a multiple of 4, take the 4th term of the cycle." },
  ],
  strategy: [
    { title: "Work with remainders", body: "Replace big numbers by their remainders before multiplying or adding." },
    { title: "Check options by divisibility", body: "Many questions can be answered by testing each option with a divisibility rule." },
  ],
  practice: [
    { question: "Sum of the first 10 odd numbers?", answer: "100" },
    { question: "Unit digit of 3^42?", answer: "9" },
    { question: "Number of factors of 72?", answer: "12" },
  ],
};

export default content;
