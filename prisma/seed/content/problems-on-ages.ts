import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Translate statements about present, past and future ages into equations.",
    "Use ratio of ages before and after a number of years.",
    "Know that the difference of two people's ages never changes.",
    "Check answers quickly by substituting options.",
  ],
  introduction: `Age problems describe relationships between people's ages at different times. Let the present age be x. Then the age t years ago is x − t, and the age t years from now is x + t.

The most important fact: the difference between two people's ages is the same at every point in time. If a father is 30 years older than his son today, he was 30 years older 10 years ago and will be 30 years older in 10 years.

Ratio statements are common: "the ratio of A's age to B's age is 3 : 5". Write the ages as 3x and 5x. A second statement about another time then gives one equation in x.

Because answer options are ages, substitution is often the fastest method. Pick an option, check it against every condition in the question, and move on as soon as one condition fails.`,
  formulae: [
    { name: "Age t years ago", formula: "x − t" },
    { name: "Age after t years", formula: "x + t" },
    { name: "Ratio a : b now", formula: "Ages = ax and bx" },
    { name: "Constant difference", formula: "(A + t) − (B + t) = A − B" },
    { name: "Ratio change after t years", formula: "(ax + t)/(bx + t) = c/d ⇒ x = t(d − c)/(ad − bc)" },
  ],
  shortcuts: [
    { title: "Use the difference", body: "If ages are 3 : 5 now and 5 : 7 after some years, both ratios have difference 2 parts. So the parts are equal and the change of 2 parts in each age equals the years passed." },
    { title: "Options first", body: "Check each option against the simplest condition first. Most options fail in one line." },
  ],
  memory: [
    { title: "Gap stays the same", body: "Think of two people on an escalator: they move together, the distance between them never changes." },
  ],
  examples: {
    easy: [
      {
        question: "The sum of the present ages of a father and son is 50 years. The father is 30 years older than the son. Find the son's age.",
        understanding: "Sum and difference of two ages are known.",
        concept: "Smaller = (sum − difference)/2.",
        method: "(50 − 30)/2.",
        steps: ["Son = (50 − 30)/2 = 10"],
        answer: "10 years",
      },
    ],
    intermediate: [
      {
        question: "The ratio of the present ages of A and B is 4 : 5. After 6 years it will be 5 : 6. Find A's present age.",
        understanding: "Ratio now and ratio after 6 years.",
        concept: "Ages 4x and 5x.",
        method: "(4x + 6)/(5x + 6) = 5/6.",
        steps: ["6(4x + 6) = 5(5x + 6)", "24x + 36 = 25x + 30", "x = 6", "A = 4 × 6 = 24"],
        answer: "24 years",
      },
    ],
    hard: [
      {
        question: "Ten years ago, a mother was 4 times as old as her daughter. Ten years from now, she will be twice as old as her daughter. Find the daughter's present age.",
        understanding: "Two conditions at two different times.",
        concept: "Let the daughter's present age be d and the mother's m.",
        method: "m − 10 = 4(d − 10) and m + 10 = 2(d + 10).",
        steps: ["m = 4d − 30", "m = 2d + 10", "4d − 30 = 2d + 10 ⇒ d = 20"],
        answer: "20 years",
        alternative: "Check: daughter 20, mother 50. Ten years ago 10 and 40 (4 times). In ten years 30 and 60 (twice).",
      },
    ],
  },
  mistakes: [
    { mistake: "Applying the ratio to the wrong time.", fix: "Write down which ages each statement refers to: now, t years ago or t years later." },
    { mistake: "Adding years to only one person.", fix: "Time passes for everyone; add or subtract t for every person." },
  ],
  strategy: [
    { title: "Substitution", body: "With four options, substitution often beats algebra. Test the middle option first." },
    { title: "Sanity checks", body: "Ages are positive and usually whole numbers; a parent is older than a child by a realistic gap." },
  ],
  practice: [
    { question: "A is 5 years older than B. The sum of their ages is 35. Find B's age.", answer: "15 years" },
    { question: "Ages of P and Q are in the ratio 3 : 4. After 5 years the ratio is 4 : 5. Find Q's present age.", answer: "20 years" },
    { question: "A father is 3 times as old as his son. After 12 years he will be twice as old. Find the son's present age.", answer: "12 years" },
  ],
};

export default content;
