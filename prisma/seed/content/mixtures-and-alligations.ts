import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Use the rule of alligation to find the ratio in which two ingredients are mixed.",
    "Find the mean price or concentration of a mixture.",
    "Solve repeated replacement (removal and refill) problems.",
  ],
  introduction: `A mixture problem combines two or more ingredients with different prices or strengths. The result has a mean value that lies between them.

The rule of alligation gives the mixing ratio directly. If a cheaper item costs c, a dearer one costs d and the mixture costs m, then

Cheaper : Dearer = (d − m) : (m − c).

This is just a weighted average in reverse: the further an ingredient is from the mean, the less of it is needed.

In replacement problems, a quantity x is removed from a vessel of volume V and replaced with water, n times. The pure liquid left is V(1 − x/V)ⁿ.`,
  formulae: [
    { name: "Alligation", formula: "Cheaper : Dearer = (d − m) : (m − c)" },
    { name: "Mean value", formula: "m = (q₁c + q₂d)/(q₁ + q₂)" },
    { name: "Repeated replacement", formula: "Pure left = V × (1 − x/V)ⁿ" },
  ],
  shortcuts: [
    { title: "Cross diagram", body: "Write c and d on top, m in the middle, and subtract diagonally. The differences give the ratio." },
    { title: "Water is free", body: "Water costs ₹0 (or is 0% pure). Use c = 0 in alligation." },
  ],
  memory: [
    { title: "Opposite distances", body: "Each ingredient's share equals the other one's distance from the mean." },
  ],
  examples: {
    easy: [
      {
        question: "In what ratio must rice at ₹30/kg be mixed with rice at ₹45/kg to get a mixture worth ₹36/kg?",
        understanding: "c = 30, d = 45, m = 36.",
        concept: "Alligation.",
        method: "(45 − 36) : (36 − 30).",
        steps: ["Cheaper share = 45 − 36 = 9", "Dearer share = 36 − 30 = 6", "Ratio = 9 : 6 = 3 : 2"],
        answer: "3 : 2",
      },
    ],
    intermediate: [
      {
        question: "20 kg of sugar at ₹40/kg is mixed with 30 kg at ₹50/kg. Find the price of the mixture per kg.",
        understanding: "Weighted mean of two prices.",
        concept: "m = (q₁c + q₂d)/(q₁ + q₂).",
        method: "(800 + 1,500)/50.",
        steps: ["Total cost = 20 × 40 + 30 × 50 = 2,300", "Total weight = 50 kg", "Mean = 2,300 / 50 = ₹46/kg"],
        answer: "₹46 per kg",
      },
      {
        question: "In what ratio must water be mixed with milk costing ₹60/litre to get a mixture worth ₹48/litre?",
        understanding: "Water costs 0.",
        concept: "Alligation with c = 0.",
        method: "Water : Milk = (60 − 48) : (48 − 0).",
        steps: ["Water share = 12", "Milk share = 48", "Ratio = 12 : 48 = 1 : 4"],
        answer: "1 : 4",
      },
    ],
    hard: [
      {
        question: "A vessel has 80 litres of milk. 8 litres are removed and replaced with water. This is done twice more (three times in all). How much milk is left?",
        understanding: "Repeated replacement, n = 3.",
        concept: "V(1 − x/V)ⁿ.",
        method: "80 × (9/10)³.",
        steps: ["Fraction kept each time = 72/80 = 0.9", "0.9³ = 0.729", "Milk left = 80 × 0.729 = 58.32 litres"],
        answer: "58.32 litres",
      },
    ],
  },
  mistakes: [
    { mistake: "Writing the alligation differences on the wrong side.", fix: "The cheaper item's share is (dearer − mean)." },
    { mistake: "Subtracting the same quantity of milk every replacement.", fix: "Each round removes a fraction, not a fixed amount of milk; use (1 − x/V)ⁿ." },
  ],
  strategy: [
    { title: "Mean lies between", body: "The mixture price must lie strictly between the two prices; eliminate options outside." },
  ],
  practice: [
    { question: "Tea at ₹120/kg and ₹180/kg mixed to get ₹160/kg. Ratio cheaper : dearer?", answer: "1 : 2" },
    { question: "10 kg at ₹20 mixed with 15 kg at ₹30. Mean price per kg?", answer: "₹26" },
    { question: "A 40 litre vessel of milk: 4 litres replaced by water twice. Milk left?", answer: "32.4 litres" },
  ],
};

export default content;
