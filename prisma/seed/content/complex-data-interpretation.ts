import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Read several related values from one or more charts.",
    "Compute growth, share and averages across sources.",
    "Work backwards from a percentage to the original value."
  ],
  "introduction": "Complex DI sets give one large table or two related charts and ask four or five questions on them. Each question usually needs two steps: reading the right values and combining them.\n\nRead the title and units first. Note which values are totals and which are shares. When two sources are given (a table of totals and a pie chart of shares), the actual amount of a part = total × share.\n\nWhen a question gives this year's value and the growth rate, the earlier value = this year's value ÷ (1 + growth).",
  "formulae": [
    {
      "name": "Growth %",
      "formula": "(new − old) / old × 100"
    },
    {
      "name": "Share",
      "formula": "part / total × 100"
    },
    {
      "name": "Part from a share",
      "formula": "total × share %"
    },
    {
      "name": "Earlier value",
      "formula": "current / (1 + r/100)"
    },
    {
      "name": "Pie angle",
      "formula": "share % × 3.6°"
    }
  ],
  "shortcuts": [
    {
      "title": "Compare ratios, not values",
      "body": "For 'highest growth', compare new/old for each row; the largest ratio wins."
    },
    {
      "title": "Fractions for percentages",
      "body": "12.5% = 1/8, 16.67% = 1/6, 33.33% = 1/3, 25% = 1/4."
    }
  ],
  "memory": [
    {
      "title": "Total × share",
      "body": "Two-source sets almost always need this one step."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Sales (₹ crore) — 2023: North 120, South 80, East 100, West 60; 2024: North 150, South 100, East 110, West 90. What were the total sales in 2024?",
        "understanding": "Add the 2024 column.",
        "concept": "Column total.",
        "method": "Sum.",
        "steps": [
          "150 + 100 + 110 + 90 = 450"
        ],
        "answer": "450"
      }
    ],
    "intermediate": [
      {
        "question": "Using the same data, which region had the highest percentage growth from 2023 to 2024?",
        "understanding": "Compare growth for each region.",
        "concept": "Growth %.",
        "method": "(new − old)/old.",
        "steps": [
          "North 25%, South 25%, East 10%, West 50%"
        ],
        "answer": "West"
      },
      {
        "question": "Using the same data, what percentage of 2024 sales came from South?",
        "understanding": "Share of the column total.",
        "concept": "Share %.",
        "method": "100 / 450.",
        "steps": [
          "100 / 450 × 100 = 22.22%"
        ],
        "answer": "22.22%"
      }
    ],
    "hard": [
      {
        "question": "Total production in 2024 was 800 tonnes, shared Plant A 35%, Plant B 40%, Plant C 25%. Plant B's output in 2024 was 25% higher than in 2023. What was Plant B's output in 2023?",
        "understanding": "Two sources: total and share.",
        "concept": "Part = total × share; then reverse the growth.",
        "method": "Divide by 1.25.",
        "steps": [
          "Plant B 2024 = 800 × 40% = 320 t",
          "2023 = 320 / 1.25 = 256 t"
        ],
        "answer": "256 tonnes"
      },
      {
        "question": "Using the sales data, what is the simple average of the four regions' growth percentages?",
        "understanding": "Average four percentages.",
        "concept": "Mean.",
        "method": "(25 + 25 + 10 + 50)/4.",
        "steps": [
          "Sum = 110",
          "Average = 27.5%"
        ],
        "answer": "27.5%"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using the 2024 value as the base for growth.",
      "fix": "The base is always the earlier (old) value."
    },
    {
      "mistake": "Adding percentages of different totals.",
      "fix": "Convert to actual amounts first."
    }
  ],
  "strategy": [
    {
      "title": "Read all questions first",
      "body": "Several questions often need the same totals; compute them once."
    },
    {
      "title": "Approximate",
      "body": "If options are far apart, round values to save time."
    }
  ],
  "practice": [
    {
      "question": "A family's monthly budget is ₹90,000, of which 30% goes on food. What is the central angle of the food sector?",
      "answer": "108°"
    },
    {
      "question": "Monthly sales: Jan 40, Feb 50, Mar 45, Apr 60. In which month was the percentage increase over the previous month highest?",
      "answer": "Apr"
    },
    {
      "question": "Using the sales data above, what is the ratio of North's 2023 sales to West's 2024 sales?",
      "answer": "4 : 3"
    },
    {
      "question": "A college has 600 students; 40% study CS, and 25% of the CS students are girls. How many CS girls are there?",
      "answer": "60"
    }
  ]
};

export default content;
