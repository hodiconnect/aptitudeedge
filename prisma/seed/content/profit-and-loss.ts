import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  objectives: [
    "Define cost price, selling price, marked price, profit, loss and discount.",
    "Compute profit and loss percentages on the correct base (cost price).",
    "Work with marked price and successive discounts.",
    "Solve dishonest-dealer (false weight) and 'selling two articles' problems.",
  ],
  introduction: `Cost Price (CP) is what the seller pays for an article. Selling Price (SP) is what the buyer pays. If SP > CP the seller makes a profit of SP − CP; if SP < CP the seller makes a loss of CP − SP.

Profit and loss percentages are always calculated on the cost price: Profit % = Profit/CP × 100. This is the single most important rule in the chapter.

Shopkeepers usually print a Marked Price (MP), also called list price, and then offer a discount on it. Discount is calculated on the marked price: SP = MP × (1 − d/100). So profit is measured against CP while discount is measured against MP.

Two successive discounts of a% and b% are equivalent to a single discount of a + b − ab/100 per cent. This is the same successive-change formula from Percentages, with both changes negative.

Multiplying factors make most problems one-liners. A profit of 20% means SP = 1.2 × CP. A loss of 15% means SP = 0.85 × CP. A discount of 10% means SP = 0.9 × MP.`,
  formulae: [
    { name: "Profit", formula: "SP − CP" },
    { name: "Profit %", formula: "(SP − CP) / CP × 100" },
    { name: "Loss %", formula: "(CP − SP) / CP × 100" },
    { name: "SP from profit %", formula: "SP = CP × (100 + P%) / 100" },
    { name: "CP from SP and profit %", formula: "CP = SP × 100 / (100 + P%)" },
    { name: "Discount", formula: "MP − SP; Discount % = Discount / MP × 100" },
    { name: "Two successive discounts", formula: "a + b − ab/100 %" },
    { name: "False weight gain %", formula: "(True weight − False weight) / False weight × 100" },
    { name: "Two articles sold at same SP, x% gain and x% loss", formula: "Always a loss of x²/100 %" },
  ],
  shortcuts: [
    { title: "MP to CP chain", body: "SP = MP × (1 − d) = CP × (1 + p). So MP/CP = (1 + p)/(1 − d). Marked 25% above cost with 10% discount: 1.25 × 0.9 = 1.125 → 12.5% profit." },
    { title: "Same SP, same % gain and loss", body: "Two items sold at the same price, one at 20% gain and one at 20% loss: net loss = 20²/100 = 4%." },
    { title: "Profit on SP conversion", body: "If profit is x% of SP, profit on CP = x/(100 − x) × 100. 20% on SP = 25% on CP." },
  ],
  memory: [
    { title: "\"Profit on Cost, Discount on Mark\"", body: "PC-DM: Profit is always on Cost, Discount is always on Marked price." },
    { title: "Loss means less than one", body: "Profit factor > 1, loss/discount factor < 1. Write the factor first, then multiply." },
  ],
  examples: {
    easy: [
      {
        question: "An article bought for ₹800 is sold for ₹920. Find the profit percentage.",
        understanding: "CP and SP given; profit % needed.",
        concept: "Profit % on CP.",
        method: "(SP − CP)/CP × 100.",
        steps: ["Profit = 120", "120/800 × 100 = 15%"],
        answer: "15%",
      },
      {
        question: "A shirt marked ₹1,200 is sold at a 15% discount. Find the selling price.",
        understanding: "Discount is on the marked price.",
        concept: "SP = MP × (1 − d/100).",
        method: "Multiply by 0.85.",
        steps: ["1,200 × 0.85 = 1,020"],
        answer: "₹1,020",
      },
    ],
    intermediate: [
      {
        question: "A trader marks goods 40% above cost and allows a 25% discount. Find his profit or loss percentage.",
        understanding: "Mark-up on CP, discount on MP.",
        concept: "SP/CP = (1 + markup)(1 − discount).",
        method: "1.4 × 0.75.",
        steps: ["1.4 × 0.75 = 1.05", "Profit = 5%"],
        answer: "5% profit",
      },
      {
        question: "By selling an article for ₹1,140 a man loses 5%. At what price should he sell it to gain 5%?",
        understanding: "Find CP from the loss, then the new SP.",
        concept: "SP ∝ (100 ± %).",
        method: "New SP = 1,140 × 105/95.",
        steps: ["CP = 1,140 × 100/95 = 1,200", "Required SP = 1,200 × 1.05 = 1,260"],
        answer: "₹1,260",
      },
    ],
    hard: [
      {
        question: "A dishonest dealer claims to sell at cost price but uses a weight of 900 g instead of 1 kg. Find his gain percentage.",
        understanding: "He charges for 1000 g but gives 900 g.",
        concept: "Gain % = error / true value given × 100.",
        method: "(1000 − 900)/900 × 100.",
        steps: ["100/900 × 100 = 11.11%"],
        answer: "11 1/9 %",
      },
      {
        question: "Two successive discounts of 20% and 10% are given on a marked price of ₹5,000. If the trader still makes a 20% profit, find the cost price.",
        understanding: "Compute SP after discounts, then CP from profit.",
        concept: "Successive discount and CP = SP × 100/(100 + P).",
        method: "SP = 5,000 × 0.8 × 0.9; CP = SP / 1.2.",
        steps: ["SP = 5,000 × 0.72 = 3,600", "CP = 3,600 / 1.2 = 3,000"],
        answer: "₹3,000",
      },
    ],
  },
  mistakes: [
    { mistake: "Calculating profit % on selling price.", fix: "Use cost price as the base unless the question explicitly says 'on SP'." },
    { mistake: "Adding successive discounts (20% + 10% = 30%).", fix: "Use a + b − ab/100 = 28%." },
    { mistake: "Applying discount to cost price.", fix: "Discount applies to the marked price." },
  ],
  strategy: [
    { title: "Factor method", body: "Convert every percentage to a multiplying factor and chain them. Most questions need one multiplication." },
    { title: "Assume CP = 100", body: "When no amounts are given, set CP = 100 and read percentages directly." },
    { title: "Sanity check", body: "If there is a loss, SP must be less than CP. Eliminate options that violate this." },
  ],
  practice: [
    { question: "CP = ₹450, profit 12%. Find SP.", answer: "₹504" },
    { question: "Two discounts of 10% and 5%. Single equivalent discount?", answer: "14.5%" },
    { question: "Sold at ₹2,400 with 20% profit. Find CP.", answer: "₹2,000" },
    { question: "Two phones sold at ₹9,900 each, one at 10% gain and one at 10% loss. Net result?", answer: "1% loss" },
  ],
};

export default content;
