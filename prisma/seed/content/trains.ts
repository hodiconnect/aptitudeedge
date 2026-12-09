import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Convert between km/h and m/s quickly.",
    "Find the time for a train to cross a pole, a platform, a person or another train.",
    "Use relative speed for trains moving in the same or opposite directions.",
    "Find the length or speed of a train from crossing data.",
  ],
  introduction: `Train problems are Time, Speed and Distance problems where the moving object has a length.

When a train passes a pole or a standing person, the front of the train has to travel the train's own length. When it passes a platform or a bridge, the distance covered is the train's length plus the platform's length.

When two trains pass each other, use relative speed. Moving in opposite directions, the speeds add. Moving in the same direction, subtract the smaller speed from the larger. The distance covered is the sum of the two lengths.

Speeds are usually given in km/h and lengths in metres, so convert: multiply km/h by 5/18 to get m/s, and m/s by 18/5 to get km/h.`,
  formulae: [
    { name: "Unit conversion", formula: "x km/h = x × 5/18 m/s;  y m/s = y × 18/5 km/h" },
    { name: "Passing a pole or person", formula: "Time = Train length / Speed" },
    { name: "Passing a platform", formula: "Time = (Train + Platform) / Speed" },
    { name: "Two trains, opposite directions", formula: "Time = (L₁ + L₂) / (S₁ + S₂)" },
    { name: "Two trains, same direction", formula: "Time = (L₁ + L₂) / (S₁ − S₂)" },
  ],
  shortcuts: [
    { title: "Multiples of 18", body: "36 km/h = 10 m/s, 54 = 15, 72 = 20, 90 = 25, 108 = 30. Memorise these to skip the conversion." },
    { title: "Pole and platform pair", body: "If a train crosses a pole in t₁ s and a platform of length P in t₂ s, its speed is P/(t₂ − t₁)." },
  ],
  memory: [
    { title: "Add the lengths, add or subtract speeds", body: "Opposite directions: speeds add. Same direction: speeds subtract. Lengths always add." },
    { title: "Five-eighteenths", body: "Going to m/s makes the number smaller: × 5/18." },
  ],
  examples: {
    easy: [
      {
        question: "A train 150 m long runs at 54 km/h. How long does it take to pass a pole?",
        understanding: "Distance = the train's own length.",
        concept: "Time = Length / Speed in m/s.",
        method: "54 km/h = 15 m/s.",
        steps: ["Speed = 54 × 5/18 = 15 m/s", "Time = 150 / 15 = 10 s"],
        answer: "10 seconds",
      },
    ],
    intermediate: [
      {
        question: "A 240 m train running at 72 km/h crosses a platform in 30 seconds. Find the length of the platform.",
        understanding: "Distance = train + platform.",
        concept: "Distance = Speed × Time.",
        method: "72 km/h = 20 m/s.",
        steps: ["Distance = 20 × 30 = 600 m", "Platform = 600 − 240 = 360 m"],
        answer: "360 m",
      },
      {
        question: "Two trains 120 m and 180 m long run in opposite directions at 40 km/h and 50 km/h. How long do they take to cross each other?",
        understanding: "Opposite directions, so speeds add.",
        concept: "Time = (L₁ + L₂)/(S₁ + S₂).",
        method: "Relative speed = 90 km/h = 25 m/s.",
        steps: ["Total length = 300 m", "Relative speed = 25 m/s", "Time = 300 / 25 = 12 s"],
        answer: "12 seconds",
      },
    ],
    hard: [
      {
        question: "A train crosses a pole in 12 seconds and a 300 m platform in 27 seconds. Find its length.",
        understanding: "The extra 15 seconds are spent covering the platform.",
        concept: "Speed = Platform / (t₂ − t₁).",
        method: "Find speed, then length.",
        steps: ["Speed = 300 / 15 = 20 m/s", "Length = 20 × 12 = 240 m"],
        answer: "240 m",
      },
    ],
  },
  mistakes: [
    { mistake: "Mixing km/h with metres.", fix: "Convert speed to m/s before using lengths in metres." },
    { mistake: "Forgetting the train's own length when crossing a platform.", fix: "Distance = train + platform, always." },
  ],
  strategy: [
    { title: "Convert once", body: "Convert all speeds at the start; work entirely in m and s." },
    { title: "Draw the fronts", body: "When stuck, sketch where the front and back of each train start and finish." },
  ],
  practice: [
    { question: "A 200 m train at 72 km/h crosses a 100 m bridge. Time taken?", answer: "15 seconds" },
    { question: "A train passes a pole in 9 seconds at 90 km/h. Find its length.", answer: "225 m" },
    { question: "Trains of 100 m and 150 m run in the same direction at 70 km/h and 52 km/h. Time for the faster to pass the slower?", answer: "50 seconds" },
  ],
};

export default content;
