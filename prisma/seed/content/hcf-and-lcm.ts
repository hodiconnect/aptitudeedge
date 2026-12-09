import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Find the HCF and LCM by prime factorisation and by division.",
    "Use HCF × LCM = product of two numbers.",
    "Solve remainder problems and bell or traffic-light problems with LCM.",
    "Find the HCF and LCM of fractions.",
  ],
  introduction: `The Highest Common Factor (HCF, also called GCD) of two numbers is the largest number that divides both. The Least Common Multiple (LCM) is the smallest number that both divide.

By prime factorisation: the HCF takes each common prime with its lowest power; the LCM takes every prime with its highest power. For 12 = 2² × 3 and 18 = 2 × 3², HCF = 2 × 3 = 6 and LCM = 2² × 3² = 36.

For any two numbers, HCF × LCM = product of the numbers. This lets you find one quantity from the other three.

Word problems with "largest" (largest tile, longest tape, greatest number dividing) usually need the HCF. Problems with "least" or "together again" (bells ringing together, people meeting at the start) usually need the LCM.`,
  formulae: [
    { name: "Product rule (two numbers)", formula: "HCF × LCM = a × b" },
    { name: "HCF of fractions", formula: "HCF of numerators / LCM of denominators" },
    { name: "LCM of fractions", formula: "LCM of numerators / HCF of denominators" },
    { name: "Same remainder r", formula: "Least number = LCM(a, b, c) + r" },
    { name: "Greatest number leaving same remainder", formula: "HCF of the pairwise differences" },
  ],
  shortcuts: [
    { title: "Euclid's method", body: "HCF(a, b) = HCF(b, a mod b). HCF(84, 36): 84 mod 36 = 12; 36 mod 12 = 0; HCF = 12." },
    { title: "HCF divides the LCM", body: "The LCM is always a multiple of the HCF; eliminate options that aren't." },
  ],
  memory: [
    { title: "Largest → HCF, Least → LCM", body: "\"Largest that fits into\" is HCF; \"least that both fit into\" is LCM." },
  ],
  examples: {
    easy: [
      {
        question: "Find the HCF and LCM of 24 and 36.",
        understanding: "Two numbers.",
        concept: "Prime factorisation.",
        method: "24 = 2³ × 3, 36 = 2² × 3².",
        steps: ["HCF = 2² × 3 = 12", "LCM = 2³ × 3² = 72"],
        answer: "HCF 12, LCM 72",
      },
    ],
    intermediate: [
      {
        question: "The HCF of two numbers is 12 and their LCM is 360. If one number is 72, find the other.",
        understanding: "Three of the four quantities are known.",
        concept: "HCF × LCM = a × b.",
        method: "12 × 360 / 72.",
        steps: ["12 × 360 = 4,320", "4,320 / 72 = 60"],
        answer: "60",
      },
      {
        question: "Three bells ring at intervals of 12, 15 and 20 minutes. If they ring together at 9:00 a.m., after how many minutes will they next ring together?",
        understanding: "\"Together again\" means LCM.",
        concept: "LCM(12, 15, 20).",
        method: "Prime factorise.",
        steps: ["12 = 2² × 3, 15 = 3 × 5, 20 = 2² × 5", "LCM = 2² × 3 × 5 = 60"],
        answer: "60 minutes",
      },
    ],
    hard: [
      {
        question: "Find the least number which, when divided by 8, 12 and 18, leaves remainder 5 in each case.",
        understanding: "Same remainder in each case.",
        concept: "LCM + remainder.",
        method: "LCM(8, 12, 18) + 5.",
        steps: ["LCM = 2³ × 3² = 72", "72 + 5 = 77"],
        answer: "77",
      },
      {
        question: "Find the greatest number that divides 43, 91 and 183 leaving the same remainder in each case.",
        understanding: "Same (unknown) remainder.",
        concept: "HCF of differences.",
        method: "Differences 48, 92, 140.",
        steps: ["91 − 43 = 48, 183 − 91 = 92, 183 − 43 = 140", "HCF(48, 92, 140) = 4"],
        answer: "4",
      },
    ],
  },
  mistakes: [
    { mistake: "Using HCF × LCM = product for three numbers.", fix: "The product rule holds only for two numbers." },
    { mistake: "Taking the highest powers for the HCF.", fix: "HCF: lowest power of common primes. LCM: highest power of all primes." },
  ],
  strategy: [
    { title: "Identify the keyword first", body: "Decide HCF or LCM from the wording before calculating anything." },
  ],
  practice: [
    { question: "HCF of 84 and 126?", answer: "42" },
    { question: "LCM of 15, 25 and 40?", answer: "600" },
    { question: "Least number divisible by 6, 9 and 15 that leaves remainder 2?", answer: "92" },
  ],
};

export default content;
