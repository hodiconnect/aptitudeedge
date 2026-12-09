import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Combine information from two charts or tables.",
    "Use a total from one source and a share from another.",
    "Answer cross-source questions step by step."
  ],
  "introduction": "Multi-source DI gives two linked sources, such as a table of yearly totals and a pie chart of the split in one year. Questions need values from both.\n\nFind what each source gives: totals, shares, or growth rates. Then combine: value = total (from source 1) × share (from source 2).\n\nWrite intermediate results clearly; most errors come from mixing up years or bases.",
  "formulae": [
    {
      "name": "Combining",
      "formula": "Part = Total × Share%"
    },
    {
      "name": "Growth then share",
      "formula": "Next year's part = total × (1 + g) × share"
    }
  ],
  "shortcuts": [
    {
      "title": "Label the source",
      "body": "Write which source each number came from."
    }
  ],
  "memory": [
    {
      "title": "Total × share",
      "body": "The most common multi-source step."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Total production in 2024 was 500 tonnes. Plant A's share was 40%. What did Plant A produce?",
        "understanding": "Total and share.",
        "concept": "Part = total × share.",
        "method": "0.40 × 500.",
        "steps": [
          "200"
        ],
        "answer": "200 tonnes"
      }
    ],
    "intermediate": [
      {
        "question": "In the same year, Plant B's share was 35%. How much more did A produce than B?",
        "understanding": "Difference of shares.",
        "concept": "(40 − 35)% of 500.",
        "method": "5% of 500.",
        "steps": [
          "25"
        ],
        "answer": "25 tonnes"
      }
    ],
    "hard": [
      {
        "question": "Total production rose by 20% in 2025 and Plant A kept the same 40% share. What did A produce in 2025?",
        "understanding": "Growth then share.",
        "concept": "500 × 1.2 × 0.4.",
        "method": "Compute.",
        "steps": [
          "New total = 600",
          "40% of 600 = 240"
        ],
        "answer": "240 tonnes"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Applying a share to the wrong year's total.",
      "fix": "Match the year of the share with the year of the total."
    }
  ],
  "strategy": [
    {
      "title": "Step by step",
      "body": "Write each intermediate result with its unit."
    }
  ],
  "practice": [
    {
      "question": "Total 800, share 25%. Part?",
      "answer": "200"
    },
    {
      "question": "Total 400 grows by 10%. New total?",
      "answer": "440"
    },
    {
      "question": "Shares 30% and 20% of 500. Difference?",
      "answer": "50"
    }
  ]
};

export default content;
