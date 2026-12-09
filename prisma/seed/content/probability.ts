import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Write the sample space for coins, dice and cards.",
    "Compute P(E) = favourable outcomes / total outcomes.",
    "Use complement, addition and multiplication rules.",
    "Solve problems on drawing balls and cards with and without replacement.",
  ],
  introduction: `Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain).

When all outcomes are equally likely, P(E) = number of favourable outcomes / total number of outcomes.

Standard sample spaces: a coin has 2 outcomes; two coins have 4; a die has 6; two dice have 36. A pack of cards has 52 cards: 4 suits of 13, with 26 red and 26 black cards, 12 face cards (J, Q, K of each suit) and 4 aces.

The complement rule: P(not E) = 1 − P(E). This is the quickest way to handle "at least one".

For independent events, P(A and B) = P(A) × P(B). For any two events, P(A or B) = P(A) + P(B) − P(A and B).

When drawing several items at once, count favourable selections and total selections with combinations.`,
  formulae: [
    { name: "Probability", formula: "P(E) = favourable / total" },
    { name: "Complement", formula: "P(not E) = 1 − P(E)" },
    { name: "Addition rule", formula: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)" },
    { name: "Independent events", formula: "P(A ∩ B) = P(A) × P(B)" },
    { name: "Drawing r items", formula: "P = (favourable C) / (total C)" },
  ],
  shortcuts: [
    { title: "Two-dice sums", body: "Number of ways to get sum s (2 ≤ s ≤ 7) is s − 1; for 8 ≤ s ≤ 12 it is 13 − s. Sum 7 has 6 ways, the most." },
    { title: "At least one", body: "P(at least one head in n tosses) = 1 − (1/2)ⁿ." },
  ],
  memory: [
    { title: "Cards: 52 = 4 × 13", body: "26 red (hearts, diamonds), 26 black (spades, clubs), 12 face cards, 4 aces." },
  ],
  examples: {
    easy: [
      {
        question: "A die is thrown. What is the probability of getting an even number?",
        understanding: "6 outcomes, 3 of them even.",
        concept: "favourable / total.",
        method: "3/6.",
        steps: ["Even: 2, 4, 6 → 3 outcomes", "P = 3/6 = 1/2"],
        answer: "1/2",
      },
      {
        question: "A card is drawn from a pack of 52. What is the probability that it is a king?",
        understanding: "4 kings in 52 cards.",
        concept: "favourable / total.",
        method: "4/52.",
        steps: ["P = 4/52 = 1/13"],
        answer: "1/13",
      },
    ],
    intermediate: [
      {
        question: "Two dice are thrown. What is the probability that the sum is 8?",
        understanding: "36 outcomes.",
        concept: "Count favourable pairs.",
        method: "(2,6), (3,5), (4,4), (5,3), (6,2).",
        steps: ["5 favourable outcomes", "P = 5/36"],
        answer: "5/36",
      },
      {
        question: "Three coins are tossed. What is the probability of getting at least one head?",
        understanding: "8 outcomes.",
        concept: "Complement.",
        method: "1 − P(no heads).",
        steps: ["P(TTT) = 1/8", "P = 1 − 1/8 = 7/8"],
        answer: "7/8",
      },
    ],
    hard: [
      {
        question: "A bag has 5 red and 4 blue balls. Two balls are drawn at random. What is the probability that both are red?",
        understanding: "Drawing 2 together from 9.",
        concept: "Combinations.",
        method: "5C2 / 9C2.",
        steps: ["5C2 = 10", "9C2 = 36", "P = 10/36 = 5/18"],
        answer: "5/18",
      },
    ],
  },
  mistakes: [
    { mistake: "Counting (2,6) and (6,2) as the same outcome with two dice.", fix: "The dice are different; 36 ordered outcomes." },
    { mistake: "Adding probabilities of events that overlap.", fix: "Subtract the overlap: P(A) + P(B) − P(A ∩ B)." },
  ],
  strategy: [
    { title: "Simplify last", body: "Count carefully, then reduce the fraction; options are usually given in lowest terms." },
  ],
  practice: [
    { question: "Probability of a red card from a pack of 52?", answer: "1/2" },
    { question: "Two dice: probability that the sum is 7?", answer: "1/6" },
    { question: "Bag with 3 white and 5 black balls: probability one drawn ball is white?", answer: "3/8" },
  ],
};

export default content;
