import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Translate relation statements into a family tree.",
    "Identify relations across generations, including in-laws and cousins.",
    "Use gender symbols to avoid errors."
  ],
  "introduction": "Blood relation questions describe a family in short statements and ask how two people are related.\n\nDraw a family tree as you read. Put each generation on its own row; join married couples with a horizontal double line and parents to children with vertical lines. Mark males with + (or a square) and females with − (or a circle).\n\nKey relations: a parent's brother is an uncle, a parent's sister is an aunt, a sibling's son is a nephew, a sibling's daughter is a niece, and a parent's sibling's child is a cousin. A spouse's parent is a parent-in-law; a child's spouse is a son- or daughter-in-law; a spouse's sibling or a sibling's spouse is a brother- or sister-in-law.\n\nThe gender of the person whose relation is asked usually comes from the statement itself (\"A is the brother of B\" tells you A is male, but not B's gender).",
  "formulae": [
    {
      "name": "Generation rule",
      "formula": "Each 'parent of' step moves one generation up; each 'child of' step moves one down"
    },
    {
      "name": "Uncle / aunt",
      "formula": "Parent's brother / sister"
    },
    {
      "name": "Cousin",
      "formula": "Parent's sibling's child"
    }
  ],
  "shortcuts": [
    {
      "title": "Work from the end",
      "body": "For 'How is A related to D', start the tree at D and add people towards A."
    }
  ],
  "memory": [
    {
      "title": "In-law means by marriage",
      "body": "Every in-law relation passes through exactly one marriage."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "A is the father of B. B is the father of C. How is A related to C?",
        "understanding": "Two generations.",
        "concept": "Father of father.",
        "method": "Chain the relations.",
        "steps": [
          "A → B: father",
          "B → C: father",
          "A is two generations above C, male"
        ],
        "answer": "Grandfather"
      }
    ],
    "intermediate": [
      {
        "question": "P is the brother of Q. Q is the mother of R. How is P related to R?",
        "understanding": "P is the sibling of R's parent.",
        "concept": "Parent's brother.",
        "method": "Identify the relation.",
        "steps": [
          "Q is R's mother",
          "P is Q's brother",
          "Mother's brother = uncle"
        ],
        "answer": "Uncle"
      },
      {
        "question": "X is the husband of Y. Y is the daughter of Z. How is X related to Z?",
        "understanding": "Marriage plus parent.",
        "concept": "Daughter's husband.",
        "method": "Identify the relation.",
        "steps": [
          "Y is Z's daughter",
          "X is Y's husband",
          "Daughter's husband = son-in-law"
        ],
        "answer": "Son-in-law"
      }
    ],
    "hard": [
      {
        "question": "M is the son of N. N is the sister of O. O is the father of P. How is M related to P?",
        "understanding": "Children of siblings.",
        "concept": "Cousins.",
        "method": "Trace through N and O.",
        "steps": [
          "N and O are siblings",
          "M is N's child, P is O's child",
          "Children of siblings are cousins"
        ],
        "answer": "Cousin"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Assuming a gender that is not stated.",
      "fix": "Only the gendered word in a statement tells you that person's gender."
    },
    {
      "mistake": "Reversing the direction of a relation.",
      "fix": "Read 'A is the X of B' as an arrow from A to B."
    }
  ],
  "strategy": [
    {
      "title": "Always draw",
      "body": "A tree with symbols takes ten seconds and prevents most errors."
    }
  ],
  "practice": [
    {
      "question": "A is the sister of B. B is the son of C. How is A related to C?",
      "answer": "Daughter"
    },
    {
      "question": "D is the mother of E. E is the wife of F. How is D related to F?",
      "answer": "Mother-in-law"
    },
    {
      "question": "G is the son of H. H is the brother of I. How is G related to I?",
      "answer": "Nephew"
    }
  ]
};

export default content;
