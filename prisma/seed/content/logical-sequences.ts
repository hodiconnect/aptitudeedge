import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Arrange words in dictionary order.",
    "Arrange items in a meaningful logical order (stages, sizes, processes).",
    "Answer position questions about the arranged sequence."
  ],
  "introduction": "Logical sequence questions ask you to put words in an order. There are two common types.\n\nDictionary order: compare letter by letter from the left. The first letter that differs decides the order. If one word is the start of another (PLAN, PLANT), the shorter word comes first.\n\nMeaningful order: put items in the natural order of size, stages of life, a process, or time. For example, Seed → Plant → Flower → Fruit.",
  "formulae": [
    {
      "name": "Dictionary rule",
      "formula": "Compare the first differing letter; a prefix comes before the longer word"
    }
  ],
  "shortcuts": [
    {
      "title": "Group by first letter",
      "body": "Group words by their first letter, then sort each group."
    }
  ],
  "memory": [
    {
      "title": "Prefix first",
      "body": "CAR comes before CARD, CARE and CART."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Arrange in dictionary order and find the word that comes first: Mango, Apple, Banana, Cherry.",
        "understanding": "Different first letters.",
        "concept": "Dictionary order.",
        "method": "Sort by the first letter.",
        "steps": [
          "A, B, C, M"
        ],
        "answer": "Apple"
      }
    ],
    "intermediate": [
      {
        "question": "Which word comes third in dictionary order: Plant, Plane, Plan, Plank?",
        "understanding": "Shared prefix PLAN.",
        "concept": "Prefix first, then the next letter.",
        "method": "Plan, Plane, Plank, Plant.",
        "steps": [
          "Third = Plank"
        ],
        "answer": "Plank"
      }
    ],
    "hard": [
      {
        "question": "Arrange in a meaningful order: 1. Adult 2. Infant 3. Teenager 4. Child",
        "understanding": "Stages of life.",
        "concept": "Natural order.",
        "method": "Youngest to oldest.",
        "steps": [
          "Infant → Child → Teenager → Adult"
        ],
        "answer": "2, 4, 3, 1"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Ignoring the prefix rule.",
      "fix": "A word that is the start of another comes first."
    }
  ],
  "strategy": [
    {
      "title": "Write the order",
      "body": "Write the full order once; it answers every position question."
    }
  ],
  "practice": [
    {
      "question": "First in dictionary order: Zebra, Yak, Xerus, Wolf",
      "answer": "Wolf"
    },
    {
      "question": "Last in dictionary order: Cart, Card, Care, Car",
      "answer": "Cart"
    },
    {
      "question": "Order: 1. Flower 2. Seed 3. Fruit 4. Plant",
      "answer": "2, 4, 1, 3"
    }
  ]
};

export default content;
