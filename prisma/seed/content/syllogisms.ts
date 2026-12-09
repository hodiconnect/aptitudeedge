import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Represent All, Some, No and Some-not statements with Venn diagrams.",
    "Decide whether a conclusion definitely follows.",
    "Recognise complementary pairs that give an 'either–or' answer."
  ],
  "introduction": "A syllogism gives two or more statements and asks which conclusions definitely follow. Treat every statement as true even if it sounds absurd.\n\nThe four statement types are: All A are B; Some A are B; No A is B; Some A are not B.\n\nA conclusion follows only if it is true in every possible diagram that fits the statements. If you can draw even one valid diagram where it is false, it does not follow.\n\nUseful facts: \"All A are B\" also gives \"Some A are B\" and \"Some B are A\". \"Some A are B\" gives \"Some B are A\". \"No A is B\" gives \"No B is A\".\n\nEither–or case: if two conclusions are about the same pair of terms, neither follows alone, and exactly one of them must always be true (for example \"Some A are C\" and \"No A is C\"), the answer is \"Either I or II follows\".",
  "formulae": [
    {
      "name": "All + All",
      "formula": "All A are B, All B are C ⇒ All A are C"
    },
    {
      "name": "Some + All",
      "formula": "Some A are B, All B are C ⇒ Some A are C"
    },
    {
      "name": "All + No",
      "formula": "All A are B, No B is C ⇒ No A is C"
    },
    {
      "name": "Some + No",
      "formula": "Some A are B, No B is C ⇒ Some A are not C"
    }
  ],
  "shortcuts": [
    {
      "title": "Possibility test",
      "body": "To reject a conclusion, find one diagram that satisfies the statements but breaks the conclusion."
    }
  ],
  "memory": [
    {
      "title": "Some + Some = nothing",
      "body": "Two 'Some' statements never give a definite conclusion between the outer terms."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Statements: All cats are animals. All animals are living things. Conclusions: I. All cats are living things. II. Some living things are cats.",
        "understanding": "Two All statements.",
        "concept": "All + All, and conversion.",
        "method": "Chain, then convert.",
        "steps": [
          "All cats are living things (I follows)",
          "All cats are living things ⇒ some living things are cats (II follows)"
        ],
        "answer": "Both I and II follow"
      }
    ],
    "intermediate": [
      {
        "question": "Statements: Some pens are books. All books are bags. Conclusions: I. Some pens are bags. II. All bags are pens.",
        "understanding": "Some + All.",
        "concept": "Some A are B, All B are C ⇒ Some A are C.",
        "method": "Check each conclusion.",
        "steps": [
          "I: Some pens are bags (follows)",
          "II: a diagram with extra bags outside pens is possible (does not follow)"
        ],
        "answer": "Only conclusion I follows"
      }
    ],
    "hard": [
      {
        "question": "Statements: Some chairs are tables. Some tables are desks. Conclusions: I. Some chairs are desks. II. No chairs are desks.",
        "understanding": "Some + Some gives no definite link between chairs and desks.",
        "concept": "Complementary pair.",
        "method": "Test both.",
        "steps": [
          "Neither I nor II is certain alone",
          "Exactly one of them must be true"
        ],
        "answer": "Either I or II follows"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using real-world knowledge.",
      "fix": "Use only the given statements."
    },
    {
      "mistake": "Converting 'All A are B' to 'All B are A'.",
      "fix": "It converts only to 'Some B are A'."
    }
  ],
  "strategy": [
    {
      "title": "Draw the minimal diagram",
      "body": "Draw the statements with the least overlap allowed, then test each conclusion."
    }
  ],
  "practice": [
    {
      "question": "All roses are flowers. No flowers are trees. Conclusion: No roses are trees. Does it follow?",
      "answer": "Follows"
    },
    {
      "question": "Some boys are students. All students are smart. Conclusion: Some boys are smart. Does it follow?",
      "answer": "Follows"
    },
    {
      "question": "All pens are pencils. Conclusion: All pencils are pens. Does it follow?",
      "answer": "Does not follow"
    }
  ]
};

export default content;
