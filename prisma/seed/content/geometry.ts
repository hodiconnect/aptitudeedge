import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Use angle facts: straight line, triangle, parallel lines and polygons.",
    "Apply the Pythagoras theorem and recognise Pythagorean triples.",
    "Use properties of similar triangles and circles.",
  ],
  introduction: `Placement geometry is mostly about angles, triangles and circles.

Angles on a straight line add to 180°, angles around a point add to 360°, and the angles of a triangle add to 180°. An exterior angle of a triangle equals the sum of the two opposite interior angles.

The interior angles of a polygon with n sides add to (n − 2) × 180°. In a regular polygon each exterior angle is 360°/n.

In a right triangle, hypotenuse² = sum of the squares of the other two sides (Pythagoras). Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25, and their multiples.

Similar triangles have equal angles and proportional sides; the ratio of their areas is the square of the ratio of sides.

In a circle, the angle at the centre is twice the angle at the circumference on the same arc, and the angle in a semicircle is 90°.`,
  formulae: [
    { name: "Triangle angle sum", formula: "A + B + C = 180°" },
    { name: "Polygon interior sum", formula: "(n − 2) × 180°" },
    { name: "Regular polygon exterior angle", formula: "360°/n" },
    { name: "Pythagoras", formula: "c² = a² + b²" },
    { name: "Similar triangles", formula: "Area ratio = (side ratio)²" },
    { name: "Diagonals of a polygon", formula: "n(n − 3)/2" },
  ],
  shortcuts: [
    { title: "Triples", body: "Spot 3-4-5, 5-12-13, 8-15-17, 7-24-25 (and multiples) to skip square roots." },
    { title: "Exterior angle", body: "Number of sides of a regular polygon = 360 / exterior angle." },
  ],
  memory: [
    { title: "180 everywhere", body: "Line = 180, triangle = 180, co-interior angles between parallel lines = 180." },
  ],
  examples: {
    easy: [
      {
        question: "Two angles of a triangle are 65° and 45°. Find the third angle.",
        understanding: "Angle sum of a triangle.",
        concept: "A + B + C = 180°.",
        method: "180 − 65 − 45.",
        steps: ["65 + 45 = 110", "180 − 110 = 70"],
        answer: "70°",
      },
    ],
    intermediate: [
      {
        question: "The two shorter sides of a right triangle are 9 cm and 12 cm. Find the hypotenuse.",
        understanding: "Right triangle.",
        concept: "Pythagoras.",
        method: "√(81 + 144).",
        steps: ["81 + 144 = 225", "√225 = 15"],
        answer: "15 cm",
        alternative: "9-12-15 is 3 × (3-4-5).",
      },
      {
        question: "Find the sum of the interior angles of a hexagon.",
        understanding: "n = 6.",
        concept: "(n − 2) × 180.",
        method: "4 × 180.",
        steps: ["(6 − 2) × 180 = 720"],
        answer: "720°",
      },
    ],
    hard: [
      {
        question: "Each exterior angle of a regular polygon is 24°. How many diagonals does it have?",
        understanding: "Find n first.",
        concept: "n = 360/exterior; diagonals = n(n − 3)/2.",
        method: "n = 15.",
        steps: ["n = 360/24 = 15", "Diagonals = 15 × 12 / 2 = 90"],
        answer: "90",
      },
    ],
  },
  mistakes: [
    { mistake: "Applying Pythagoras to a triangle that is not right-angled.", fix: "Check for the right angle first." },
    { mistake: "Using side ratio for area ratio of similar figures.", fix: "Square the side ratio." },
  ],
  strategy: [
    { title: "Draw it", body: "Even a rough sketch prevents most angle mistakes." },
  ],
  practice: [
    { question: "Each interior angle of a regular octagon?", answer: "135°" },
    { question: "Hypotenuse of a right triangle with legs 8 and 15?", answer: "17" },
    { question: "Number of diagonals of a decagon?", answer: "35" },
  ],
};

export default content;
