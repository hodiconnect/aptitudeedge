import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Identify the conclusion and premises of an argument.",
    "Find assumptions, strengtheners and weakeners.",
    "Draw valid inferences and spot common reasoning flaws."
  ],
  "introduction": "A critical-reasoning question gives a short argument and asks how it works. An argument has a conclusion (the claim) and premises (the reasons given).\n\nAn assumption is an unstated premise the conclusion depends on: if it were false, the argument would collapse. A strengthener makes the conclusion more likely; a weakener makes it less likely, often by suggesting another cause. An inference must follow from the passage alone, without outside knowledge.\n\nRead the question stem first so you know what to look for, then read the argument and predict an answer before reading the options.",
  "formulae": [
    {
      "name": "Argument",
      "formula": "Premises + assumption → conclusion"
    },
    {
      "name": "Negation test",
      "formula": "If negating an option destroys the argument, it is an assumption"
    }
  ],
  "shortcuts": [
    {
      "title": "Conclusion signals",
      "body": "therefore, thus, hence, so, clearly, it follows that."
    },
    {
      "title": "Alternative cause",
      "body": "Most weakeners show that something else could explain the result."
    }
  ],
  "memory": [
    {
      "title": "Stay inside the passage",
      "body": "For inference questions, reject anything that needs outside facts or goes beyond what is stated."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "\"Sales rose after the company began advertising on social media. Therefore, the social media campaign increased sales.\" Which is an assumption of this argument?",
        "understanding": "The conclusion links the campaign to sales.",
        "concept": "Assumption.",
        "method": "What must be true for the link to hold?",
        "steps": [
          "Nothing else changed at the same time that could explain the rise"
        ],
        "answer": "No other factor caused the rise in sales."
      }
    ],
    "intermediate": [
      {
        "question": "\"Students who attend the morning revision class score higher. So the class improves scores.\" Which option weakens this?",
        "understanding": "A cause-and-effect claim.",
        "concept": "Weaken with an alternative cause.",
        "method": "Who chooses to attend?",
        "steps": [
          "If only already strong students attend, the higher scores may not be due to the class"
        ],
        "answer": "The class is attended mainly by students who were already scoring well."
      }
    ],
    "hard": [
      {
        "question": "\"All trainees who passed the final test received offers. Meera received an offer.\" What can be validly inferred?",
        "understanding": "The rule goes one way: passing → offer.",
        "concept": "Inference.",
        "method": "Do not reverse the rule.",
        "steps": [
          "An offer does not prove she passed; others may get offers too",
          "Nothing definite follows about Meera passing"
        ],
        "answer": "Nothing definite about whether Meera passed the test."
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Choosing an option that is true but irrelevant.",
      "fix": "Ask whether it affects the link between premise and conclusion."
    },
    {
      "mistake": "Reversing an 'if–then' rule.",
      "fix": "If A then B does not mean if B then A."
    }
  ],
  "strategy": [
    {
      "title": "Stem first",
      "body": "Read the question stem before the passage."
    },
    {
      "title": "Predict",
      "body": "Form your own answer before reading the options."
    }
  ],
  "practice": [
    {
      "question": "\"The city built more roads, yet traffic jams increased. So new roads cause traffic jams.\" Name one possible weakener.",
      "answer": "The number of vehicles grew sharply over the same period."
    },
    {
      "question": "\"Ravi always studies in the library, so he must prefer silence.\" Identify the assumption.",
      "answer": "He studies in the library because it is quiet, not for another reason such as books or internet."
    },
    {
      "question": "If every engineer at the firm knows Python and Asha is an engineer at the firm, what follows?",
      "answer": "Asha knows Python."
    }
  ]
};

export default content;
