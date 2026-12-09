import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Use the inclusion–exclusion principle for two and three sets.",
    "Find the numbers in 'only', 'both' and 'neither' regions.",
    "Read Venn diagram region values to answer questions."
  ],
  "introduction": "A Venn diagram uses overlapping circles to show groups that share members.\n\nFor two groups A and B: n(A or B) = n(A) + n(B) − n(both). The overlap is subtracted because it was counted twice. People in neither group = total − n(A or B).\n\nFor three groups: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).\n\n\"Only A\" means in A but not in any other circle: n(A) − n(A∩B) for two groups.",
  "formulae": [
    {
      "name": "Two sets",
      "formula": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)"
    },
    {
      "name": "Neither",
      "formula": "Total − n(A ∪ B)"
    },
    {
      "name": "Only A",
      "formula": "n(A) − n(A ∩ B)"
    },
    {
      "name": "Three sets",
      "formula": "n(A∪B∪C) = ΣA − Σ(pairs) + n(A∩B∩C)"
    }
  ],
  "shortcuts": [
    {
      "title": "Fill from the centre",
      "body": "In three-set problems, write the triple overlap first, then the pairs, then the 'only' regions."
    }
  ],
  "memory": [
    {
      "title": "Add, subtract the overlap",
      "body": "Union = add the circles, subtract what you counted twice."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "In a group, 25 people like tea, 20 like coffee and 8 like both. How many like at least one?",
        "understanding": "Two overlapping groups.",
        "concept": "Inclusion–exclusion.",
        "method": "25 + 20 − 8.",
        "steps": [
          "25 + 20 = 45",
          "45 − 8 = 37"
        ],
        "answer": "37"
      }
    ],
    "intermediate": [
      {
        "question": "In a class of 60, 35 like cricket, 30 like football and 10 like neither. How many like both?",
        "understanding": "Neither is given.",
        "concept": "Union = total − neither.",
        "method": "Find the overlap.",
        "steps": [
          "Union = 60 − 10 = 50",
          "Both = 35 + 30 − 50 = 15"
        ],
        "answer": "15"
      },
      {
        "question": "Of 50 students, 30 study French and 12 study both French and German. How many study only French?",
        "understanding": "Only one region.",
        "concept": "Only A = A − both.",
        "method": "30 − 12.",
        "steps": [
          "30 − 12 = 18"
        ],
        "answer": "18"
      }
    ],
    "hard": [
      {
        "question": "In a survey, 40 read A, 35 read B, 30 read C, 15 read A and B, 12 read B and C, 10 read A and C, and 5 read all three. How many read at least one?",
        "understanding": "Three sets.",
        "concept": "Three-set formula.",
        "method": "Add singles, subtract pairs, add triple.",
        "steps": [
          "40 + 35 + 30 = 105",
          "15 + 12 + 10 = 37",
          "105 − 37 + 5 = 73"
        ],
        "answer": "73"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Forgetting to add back the triple overlap.",
      "fix": "It is subtracted three times in the pairs; add it back once."
    },
    {
      "mistake": "Treating 'likes tea' as 'likes only tea'.",
      "fix": "'Likes tea' includes people who also like coffee."
    }
  ],
  "strategy": [
    {
      "title": "Draw and fill",
      "body": "Draw the circles and write a number in every region; most questions are then just reading."
    }
  ],
  "practice": [
    {
      "question": "30 like apples, 25 like bananas, 10 like both. How many like at least one?",
      "answer": "45"
    },
    {
      "question": "Total 100; 60 in A, 50 in B, 20 in both. How many in neither?",
      "answer": "10"
    },
    {
      "question": "40 in A, 15 in A and B. How many in only A?",
      "answer": "25"
    }
  ]
};

export default content;
