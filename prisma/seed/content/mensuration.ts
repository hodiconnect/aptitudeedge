import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Find perimeter and area of rectangles, squares, triangles and circles.",
    "Find volume and surface area of cubes, cuboids, cylinders, cones and spheres.",
    "Handle changes in dimensions and their effect on area or volume.",
  ],
  introduction: `Mensuration is measurement of shapes. Two-dimensional figures have perimeter (boundary length) and area (surface covered). Three-dimensional solids have surface area and volume.

Use π = 22/7 when the radius is a multiple of 7; the arithmetic then comes out exactly. Otherwise use 3.14 or leave π in the answer if the options do.

When every length of a figure is multiplied by k, its area is multiplied by k² and its volume by k³. Doubling the radius of a circle makes its area four times larger.

Always check units: convert centimetres to metres before multiplying if the answer is asked in m², and remember 1 m³ = 1,000 litres.`,
  formulae: [
    { name: "Rectangle", formula: "Area = l × b; Perimeter = 2(l + b)" },
    { name: "Square", formula: "Area = a²; Diagonal = a√2" },
    { name: "Triangle", formula: "Area = ½ × base × height" },
    { name: "Circle", formula: "Area = πr²; Circumference = 2πr" },
    { name: "Cuboid", formula: "Volume = lbh; Surface = 2(lb + bh + hl)" },
    { name: "Cube", formula: "Volume = a³; Surface = 6a²" },
    { name: "Cylinder", formula: "Volume = πr²h; Curved surface = 2πrh" },
    { name: "Cone", formula: "Volume = ⅓πr²h" },
    { name: "Sphere", formula: "Volume = (4/3)πr³; Surface = 4πr²" },
  ],
  shortcuts: [
    { title: "Scale factor", body: "Lengths × k ⇒ area × k², volume × k³." },
    { title: "π with 7s", body: "If r is a multiple of 7, use 22/7 and cancel the 7 first." },
  ],
  memory: [
    { title: "Cone is a third", body: "A cone holds one-third of the cylinder with the same base and height." },
  ],
  examples: {
    easy: [
      {
        question: "Find the area of a rectangle 24 m long and 15 m wide.",
        understanding: "Length and breadth given.",
        concept: "Area = l × b.",
        method: "24 × 15.",
        steps: ["24 × 15 = 360"],
        answer: "360 m²",
      },
      {
        question: "Find the area of a circle of radius 14 cm (π = 22/7).",
        understanding: "Radius 14.",
        concept: "πr².",
        method: "22/7 × 14 × 14.",
        steps: ["22/7 × 196 = 22 × 28 = 616"],
        answer: "616 cm²",
      },
    ],
    intermediate: [
      {
        question: "Find the volume of a cylinder of radius 7 cm and height 10 cm (π = 22/7).",
        understanding: "Cylinder.",
        concept: "πr²h.",
        method: "22/7 × 49 × 10.",
        steps: ["22/7 × 49 = 154", "154 × 10 = 1,540"],
        answer: "1,540 cm³",
      },
    ],
    hard: [
      {
        question: "The length and breadth of a rectangle are each increased by 20%. By what percentage does its area increase?",
        understanding: "Both sides scale by 1.2.",
        concept: "Area scales by 1.2 × 1.2.",
        method: "1.44 − 1.",
        steps: ["1.2 × 1.2 = 1.44", "Increase = 44%"],
        answer: "44%",
      },
      {
        question: "A cuboid tank is 2 m × 1.5 m × 1 m. How many litres of water can it hold?",
        understanding: "Volume in m³, then litres.",
        concept: "1 m³ = 1,000 litres.",
        method: "2 × 1.5 × 1 × 1,000.",
        steps: ["Volume = 3 m³", "3 × 1,000 = 3,000 litres"],
        answer: "3,000 litres",
      },
    ],
  },
  mistakes: [
    { mistake: "Using diameter in place of radius.", fix: "Halve the diameter before using πr²." },
    { mistake: "Adding percentage increases of sides to get area change.", fix: "Multiply the scale factors: (1 + a)(1 + b) − 1." },
  ],
  strategy: [
    { title: "Units first", body: "Convert all lengths to the unit asked for before calculating." },
  ],
  practice: [
    { question: "Perimeter of a square of side 13 cm?", answer: "52 cm" },
    { question: "Volume of a cube of side 6 cm?", answer: "216 cm³" },
    { question: "Area of a triangle with base 18 cm and height 10 cm?", answer: "90 cm²" },
  ],
};

export default content;
