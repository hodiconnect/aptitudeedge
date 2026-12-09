import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Find unit digits and remainders of large powers using cycles.",
    "Count factors, sums of factors and trailing zeros from prime factorisation.",
    "Combine HCF/LCM conditions with remainder conditions.",
    "Choose the fastest method under time pressure in advanced rounds."
  ],
  "introduction": "Advanced rounds (TCS Digital, Infosys Specialist, Accenture advanced) reuse the ideas of number systems and HCF/LCM, but combine two or three of them in one question.\n\nMost such problems reduce to one of four tools: the prime factorisation of a number, the repeating cycle of unit digits, remainders of powers (find a power that leaves remainder 1), and the least common multiple of the divisors.\n\nWork from the condition that is hardest to satisfy, then check the other conditions one by one. Always verify your final number against every condition in the question.",
  "formulae": [
    {
      "name": "Number of factors",
      "formula": "If N = p^a × q^b × r^c, factors = (a+1)(b+1)(c+1)"
    },
    {
      "name": "Sum of factors",
      "formula": "(1+p+…+p^a)(1+q+…+q^b)…"
    },
    {
      "name": "Trailing zeros of n!",
      "formula": "⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …"
    },
    {
      "name": "Same remainder r for divisors a, b, c",
      "formula": "N = k × LCM(a, b, c) + r"
    },
    {
      "name": "Greatest number leaving the same remainder",
      "formula": "HCF of the differences of the numbers"
    }
  ],
  "shortcuts": [
    {
      "title": "Unit digit cycles",
      "body": "2, 3, 7, 8 repeat every 4 powers; 4 and 9 every 2; 0, 1, 5, 6 never change. Use the power mod 4 (use 4 when the remainder is 0)."
    },
    {
      "title": "Remainder of a power",
      "body": "Find the smallest power that leaves remainder 1 (or −1), then reduce the exponent. Example: 2³ = 8 leaves 1 when divided by 7."
    }
  ],
  "memory": [
    {
      "title": "5s make zeros",
      "body": "Trailing zeros come from pairs of 2 and 5; 5s are rarer, so count the 5s."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "What is the unit digit of 7^95?",
        "understanding": "Only the last digit matters.",
        "concept": "Unit-digit cycle of 7: 7, 9, 3, 1.",
        "method": "Reduce the power mod 4.",
        "steps": [
          "95 ÷ 4 leaves remainder 3",
          "The 3rd term of the cycle is 3"
        ],
        "answer": "3"
      },
      {
        "question": "How many factors does 360 have?",
        "understanding": "Count all divisors.",
        "concept": "Prime factorisation.",
        "method": "(a+1)(b+1)(c+1).",
        "steps": [
          "360 = 2³ × 3² × 5",
          "Factors = 4 × 3 × 2 = 24"
        ],
        "answer": "24"
      }
    ],
    "intermediate": [
      {
        "question": "What is the remainder when 2^100 is divided by 7?",
        "understanding": "The number is too large to compute directly.",
        "concept": "Remainder cycles.",
        "method": "2³ leaves remainder 1 when divided by 7.",
        "steps": [
          "100 = 3 × 33 + 1",
          "2^100 = (2³)^33 × 2 leaves 1 × 2 = 2"
        ],
        "answer": "2"
      },
      {
        "question": "How many zeros are at the end of 125!?",
        "understanding": "Count the factors of 5.",
        "concept": "Legendre's formula.",
        "method": "⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋.",
        "steps": [
          "125/5 = 25",
          "125/25 = 5",
          "125/125 = 1",
          "Total = 31"
        ],
        "answer": "31"
      }
    ],
    "hard": [
      {
        "question": "Find the least number which leaves remainder 5 when divided by 6, 8 or 12, and is exactly divisible by 7.",
        "understanding": "Two conditions: a fixed remainder and divisibility.",
        "concept": "N = 24k + 5, where 24 = LCM(6, 8, 12).",
        "method": "Try k = 1, 2, 3, … until 7 divides N.",
        "steps": [
          "k = 1: 29 (no)",
          "k = 2: 53 (no)",
          "k = 3: 77 = 7 × 11 (yes)"
        ],
        "answer": "77",
        "alternative": "24 leaves 3 when divided by 7, so we need 3k + 5 to be a multiple of 7, giving k = 3."
      },
      {
        "question": "Find the sum of all the factors of 72.",
        "understanding": "Add every divisor, including 1 and 72.",
        "concept": "Sum-of-factors formula.",
        "method": "72 = 2³ × 3².",
        "steps": [
          "(1 + 2 + 4 + 8) = 15",
          "(1 + 3 + 9) = 13",
          "Sum = 15 × 13 = 195"
        ],
        "answer": "195"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using the power mod 4 = 0 as position 0 in a unit-digit cycle.",
      "fix": "When the remainder is 0, take the 4th (last) term of the cycle."
    },
    {
      "mistake": "Counting only ⌊n/5⌋ for trailing zeros.",
      "fix": "Also add ⌊n/25⌋, ⌊n/125⌋ and so on; 25 contributes two 5s."
    },
    {
      "mistake": "Taking the HCF of the numbers when they leave the same remainder.",
      "fix": "Take the HCF of their differences."
    }
  ],
  "strategy": [
    {
      "title": "Check, don't trust",
      "body": "After finding a number, test it against every condition. It takes ten seconds and catches most errors."
    },
    {
      "title": "Skip heavy arithmetic",
      "body": "If a step needs a big multiplication, there is almost always a cycle or remainder shortcut."
    }
  ],
  "practice": [
    {
      "question": "What is the unit digit of 3^47?",
      "answer": "7",
      "hint": "Cycle 3, 9, 7, 1; 47 leaves remainder 3 when divided by 4."
    },
    {
      "question": "What is the remainder when 5^30 is divided by 13?",
      "answer": "12",
      "hint": "5² = 25 leaves 12 (that is, −1)."
    },
    {
      "question": "How many zeros are at the end of 250!?",
      "answer": "62"
    },
    {
      "question": "How many factors does 1000 have?",
      "answer": "16"
    },
    {
      "question": "Find the greatest number that divides 136, 238 and 340 leaving the same remainder in each case.",
      "answer": "102",
      "hint": "HCF of the differences 102, 102 and 204."
    }
  ]
};

export default content;
