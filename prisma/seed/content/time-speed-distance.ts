import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Understand the relationship between speed, time and distance and apply it confidently.",
    "Convert between km/h and m/s instantly using the 5/18 and 18/5 factors.",
    "Solve average speed problems, including the equal-distance (harmonic mean) case.",
    "Handle relative speed for objects moving in the same and in opposite directions.",
    "Use ratio methods to solve 'late/early' and 'changed speed' problems in under a minute.",
    "Recognise the standard placement-exam patterns (TCS, Infosys, Wipro, Accenture) for this chapter.",
  ],
  introduction: `Every problem in this chapter is built on one relationship: Distance = Speed × Time. If you travel at 60 km/h for 2 hours, you cover 60 × 2 = 120 km. Rearranging, Speed = Distance ÷ Time and Time = Distance ÷ Speed.

Units must match. If speed is in km/h, time must be in hours and distance comes out in km. If speed is in m/s, time must be in seconds and distance in metres. Most mistakes in this chapter are unit mistakes, so convert first and calculate second.

To convert km/h to m/s, multiply by 5/18 (because 1 km = 1000 m and 1 hour = 3600 s, and 1000/3600 = 5/18). To convert m/s to km/h, multiply by 18/5. For example, 72 km/h = 72 × 5/18 = 20 m/s.

Average speed is total distance divided by total time. It is NOT the simple average of the speeds unless the times spent at each speed are equal. When equal distances are covered at speeds a and b, the average speed is 2ab/(a + b), which is always less than (a + b)/2.

Relative speed is the speed of one object as seen from another. When two objects move in opposite directions, their speeds add. When they move in the same direction, subtract the smaller speed from the larger one. The time to meet or to cover a gap is the gap divided by the relative speed.

Ratios make many problems faster. For a fixed distance, speed and time are inversely proportional: if the speed ratio is 3 : 4, the time ratio is 4 : 3. For a fixed time, distance is directly proportional to speed. For a fixed speed, distance is directly proportional to time.`,
  formulae: [
    { name: "Basic relation", formula: "Distance = Speed × Time", note: "S = D/T, T = D/S" },
    { name: "km/h to m/s", formula: "x km/h = x × 5/18 m/s" },
    { name: "m/s to km/h", formula: "x m/s = x × 18/5 km/h" },
    { name: "Average speed", formula: "Average speed = Total distance ÷ Total time" },
    { name: "Equal distances at speeds a and b", formula: "Average speed = 2ab / (a + b)" },
    { name: "Equal distances at speeds a, b, c", formula: "Average speed = 3abc / (ab + bc + ca)" },
    { name: "Relative speed, opposite directions", formula: "S_rel = S₁ + S₂" },
    { name: "Relative speed, same direction", formula: "S_rel = |S₁ − S₂|" },
    { name: "Time to meet (opposite directions)", formula: "t = Gap ÷ (S₁ + S₂)" },
    { name: "Time to catch up (same direction)", formula: "t = Head start distance ÷ (S₁ − S₂)" },
    { name: "Late/early with two speeds", formula: "D = (S₁ × S₂ / (S₂ − S₁)) × (difference in time)", note: "Difference in time = late + early (or the gap between the two arrival times), in hours." },
    { name: "Speed ratio after meeting", formula: "S₁ : S₂ = √t₂ : √t₁", note: "t₁, t₂ = times taken by each to reach the other's start point after they meet." },
    { name: "Fixed distance", formula: "S₁ : S₂ = T₂ : T₁" },
  ],
  shortcuts: [
    { title: "5/18 multiples to memorise", body: "18 km/h = 5 m/s, 36 = 10, 54 = 15, 72 = 20, 90 = 25, 108 = 30. Any multiple of 18 converts instantly." },
    { title: "Harmonic mean for equal distances", body: "Going at 40 and returning at 60: average = 2 × 40 × 60 / 100 = 48 km/h. Never write 50." },
    { title: "Fraction of usual speed", body: "If a person walks at a/b of usual speed and is late by t minutes, usual time = t × a/(b − a). Example: 3/4 of usual speed, 20 min late → usual time = 20 × 3/1 = 60 min." },
    { title: "Answer by elimination with units", body: "Check whether options are in m/s or km/h. If the computed value is ≈3.6 times an option, you have missed a conversion." },
    { title: "Late + early trick", body: "At S₁ late by a minutes, at S₂ early by b minutes: D = S₁S₂/(S₂ − S₁) × (a + b)/60. One line instead of two equations." },
    { title: "Meeting point ratio", body: "Two people start together from opposite ends; the distances they cover until meeting are in the ratio of their speeds. So the meeting point divides the track in S₁ : S₂." },
  ],
  memory: [
    { title: "The DST triangle", body: "Draw a triangle with D on top and S, T at the bottom. Cover the quantity you want: D = S × T (side by side), S = D/T, T = D/S (one over the other)." },
    { title: "\"Five to eighteen\" rhyme", body: "\"Going to seconds, five eighteenths; back to hours, eighteen fifths.\" The smaller fraction (5/18) gives the smaller number, m/s." },
    { title: "Opposite adds, same subtracts", body: "Think of two people walking towards each other: they close the gap faster (add). Chasing someone: you only gain the difference (subtract)." },
    { title: "Inverse for fixed distance", body: "Faster means less time. If speed is multiplied by k, time is divided by k. Write the speed ratio, then flip it for time." },
  ],
  examples: {
    easy: [
      {
        question: "A car travels at 54 km/h. How many metres does it cover in 20 seconds?",
        understanding: "Speed is given in km/h, time in seconds, and the answer is needed in metres.",
        concept: "Distance = Speed × Time, with matching units.",
        method: "Convert km/h to m/s using 5/18.",
        steps: ["54 km/h = 54 × 5/18 = 15 m/s", "Distance = 15 × 20 = 300 m"],
        answer: "300 metres",
        alternative: "54 is 3 × 18, so 54 km/h = 3 × 5 = 15 m/s instantly.",
      },
      {
        question: "A cyclist covers 36 km in 2 hours 24 minutes. Find the speed in km/h.",
        understanding: "Distance and time are known; speed is needed.",
        concept: "Speed = Distance ÷ Time.",
        method: "Convert 2 h 24 min to hours.",
        steps: ["24 min = 24/60 = 0.4 h, so time = 2.4 h", "Speed = 36 ÷ 2.4 = 15 km/h"],
        answer: "15 km/h",
      },
      {
        question: "Ravi walks at 5 km/h and reaches school in 36 minutes. How far is the school?",
        understanding: "Speed and time are given; find the distance.",
        concept: "Distance = Speed × Time.",
        method: "Express 36 minutes in hours.",
        steps: ["36 min = 36/60 = 0.6 h", "Distance = 5 × 0.6 = 3 km"],
        answer: "3 km",
      },
    ],
    intermediate: [
      {
        question: "A man goes from A to B at 40 km/h and returns at 60 km/h. Find his average speed for the whole journey.",
        understanding: "Equal distances are covered at two different speeds.",
        concept: "Average speed = total distance / total time; for equal distances use the harmonic-mean formula.",
        method: "Average = 2ab / (a + b).",
        steps: ["2 × 40 × 60 = 4800", "a + b = 100", "Average = 4800 / 100 = 48 km/h"],
        answer: "48 km/h",
        alternative: "Assume AB = 120 km (LCM of 40 and 60). Time = 3 h + 2 h = 5 h for 240 km, so 48 km/h.",
      },
      {
        question: "Two trains start at the same time from stations 360 km apart and move towards each other at 50 km/h and 70 km/h. After how long will they meet, and how far from the first station?",
        understanding: "Objects approach each other; we need the meeting time and position.",
        concept: "Relative speed in opposite directions = sum of speeds.",
        method: "t = gap / (S₁ + S₂); distance from first station = S₁ × t.",
        steps: ["Relative speed = 50 + 70 = 120 km/h", "t = 360 / 120 = 3 hours", "Distance by first train = 50 × 3 = 150 km"],
        answer: "They meet after 3 hours, 150 km from the first station.",
        alternative: "The meeting point divides 360 km in the ratio 50 : 70 = 5 : 7, so 5/12 × 360 = 150 km.",
      },
      {
        question: "Walking at 3/4 of his usual speed, a man reaches office 20 minutes late. Find his usual time.",
        understanding: "Distance is fixed; speed changes, so time changes inversely.",
        concept: "Fixed distance: time ∝ 1/speed.",
        method: "New time = 4/3 of usual time; the extra 1/3 equals 20 minutes.",
        steps: ["New time − usual time = (4/3 − 1) × T = T/3", "T/3 = 20 min", "T = 60 min"],
        answer: "60 minutes (1 hour)",
        alternative: "Shortcut: usual time = late × a/(b − a) = 20 × 3/(4 − 3) = 60 min.",
      },
    ],
    hard: [
      {
        question: "A student walking at 5 km/h reaches school 7 minutes late. If he walks at 6 km/h, he reaches 5 minutes early. Find the distance to the school.",
        understanding: "Same distance, two speeds; the arrival times differ by 7 + 5 = 12 minutes.",
        concept: "Fixed distance with two speeds; difference in times is known.",
        method: "D = S₁S₂/(S₂ − S₁) × time difference (in hours).",
        steps: ["Time difference = 12 min = 1/5 h", "S₁S₂/(S₂ − S₁) = 30/1 = 30", "D = 30 × 1/5 = 6 km"],
        answer: "6 km",
        alternative: "D/5 − D/6 = 1/5 ⇒ D/30 = 1/5 ⇒ D = 6 km.",
      },
      {
        question: "Two persons A and B start simultaneously from P and Q towards each other. After meeting, A takes 9 hours to reach Q and B takes 4 hours to reach P. If A's speed is 36 km/h, find B's speed.",
        understanding: "Times after meeting are given for both persons.",
        concept: "After meeting: S_A : S_B = √t_B : √t_A.",
        method: "Use the square-root ratio.",
        steps: ["S_A : S_B = √4 : √9 = 2 : 3", "36 : S_B = 2 : 3", "S_B = 36 × 3/2 = 54 km/h"],
        answer: "54 km/h",
        alternative: "Let meeting time be t. A covers what B took 4 h to cover: 36t = 4·S_B, and B covers what A took 9 h for: S_B·t = 36 × 9. Dividing gives S_B² = 36² × 9/4, so S_B = 54.",
      },
      {
        question: "A thief is spotted by a policeman 200 m away. The thief runs at 10 km/h and the policeman chases at 12 km/h. How far will the thief have run before he is caught?",
        understanding: "Same direction chase with a head start of 200 m.",
        concept: "Relative speed in same direction = difference of speeds.",
        method: "Catch-up time = gap / relative speed; thief's distance = his speed × that time.",
        steps: ["Relative speed = 2 km/h = 2 × 5/18 = 5/9 m/s", "Time = 200 ÷ (5/9) = 360 s", "Thief's speed = 10 × 5/18 = 25/9 m/s", "Distance = 25/9 × 360 = 1000 m"],
        answer: "1 km",
        alternative: "In the time the policeman gains 2 units the thief runs 10 units, so the thief runs 10/2 × 200 = 1000 m.",
      },
    ],
  },
  mistakes: [
    { mistake: "Taking the simple average of two speeds for equal distances.", fix: "Use 2ab/(a + b) or total distance ÷ total time." },
    { mistake: "Mixing km/h with seconds or metres.", fix: "Convert all quantities to one unit system before calculating." },
    { mistake: "Adding speeds when objects move in the same direction.", fix: "Same direction → subtract; opposite directions → add." },
    { mistake: "Using minutes directly with km/h.", fix: "Divide minutes by 60 to get hours." },
    { mistake: "In late/early problems, subtracting the late and early times.", fix: "The gap between arrival times is late + early when one is late and the other early." },
  ],
  strategy: [
    { title: "Time management", body: "Aim for 45–60 seconds per question. Basic conversions should take under 15 seconds using memorised 18-multiples." },
    { title: "Question selection", body: "Attempt direct formula and conversion questions first; leave multi-stage journey problems for the second pass." },
    { title: "Elimination", body: "For average speed, the answer must lie between the slowest and fastest speeds, and below their simple average when distances are equal." },
    { title: "Speed improvement", body: "Assume a convenient distance (LCM of the speeds) to avoid fractions." },
    { title: "Accuracy", body: "Write the units next to each number in your rough work. Most wrong answers in this chapter are off by a factor of 3.6 or 60." },
  ],
  practice: [
    { question: "Convert 90 km/h to m/s.", answer: "25 m/s" },
    { question: "A bus covers 180 km in 4 h. Find its speed in m/s.", answer: "12.5 m/s", hint: "45 km/h × 5/18" },
    { question: "A goes at 30 km/h and returns at 20 km/h. Find the average speed.", answer: "24 km/h" },
    { question: "Two cars 300 km apart drive towards each other at 45 km/h and 55 km/h. When do they meet?", answer: "After 3 hours" },
    { question: "At 4/5 of his usual speed, a man is 10 min late. Find his usual time.", answer: "40 minutes" },
    { question: "A man covers half a journey at 30 km/h and the rest at 60 km/h. Total journey is 120 km. Find the total time.", answer: "3 hours" },
  ],
};

export default content;
