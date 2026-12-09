import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Recognise rotation, reflection and counting patterns in figures.",
    "Find mirror and water images.",
    "Complete figure series and matrices."
  ],
  "introduction": "Non-verbal reasoning uses shapes instead of words or numbers. The same ideas as verbal reasoning apply: find the rule, then apply it.\n\nCommon rules: a shape rotates by a fixed angle (45°, 90°) each step; elements are added or removed one at a time; shading moves around corners; a figure is reflected.\n\nMirror image (mirror placed vertically on the right): left and right swap, top and bottom stay. Water image (mirror below): top and bottom swap, left and right stay.\n\nCounting figures: count systematically, by size (single parts, then combinations of two, and so on).",
  "formulae": [
    {
      "name": "Rotation",
      "formula": "Clockwise 90° four times returns to the start"
    },
    {
      "name": "Mirror (vertical)",
      "formula": "Left ↔ right; top and bottom unchanged"
    },
    {
      "name": "Water image",
      "formula": "Top ↔ bottom; left and right unchanged"
    }
  ],
  "shortcuts": [
    {
      "title": "Track one element",
      "body": "Follow a single dot or line through the series instead of the whole figure."
    }
  ],
  "memory": [
    {
      "title": "Mirror vs water",
      "body": "Mirror swaps sides; water flips upside down."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "An arrow points north and rotates 90° clockwise at each step. Which way does it point after 3 steps?",
        "understanding": "Rotation series.",
        "concept": "90° clockwise per step.",
        "method": "Track the arrow.",
        "steps": [
          "North → East → South → West"
        ],
        "answer": "West"
      }
    ],
    "intermediate": [
      {
        "question": "An arrow points east and rotates 45° anticlockwise at each step. Which way does it point after 2 steps?",
        "understanding": "45° per step.",
        "concept": "Two steps = 90° anticlockwise.",
        "method": "Track the arrow.",
        "steps": [
          "East → North-East → North"
        ],
        "answer": "North"
      }
    ],
    "hard": [
      {
        "question": "A clock face shows 3:00. What time does its mirror image (vertical mirror) show?",
        "understanding": "Mirror time.",
        "concept": "Subtract from 11:60.",
        "method": "11:60 − 3:00.",
        "steps": [
          "11:60 − 3:00 = 8:60 = 9:00"
        ],
        "answer": "9:00"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Confusing mirror and water images.",
      "fix": "Mirror on the side: left–right swap. Water below: top–bottom swap."
    }
  ],
  "strategy": [
    {
      "title": "Eliminate",
      "body": "Most options differ in one element; eliminate by checking one feature at a time."
    }
  ],
  "practice": [
    {
      "question": "An arrow pointing south rotates 180°. Which way does it point?",
      "answer": "North"
    },
    {
      "question": "An arrow pointing west rotates 90° clockwise. Which way does it point?",
      "answer": "North"
    },
    {
      "question": "Mirror image of a clock showing 9:00?",
      "answer": "3:00"
    }
  ]
};

export default content;
