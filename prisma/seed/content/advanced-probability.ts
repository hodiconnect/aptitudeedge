import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Count outcomes for several coins, dice and cards.",
    "Use the complement rule for 'at least one' questions.",
    "Handle drawing without replacement and drawing from two bags.",
    "Solve conditional probability using a reduced sample space."
  ],
  "introduction": "Advanced probability questions combine several simple events. The key skill is choosing how to count.\n\nFor independent events (two coins, two bags, repeated die throws) multiply probabilities. For drawing without replacement, the second probability changes because one item is gone. For drawing several items at once, use combinations.\n\nFor 'at least one' questions, find the probability of none and subtract it from 1.\n\nIn conditional probability you are told something has already happened. Restrict the sample space to the outcomes where it happened, then count the favourable ones inside it: P(A | B) = P(A and B) / P(B).",
  "formulae": [
    {
      "name": "Complement",
      "formula": "P(at least one) = 1 − P(none)"
    },
    {
      "name": "Independent events",
      "formula": "P(A and B) = P(A) × P(B)"
    },
    {
      "name": "Without replacement",
      "formula": "P(1st A, 2nd B) = (a/n) × (b/(n − 1))"
    },
    {
      "name": "Conditional",
      "formula": "P(A | B) = P(A ∩ B) / P(B)"
    },
    {
      "name": "Exactly k heads in n tosses",
      "formula": "nCk / 2ⁿ"
    }
  ],
  "shortcuts": [
    {
      "title": "Two dice product",
      "body": "The product is odd only when both dice are odd: 9 of 36 outcomes. So P(even product) = 27/36 = 3/4."
    },
    {
      "title": "Same colour from two bags",
      "body": "P = P(both red) + P(both blue); add the products."
    }
  ],
  "memory": [
    {
      "title": "OR adds, AND multiplies",
      "body": "For mutually exclusive events add; for independent events multiply."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Three fair coins are tossed. What is the probability of getting exactly 2 heads?",
        "understanding": "8 equally likely outcomes.",
        "concept": "nCk / 2ⁿ.",
        "method": "3C2 / 8.",
        "steps": [
          "HHT, HTH, THH → 3 outcomes",
          "P = 3/8"
        ],
        "answer": "3/8"
      },
      {
        "question": "Two fair dice are thrown. What is the probability that the product of the numbers is even?",
        "understanding": "36 outcomes.",
        "concept": "Complement.",
        "method": "Odd product needs both dice odd.",
        "steps": [
          "Both odd: 3 × 3 = 9",
          "Even: 36 − 9 = 27",
          "P = 27/36 = 3/4"
        ],
        "answer": "3/4"
      }
    ],
    "intermediate": [
      {
        "question": "A fair die is thrown 3 times. What is the probability of getting at least one six?",
        "understanding": "'At least one' suggests the complement.",
        "concept": "1 − P(no six).",
        "method": "(5/6)³ = 125/216.",
        "steps": [
          "P(no six) = 125/216",
          "P = 1 − 125/216 = 91/216"
        ],
        "answer": "91/216"
      },
      {
        "question": "A bag has 5 red and 3 blue balls. Two balls are drawn one after the other without replacement. What is the probability that the first is red and the second is blue?",
        "understanding": "Order matters and the first ball is not returned.",
        "concept": "Multiply step by step.",
        "method": "5/8 × 3/7.",
        "steps": [
          "P(first red) = 5/8",
          "P(second blue) = 3/7",
          "P = 15/56"
        ],
        "answer": "15/56"
      }
    ],
    "hard": [
      {
        "question": "Two cards are drawn together from a pack of 52. What is the probability that both are kings?",
        "understanding": "Drawing together means combinations.",
        "concept": "favourable C / total C.",
        "method": "4C2 / 52C2.",
        "steps": [
          "4C2 = 6",
          "52C2 = 1326",
          "P = 6/1326 = 1/221"
        ],
        "answer": "1/221"
      },
      {
        "question": "Two fair dice are thrown and the sum is 8. What is the probability that at least one die shows 5?",
        "understanding": "The sum is already known to be 8.",
        "concept": "Reduced sample space.",
        "method": "List the outcomes with sum 8.",
        "steps": [
          "(2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes",
          "Those with a 5: (3,5), (5,3) → 2",
          "P = 2/5"
        ],
        "answer": "2/5"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using 1/2 × 1/2 for 'first red, second blue' without adjusting for the removed ball.",
      "fix": "Reduce both the total and the colour count after each draw."
    },
    {
      "mistake": "Using the full 36 outcomes in a conditional question.",
      "fix": "Only count outcomes where the given condition is true."
    },
    {
      "mistake": "Adding probabilities of events that can happen together.",
      "fix": "Subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B)."
    }
  ],
  "strategy": [
    {
      "title": "Write the sample space size first",
      "body": "Total outcomes (2ⁿ, 6ⁿ, nCr) anchor every answer and help eliminate options."
    },
    {
      "title": "Reduce fractions",
      "body": "Options are almost always in lowest terms."
    }
  ],
  "practice": [
    {
      "question": "Four fair coins are tossed. What is the probability of getting at least 2 heads?",
      "answer": "11/16"
    },
    {
      "question": "Bag X has 3 red and 2 blue balls; bag Y has 2 red and 3 blue balls. One ball is drawn from each. What is the probability that both are of the same colour?",
      "answer": "12/25"
    },
    {
      "question": "A box has 4 red and 5 blue balls. Three balls are drawn together. What is the probability that at least one is red?",
      "answer": "37/42",
      "hint": "1 − 5C3/9C3."
    },
    {
      "question": "Two cards are drawn together from a pack of 52. What is the probability that both are red?",
      "answer": "25/102"
    },
    {
      "question": "A can solve a problem with probability 1/3 and B with probability 1/4, independently. What is the probability that the problem is solved?",
      "answer": "1/2",
      "hint": "1 − (2/3)(3/4)."
    }
  ]
};

export default content;
