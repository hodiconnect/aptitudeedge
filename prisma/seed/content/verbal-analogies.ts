import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Identify the relationship in a word pair.",
    "Apply the same relationship to choose the matching pair.",
    "Recognise common relationship types."
  ],
  "introduction": "A verbal analogy gives a word pair and asks for another pair with the same relationship: Doctor : Hospital :: Teacher : School (person : workplace).\n\nCommon relationships: synonym (big : large), antonym (hot : cold), part–whole (petal : flower), worker–tool (carpenter : saw), worker–workplace (chef : kitchen), cause–effect (fire : smoke), category–member (fruit : mango), degree (warm : hot), and function (pen : write).\n\nState the relationship as a sentence (\"A doctor works in a hospital\"), then test each option with the same sentence.",
  "formulae": [
    {
      "name": "Method",
      "formula": "Make a sentence for the first pair; apply it to each option"
    }
  ],
  "shortcuts": [
    {
      "title": "Order matters",
      "body": "Tool : Worker is not the same as Worker : Tool; keep the direction."
    }
  ],
  "memory": [
    {
      "title": "Bridge sentence",
      "body": "A good bridge sentence makes the right option obvious."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Doctor : Hospital :: Teacher : ?",
        "understanding": "A doctor works in a hospital.",
        "concept": "Worker : workplace.",
        "method": "Apply to teacher.",
        "steps": [
          "A teacher works in a school"
        ],
        "answer": "School"
      }
    ],
    "intermediate": [
      {
        "question": "Petal : Flower :: Page : ?",
        "understanding": "A petal is part of a flower.",
        "concept": "Part : whole.",
        "method": "Apply to page.",
        "steps": [
          "A page is part of a book"
        ],
        "answer": "Book"
      }
    ],
    "hard": [
      {
        "question": "Warm : Hot :: Cool : ?",
        "understanding": "Hot is a stronger degree of warm.",
        "concept": "Degree.",
        "method": "Apply to cool.",
        "steps": [
          "A stronger degree of cool is cold"
        ],
        "answer": "Cold"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Reversing the relationship.",
      "fix": "Keep the same order as the original pair."
    }
  ],
  "strategy": [
    {
      "title": "Specific bridge",
      "body": "Make the bridge sentence specific enough that only one option fits."
    }
  ],
  "practice": [
    {
      "question": "Carpenter : Saw :: Painter : ?",
      "answer": "Brush"
    },
    {
      "question": "Fire : Smoke :: Rain : ?",
      "answer": "Flood"
    },
    {
      "question": "Bird : Nest :: Bee : ?",
      "answer": "Hive"
    }
  ]
};

export default content;
