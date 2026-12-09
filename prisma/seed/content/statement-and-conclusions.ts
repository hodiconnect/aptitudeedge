import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Decide whether a conclusion definitely follows from a statement.",
    "Avoid assumptions and outside knowledge.",
    "Recognise extreme words that usually make a conclusion invalid."
  ],
  "introduction": "A statement-and-conclusion question gives a short statement and one or two conclusions. A conclusion follows only if it is clearly implied by the statement. Treat the statement as true, even if it seems unusual.\n\nConclusions with extreme words (all, always, only, never, must) usually do not follow unless the statement itself is just as strong.\n\nDo not use outside knowledge. \"The company's profits rose this year\" does not tell you why they rose.",
  "formulae": [
    {
      "name": "Rule",
      "formula": "Follows = directly implied by the statement, nothing more"
    }
  ],
  "shortcuts": [
    {
      "title": "Extreme words",
      "body": "'Only', 'all', 'never', 'always' in a conclusion are warning signs."
    }
  ],
  "memory": [
    {
      "title": "Inside the box",
      "body": "Only what the statement says counts."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Statement: All students of the class passed the exam. Conclusion: No student of the class failed the exam.",
        "understanding": "Restating the same fact.",
        "concept": "Direct implication.",
        "method": "Compare meanings.",
        "steps": [
          "'All passed' means 'none failed'"
        ],
        "answer": "Follows"
      }
    ],
    "intermediate": [
      {
        "question": "Statement: The city recorded heavy rain this week. Conclusion: The city always gets heavy rain.",
        "understanding": "One week does not describe always.",
        "concept": "Over-generalisation.",
        "method": "Check the word 'always'.",
        "steps": [
          "The statement covers only this week"
        ],
        "answer": "Does not follow"
      }
    ],
    "hard": [
      {
        "question": "Statement: Only graduates can apply for this post. Conclusion: Ravi, who is not a graduate, cannot apply.",
        "understanding": "'Only' sets a necessary condition.",
        "concept": "Necessary condition.",
        "method": "Apply it to Ravi.",
        "steps": [
          "Not a graduate → cannot apply"
        ],
        "answer": "Follows"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using real-world knowledge.",
      "fix": "Use only the statement."
    }
  ],
  "strategy": [
    {
      "title": "Paraphrase",
      "body": "Restate the statement in your own words before reading the conclusion."
    }
  ],
  "practice": [
    {
      "question": "Statement: Some shops are closed today. Conclusion: All shops are closed today. Follows?",
      "answer": "Does not follow"
    },
    {
      "question": "Statement: The train leaves at 6 p.m. daily. Conclusion: The train leaves at 6 p.m. today. Follows?",
      "answer": "Follows"
    },
    {
      "question": "Statement: Exercise improves health. Conclusion: Those who do not exercise are always unhealthy. Follows?",
      "answer": "Does not follow"
    }
  ]
};

export default content;
