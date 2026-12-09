import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Track direction after a sequence of left and right turns.",
    "Find the final distance and direction from the starting point.",
    "Use the Pythagoras theorem for diagonal distances."
  ],
  "introduction": "Direction problems describe a walk with turns and ask where the person ends up or which way they face.\n\nDraw axes: North up, East right. A right turn is 90° clockwise; a left turn is 90° anticlockwise. Facing North, a right turn faces East; facing East, a right turn faces South.\n\nKeep a running position as (east, north) coordinates. At the end, the straight-line distance from the start is √(x² + y²), and the direction is read from the signs of x and y (for example x > 0, y > 0 is North-East).",
  "formulae": [
    {
      "name": "Distance",
      "formula": "√(x² + y²)"
    },
    {
      "name": "Turns",
      "formula": "Right: N→E→S→W→N; Left: N→W→S→E→N"
    }
  ],
  "shortcuts": [
    {
      "title": "Cancel opposite moves",
      "body": "Add all north moves and subtract south moves; do the same for east and west. Only the net values matter."
    }
  ],
  "memory": [
    {
      "title": "Never Eat Soggy Waffles",
      "body": "Clockwise from the top: North, East, South, West."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "A man walks 4 km north and then 3 km east. How far is he from the starting point?",
        "understanding": "Two perpendicular moves.",
        "concept": "Pythagoras.",
        "method": "√(4² + 3²).",
        "steps": [
          "16 + 9 = 25",
          "√25 = 5"
        ],
        "answer": "5 km"
      }
    ],
    "intermediate": [
      {
        "question": "A girl faces North. She turns right, then right again, then left. Which direction is she facing now?",
        "understanding": "Sequence of turns.",
        "concept": "Right = clockwise, Left = anticlockwise.",
        "method": "Track each turn.",
        "steps": [
          "North → right → East",
          "East → right → South",
          "South → left → East"
        ],
        "answer": "East"
      },
      {
        "question": "Ravi walks 10 m south, turns left and walks 6 m, then turns left and walks 10 m. How far and in which direction is he from the start?",
        "understanding": "Track coordinates.",
        "concept": "Facing south, left is east; facing east, left is north.",
        "method": "Sum the moves.",
        "steps": [
          "South 10: (0, −10)",
          "East 6: (6, −10)",
          "North 10: (6, 0)"
        ],
        "answer": "6 m East"
      }
    ],
    "hard": [
      {
        "question": "A cyclist rides 12 km east and then 5 km north. How far is he from the start, and in which direction?",
        "understanding": "Two perpendicular moves.",
        "concept": "Pythagoras and quadrant.",
        "method": "√(144 + 25).",
        "steps": [
          "√169 = 13",
          "x > 0, y > 0 → North-East"
        ],
        "answer": "13 km, North-East"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Turning left or right relative to the page instead of the walker.",
      "fix": "Turn relative to the direction the person is currently facing."
    }
  ],
  "strategy": [
    {
      "title": "Always sketch",
      "body": "A quick sketch with arrows avoids most errors."
    }
  ],
  "practice": [
    {
      "question": "Facing East, a man turns 90° anticlockwise. Which way does he face?",
      "answer": "North"
    },
    {
      "question": "Walk 6 km north, then 8 km east. Distance from start?",
      "answer": "10 km"
    },
    {
      "question": "Facing South, a girl turns left twice. Which way does she face?",
      "answer": "North"
    }
  ]
};

export default content;
