import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Test syllogism conclusions with Venn diagrams.",
    "Solve two- and three-set Venn problems.",
    "Decide data sufficiency for multi-statement questions."
  ],
  "introduction": "Advanced analytical questions combine syllogisms, set counting and data sufficiency.\n\nFor syllogisms, a conclusion follows only if it is true in every possible diagram that fits the statements. Draw the most basic diagram, then try to break each conclusion with another valid diagram.\n\nFor sets, use n(A ∪ B) = n(A) + n(B) − n(A ∩ B), and its three-set form. The people outside every set are the total minus the union.\n\nIn data sufficiency, you decide whether the statements give enough information, not what the answer is. Test each statement alone, then both together.",
  "formulae": [
    {
      "name": "Two sets",
      "formula": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)"
    },
    {
      "name": "Three sets",
      "formula": "n(A ∪ B ∪ C) = ΣA − Σ(A∩B) + n(A∩B∩C)"
    },
    {
      "name": "Only A (three sets)",
      "formula": "n(A) − n(A∩B) − n(A∩C) + n(A∩B∩C)"
    }
  ],
  "shortcuts": [
    {
      "title": "Some is two-way",
      "body": "'Some A are B' also means 'Some B are A'."
    },
    {
      "title": "All is one-way",
      "body": "'All A are B' gives 'Some B are A', never 'All B are A'."
    }
  ],
  "memory": [
    {
      "title": "Break it to test it",
      "body": "A conclusion fails if you can draw even one valid diagram where it is false."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Statements: All cats are animals. All animals are living things. Conclusions: I. All cats are living things. II. Some living things are cats. Which conclusion(s) follow?",
        "understanding": "Two 'All' statements chain.",
        "concept": "Venn diagrams.",
        "method": "Nest the circles.",
        "steps": [
          "Cats inside animals inside living things",
          "I follows; II follows by conversion"
        ],
        "answer": "Both I and II follow"
      }
    ],
    "intermediate": [
      {
        "question": "In a group of 60, 35 like tea, 30 like coffee and 10 like neither. How many like both?",
        "understanding": "Two overlapping sets.",
        "concept": "Union formula.",
        "method": "Union = 60 − 10 = 50.",
        "steps": [
          "50 = 35 + 30 − both",
          "Both = 15"
        ],
        "answer": "15"
      },
      {
        "question": "What is the value of x? I. x + y = 12. II. x − y = 4.",
        "understanding": "Two unknowns.",
        "concept": "Data sufficiency.",
        "method": "Each alone has many solutions.",
        "steps": [
          "Alone: not sufficient",
          "Together: x = 8"
        ],
        "answer": "Both together are sufficient"
      }
    ],
    "hard": [
      {
        "question": "Of 100 students, 50 take Maths, 40 Physics and 30 Chemistry; 15 take Maths and Physics, 10 Physics and Chemistry, 12 Maths and Chemistry, and 5 take all three. How many take none of these?",
        "understanding": "Three overlapping sets.",
        "concept": "Three-set union.",
        "method": "Subtract the union from 100.",
        "steps": [
          "Union = 50 + 40 + 30 − 15 − 10 − 12 + 5 = 88",
          "None = 100 − 88 = 12"
        ],
        "answer": "12"
      },
      {
        "question": "Statements: Some pens are books. No books are bags. Conclusions: I. Some pens are not bags. II. No pens are bags. Which conclusion(s) follow?",
        "understanding": "'Some' followed by 'No'.",
        "concept": "Venn diagrams.",
        "method": "The pens that are books cannot be bags.",
        "steps": [
          "I is always true",
          "II can fail: other pens may be bags"
        ],
        "answer": "Only conclusion I follows"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Reading 'All A are B' as 'All B are A'.",
      "fix": "Only 'Some B are A' follows."
    },
    {
      "mistake": "Solving the data sufficiency question fully.",
      "fix": "Stop as soon as you know whether a unique answer exists."
    }
  ],
  "strategy": [
    {
      "title": "Draw, don't imagine",
      "body": "A quick sketch avoids most syllogism errors."
    },
    {
      "title": "Fill Venn diagrams from the centre",
      "body": "Start with the all-three region and work outwards."
    }
  ],
  "practice": [
    {
      "question": "80 people each speak Hindi or English or both; 50 speak Hindi and 45 speak English. How many speak both?",
      "answer": "15"
    },
    {
      "question": "Using the 100-student data above, how many take only Maths?",
      "answer": "28"
    },
    {
      "question": "Statements: All pens are books. Some books are bags. Conclusions: I. Some pens are bags. II. Some bags are books. Which conclusion(s) follow?",
      "answer": "Only conclusion II follows"
    },
    {
      "question": "What is the value of the positive integer x? I. 2x = 14. II. x² = 49.",
      "answer": "Each statement alone is sufficient"
    }
  ]
};

export default content;
