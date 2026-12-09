import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Treat inlet pipes as positive work and outlet pipes (leaks) as negative work.",
    "Find the time to fill or empty a tank with several pipes open together.",
    "Solve problems where pipes are opened or closed part-way through.",
    "Use the LCM (capacity units) method to avoid fractions.",
  ],
  introduction: `Pipes and Cisterns is Time and Work with a sign. A pipe that fills a tank does positive work; a pipe or leak that empties it does negative work.

If pipe A fills a tank in a hours, it fills 1/a of the tank each hour. If pipe B empties it in b hours, it removes 1/b each hour. With both open, the net rate is 1/a − 1/b per hour, and the time to fill is the reciprocal of that rate.

The quickest method is to take the tank capacity as the LCM of the individual times. Every pipe then fills or empties a whole number of units per hour, and you only add and subtract integers.

When pipes are opened or closed at different times, split the time into intervals. Add up the work done in each interval until the tank is full.`,
  formulae: [
    { name: "Filling rate", formula: "Pipe that fills in a hours fills 1/a per hour" },
    { name: "Two inlets together", formula: "Time = ab / (a + b)" },
    { name: "Inlet with outlet", formula: "Time to fill = ab / (b − a), where a < b (outlet slower)" },
    { name: "Leak alone", formula: "If a pipe takes a hours alone and t hours with a leak, the leak empties the tank in at / (t − a) hours" },
  ],
  shortcuts: [
    { title: "LCM capacity", body: "Take capacity = LCM of all times. A 12-hour pipe and a 20-hour leak: capacity 60, rates +5 and −3, net +2, time 30 hours." },
    { title: "Sign check", body: "If the net rate is negative, the tank empties; if zero, it never fills." },
  ],
  memory: [
    { title: "Inlet plus, outlet minus", body: "Write every pipe with its sign first; the rest is addition." },
    { title: "Rates add, times don't", body: "Never add or subtract the hours themselves. Add the rates (units per hour)." },
  ],
  examples: {
    easy: [
      {
        question: "Pipe A can fill a tank in 10 hours and pipe B in 15 hours. How long will they take together?",
        understanding: "Two inlets work together.",
        concept: "Add the rates.",
        method: "Capacity = LCM(10, 15) = 30 units.",
        steps: ["A fills 3 units/hour, B fills 2 units/hour", "Together 5 units/hour", "Time = 30 / 5 = 6 hours"],
        answer: "6 hours",
        alternative: "ab/(a + b) = 150/25 = 6.",
      },
    ],
    intermediate: [
      {
        question: "A pipe fills a tank in 12 hours and an outlet empties it in 20 hours. If both are open, how long does it take to fill the tank?",
        understanding: "One inlet and one outlet.",
        concept: "Net rate = inlet − outlet.",
        method: "Capacity = 60 units.",
        steps: ["Inlet +5 units/hour, outlet −3 units/hour", "Net = 2 units/hour", "Time = 60 / 2 = 30 hours"],
        answer: "30 hours",
      },
      {
        question: "A pipe can fill a tank in 6 hours. Because of a leak it takes 8 hours. How long will the leak take to empty a full tank?",
        understanding: "The leak slows filling from 6 to 8 hours.",
        concept: "Leak rate = 1/6 − 1/8.",
        method: "Capacity = 24 units.",
        steps: ["Pipe alone: 4 units/hour", "With leak: 3 units/hour", "Leak = 1 unit/hour", "Leak empties 24 units in 24 hours"],
        answer: "24 hours",
      },
    ],
    hard: [
      {
        question: "Pipes A and B fill a tank in 20 and 30 hours. Both are opened together, and A is closed after 6 hours. How long does B take to fill the rest?",
        understanding: "Both work for 6 hours, then only B.",
        concept: "Work done in intervals.",
        method: "Capacity = 60 units; A = 3, B = 2 units/hour.",
        steps: ["In 6 hours together: 6 × 5 = 30 units", "Remaining = 30 units", "B alone: 30 / 2 = 15 hours"],
        answer: "15 hours",
      },
    ],
  },
  mistakes: [
    { mistake: "Adding the times of two pipes.", fix: "Add rates (units per hour), then divide the capacity by the total rate." },
    { mistake: "Forgetting the leak is negative.", fix: "Write a sign beside every pipe before calculating." },
  ],
  strategy: [
    { title: "Default to LCM", body: "Set capacity to the LCM of all times so every rate is a whole number." },
    { title: "Estimate", body: "Two inlets together always take less time than the faster one alone; use that to eliminate options." },
  ],
  practice: [
    { question: "A fills a tank in 4 hours, B in 12 hours. Together?", answer: "3 hours" },
    { question: "An inlet fills in 10 hours and an outlet empties in 15 hours. Both open: time to fill?", answer: "30 hours" },
    { question: "Three pipes fill a tank in 10, 12 and 15 hours. All together?", answer: "4 hours" },
  ],
};

export default content;
