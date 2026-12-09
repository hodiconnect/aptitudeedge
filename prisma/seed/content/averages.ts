import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Compute the average of a set and use Sum = Average × Count.",
    "Find the effect of adding, removing or replacing items on an average.",
    "Solve weighted-average and combined-group problems.",
    "Handle averages of consecutive numbers and runs/marks problems quickly.",
  ],
  introduction: `The average (arithmetic mean) of a set of numbers is their total divided by how many there are. The average of 10, 20 and 30 is 60 ÷ 3 = 20.

The most useful form of this definition is Sum = Average × Count. Almost every average problem is solved by converting averages into sums, doing the arithmetic on sums, and converting back.

If a new item is added, the new sum is the old sum plus the item. If an item is replaced, the sum changes by (new item − old item), so the average changes by that difference divided by the count.

When two groups are combined, the combined average is a weighted average: (n₁a₁ + n₂a₂)/(n₁ + n₂). It always lies between the two group averages and is closer to the average of the larger group.

For consecutive numbers (or any arithmetic progression), the average is simply the average of the first and last terms. The average of 1 to n is (n + 1)/2.`,
  formulae: [
    { name: "Average", formula: "Average = Sum / Count" },
    { name: "Sum", formula: "Sum = Average × Count" },
    { name: "Combined average", formula: "(n₁a₁ + n₂a₂) / (n₁ + n₂)" },
    { name: "Replacement", formula: "Change in average = (new − old) / n" },
    { name: "New item that changes average by d", formula: "New item = old average + (n + 1) × d" },
    { name: "Average of an AP", formula: "(first + last) / 2" },
    { name: "Average of first n natural numbers", formula: "(n + 1) / 2" },
  ],
  shortcuts: [
    { title: "Deviation method", body: "Pick a convenient base (say 50). Average = base + average of deviations. For 48, 52, 55, 45: deviations −2, +2, +5, −5 sum to 0, so the average is 50." },
    { title: "Incoming member", body: "If a new person raises the average of n people by d, the newcomer's value = old average + (n + 1)d." },
    { title: "Replacement", body: "If replacing one person raises the average of n by d, the new person is n × d more than the person replaced." },
  ],
  memory: [
    { title: "Averages become sums", body: "\"Multiply out, then work.\" Never add or subtract averages directly; add or subtract sums." },
    { title: "Balance point", body: "An average is the balancing point. Values above and below it cancel out exactly." },
  ],
  examples: {
    easy: [
      {
        question: "Find the average of 12, 18, 25, 30 and 15.",
        understanding: "Five numbers are given.",
        concept: "Average = Sum / Count.",
        method: "Add and divide by 5.",
        steps: ["Sum = 12 + 18 + 25 + 30 + 15 = 100", "Average = 100 / 5 = 20"],
        answer: "20",
      },
      {
        question: "The average of 8 numbers is 25. Find their sum.",
        understanding: "Average and count are given.",
        concept: "Sum = Average × Count.",
        method: "Multiply.",
        steps: ["Sum = 25 × 8 = 200"],
        answer: "200",
      },
    ],
    intermediate: [
      {
        question: "The average age of 30 students is 15 years. When the teacher's age is included, the average becomes 16 years. Find the teacher's age.",
        understanding: "One new member raises the average.",
        concept: "New item = old average + (n + 1) × increase.",
        method: "15 + 31 × 1.",
        steps: ["Old sum = 30 × 15 = 450", "New sum = 31 × 16 = 496", "Teacher = 496 − 450 = 46"],
        answer: "46 years",
        alternative: "Shortcut: 15 + 31 × 1 = 46.",
      },
      {
        question: "Section A has 40 students with average 60 marks; section B has 60 students with average 70. Find the overall average.",
        understanding: "Two groups of different sizes.",
        concept: "Weighted average.",
        method: "(40 × 60 + 60 × 70)/100.",
        steps: ["2,400 + 4,200 = 6,600", "6,600 / 100 = 66"],
        answer: "66",
      },
    ],
    hard: [
      {
        question: "The average weight of 8 persons increases by 2.5 kg when a person weighing 65 kg is replaced by a new person. Find the new person's weight.",
        understanding: "Replacement raises the average.",
        concept: "New − old = n × increase.",
        method: "65 + 8 × 2.5.",
        steps: ["Increase in total = 8 × 2.5 = 20 kg", "New person = 65 + 20 = 85 kg"],
        answer: "85 kg",
      },
      {
        question: "A batsman scores 87 runs in his 17th innings and thereby increases his average by 3. Find his average after the 17th innings.",
        understanding: "The 17th score raises the average of 16 innings by 3.",
        concept: "Let the old average be x: 16x + 87 = 17(x + 3).",
        method: "Solve the linear equation.",
        steps: ["16x + 87 = 17x + 51", "x = 36", "New average = 36 + 3 = 39"],
        answer: "39",
        alternative: "New score = old average + 17 × 3 ⇒ 87 = x + 51 ⇒ x = 36.",
      },
    ],
  },
  mistakes: [
    { mistake: "Averaging two averages directly when the groups have different sizes.", fix: "Use the weighted average formula." },
    { mistake: "Using n instead of n + 1 when a new member joins.", fix: "After joining there are n + 1 members; the increase applies to all of them." },
  ],
  strategy: [
    { title: "Range check", body: "A combined average must lie between the group averages; eliminate options outside that range." },
    { title: "Speed", body: "Use the deviation method for lists of close numbers; it avoids long addition." },
  ],
  practice: [
    { question: "Average of the first 50 natural numbers?", answer: "25.5" },
    { question: "Average of 5 numbers is 18. If one number is removed, the average becomes 16. Find the removed number.", answer: "26" },
    { question: "Average of 3 numbers is 40; two of them are 35 and 42. Find the third.", answer: "43" },
  ],
};

export default content;
