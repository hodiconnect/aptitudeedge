import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Find the main idea of a passage.",
    "Answer detail, inference and vocabulary-in-context questions.",
    "Manage time across passage questions."
  ],
  "introduction": "Reading comprehension (RC) gives a passage and several questions. The questions test the main idea, specific details, inferences, the author's tone, and the meaning of words in context.\n\nSkim the passage first to get the main idea, then read the questions, and go back to the relevant lines for each answer.\n\nAnswers must be supported by the passage. An option can be true in real life and still be wrong if the passage does not support it.",
  "formulae": [
    {
      "name": "Question types",
      "formula": "Main idea · Detail · Inference · Tone · Vocabulary in context"
    }
  ],
  "shortcuts": [
    {
      "title": "First and last sentences",
      "body": "The main idea is often in the first or last sentence of the passage."
    }
  ],
  "memory": [
    {
      "title": "Proof rule",
      "body": "For every answer, point to the line that proves it."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Passage: 'Regular exercise improves heart health and reduces stress.' What is one benefit of exercise mentioned?",
        "understanding": "Detail question.",
        "concept": "Find the line.",
        "method": "Read the sentence.",
        "steps": [
          "It improves heart health and reduces stress"
        ],
        "answer": "It reduces stress"
      }
    ],
    "intermediate": [
      {
        "question": "Passage: 'Although the company's sales rose, its profits fell because costs increased sharply.' Why did profits fall?",
        "understanding": "Cause question.",
        "concept": "Look for 'because'.",
        "method": "Read the reason.",
        "steps": [
          "'because costs increased sharply'"
        ],
        "answer": "Costs increased sharply"
      }
    ],
    "hard": [
      {
        "question": "Passage: 'Many startups fail not for lack of ideas but for lack of execution.' What can be inferred?",
        "understanding": "Inference.",
        "concept": "What must be true if the passage is true.",
        "method": "Contrast 'not … but'.",
        "steps": [
          "Ideas alone are not enough",
          "Execution is critical"
        ],
        "answer": "Execution matters more than ideas alone"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using outside knowledge.",
      "fix": "Answer only from the passage."
    },
    {
      "mistake": "Choosing extreme options.",
      "fix": "Options with 'always', 'never', 'all' are rarely supported."
    }
  ],
  "strategy": [
    {
      "title": "Questions first for long passages",
      "body": "Read the questions before a long passage so you know what to look for."
    }
  ],
  "practice": [
    {
      "question": "Where is the main idea usually found?",
      "answer": "In the first or last sentence"
    },
    {
      "question": "Should you use outside knowledge?",
      "answer": "No"
    },
    {
      "question": "What must every answer be?",
      "answer": "Supported by the passage"
    }
  ]
};

export default content;
