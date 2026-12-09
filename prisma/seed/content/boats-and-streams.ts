import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Find downstream and upstream speeds from boat speed and stream speed.",
    "Recover boat and stream speeds from downstream and upstream speeds.",
    "Solve round-trip and time-comparison problems.",
  ],
  introduction: `A boat moving with the current (downstream) gets help from the stream; moving against it (upstream), the stream slows it down.

If the boat's speed in still water is b and the stream's speed is s, then downstream speed = b + s and upstream speed = b − s.

Reversing this, b = (downstream + upstream)/2 and s = (downstream − upstream)/2.

Most questions give distances and times. Convert each leg into a speed with Speed = Distance / Time, then apply these relations.`,
  formulae: [
    { name: "Downstream speed", formula: "D = b + s" },
    { name: "Upstream speed", formula: "U = b − s" },
    { name: "Boat speed", formula: "b = (D + U) / 2" },
    { name: "Stream speed", formula: "s = (D − U) / 2" },
    { name: "Round trip time", formula: "d/(b + s) + d/(b − s)" },
  ],
  shortcuts: [
    { title: "Half-sum, half-difference", body: "Given D and U, the boat is the half-sum and the stream the half-difference. D = 18, U = 10 gives b = 14, s = 4." },
    { title: "Same distance, time ratio", body: "For the same distance, time upstream : time downstream = D : U." },
  ],
  memory: [
    { title: "Down adds, up subtracts", body: "Downstream the river pushes (add); upstream it resists (subtract)." },
  ],
  examples: {
    easy: [
      {
        question: "A boat's speed in still water is 15 km/h and the stream flows at 3 km/h. Find its downstream and upstream speeds.",
        understanding: "b = 15, s = 3.",
        concept: "D = b + s, U = b − s.",
        method: "Add and subtract.",
        steps: ["Downstream = 15 + 3 = 18 km/h", "Upstream = 15 − 3 = 12 km/h"],
        answer: "18 km/h and 12 km/h",
      },
    ],
    intermediate: [
      {
        question: "A boat goes 36 km downstream in 3 hours and 24 km upstream in 3 hours. Find the speed of the stream.",
        understanding: "Find D and U first.",
        concept: "s = (D − U)/2.",
        method: "D = 12, U = 8.",
        steps: ["D = 36/3 = 12 km/h", "U = 24/3 = 8 km/h", "s = (12 − 8)/2 = 2 km/h"],
        answer: "2 km/h",
      },
      {
        question: "A man rows at 10 km/h in still water. The stream flows at 2 km/h. How long does he take to row 24 km upstream?",
        understanding: "Upstream speed = 10 − 2.",
        concept: "Time = Distance / Speed.",
        method: "24 / 8.",
        steps: ["Upstream speed = 8 km/h", "Time = 24 / 8 = 3 hours"],
        answer: "3 hours",
      },
    ],
    hard: [
      {
        question: "A boat at 12 km/h in still water takes 6 hours to go 32 km downstream and come back. Find the speed of the stream.",
        understanding: "Round trip of 32 km each way.",
        concept: "32/(12 + s) + 32/(12 − s) = 6.",
        method: "Simplify: 768 = 6(144 − s²).",
        steps: ["32(12 − s) + 32(12 + s) = 6(144 − s²)", "768 = 864 − 6s²", "s² = 16, s = 4 km/h"],
        answer: "4 km/h",
      },
    ],
  },
  mistakes: [
    { mistake: "Using the still-water speed for a leg.", fix: "Every leg is either b + s or b − s; still-water speed is never used directly." },
    { mistake: "Averaging round-trip speeds arithmetically.", fix: "Compute each leg's time separately, then add." },
  ],
  strategy: [
    { title: "Back-substitute", body: "For round-trip equations, try the options for s; usually only one gives a whole-number time." },
  ],
  practice: [
    { question: "Downstream speed 20 km/h, upstream speed 12 km/h. Boat speed in still water?", answer: "16 km/h" },
    { question: "Downstream 22 km/h, upstream 14 km/h. Stream speed?", answer: "4 km/h" },
    { question: "Boat 9 km/h, stream 3 km/h. Time to go 36 km downstream?", answer: "3 hours" },
  ],
};

export default content;
