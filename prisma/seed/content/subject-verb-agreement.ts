import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Match singular subjects with singular verbs and plural with plural.",
    "Handle tricky subjects: each, every, neither/nor, collective nouns.",
    "Ignore words between the subject and the verb."
  ],
  "introduction": "A verb must agree with its subject in number. A singular subject takes a singular verb (The book is), and a plural subject takes a plural verb (The books are).\n\nWords between the subject and the verb do not change the agreement: \"The list of items is long\" (the subject is list, not items).\n\nEach, every, either, neither, everyone, somebody and nobody are singular: \"Each of the students has a laptop.\"\n\nWith either…or and neither…nor, the verb agrees with the nearer subject: \"Neither the manager nor the employees were present.\"\n\nTwo subjects joined by and are plural (Ravi and Anu are), except when they name one thing (Bread and butter is my breakfast).\n\nCollective nouns (team, committee, jury) are usually singular when they act as one unit.",
  "formulae": [
    {
      "name": "Basic rule",
      "formula": "Singular subject → singular verb; plural subject → plural verb"
    },
    {
      "name": "Either/neither … or/nor",
      "formula": "Verb agrees with the nearer subject"
    },
    {
      "name": "Each / every / -one / -body",
      "formula": "Singular verb"
    }
  ],
  "shortcuts": [
    {
      "title": "Cross out the middle",
      "body": "Cross out phrases like 'of the boys', 'along with his friends', 'as well as the teacher' to find the real subject."
    }
  ],
  "memory": [
    {
      "title": "Along with is not and",
      "body": "'The captain, along with the players, is…' — 'along with' does not make the subject plural."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Choose: The box of apples ___ (is / are) on the table.",
        "understanding": "Subject is 'box'.",
        "concept": "Ignore the phrase 'of apples'.",
        "method": "Singular subject.",
        "steps": [
          "Subject = box (singular)",
          "Verb = is"
        ],
        "answer": "is"
      }
    ],
    "intermediate": [
      {
        "question": "Choose: Neither the teacher nor the students ___ (was / were) late.",
        "understanding": "Neither…nor.",
        "concept": "Agree with the nearer subject.",
        "method": "Nearer subject = students.",
        "steps": [
          "'students' is plural",
          "Verb = were"
        ],
        "answer": "were"
      },
      {
        "question": "Choose: Each of the players ___ (has / have) a jersey.",
        "understanding": "'Each' is the subject.",
        "concept": "Each is singular.",
        "method": "Singular verb.",
        "steps": [
          "Each → has"
        ],
        "answer": "has"
      }
    ],
    "hard": [
      {
        "question": "Choose: The committee ___ (has / have) announced its decision.",
        "understanding": "Collective noun acting as one unit, with 'its'.",
        "concept": "Collective nouns as a unit are singular.",
        "method": "Use the singular verb.",
        "steps": [
          "'its decision' shows one unit",
          "Verb = has"
        ],
        "answer": "has"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Agreeing with the noun closest to the verb.",
      "fix": "Find the real subject; ignore prepositional phrases."
    },
    {
      "mistake": "Treating 'each' or 'everyone' as plural.",
      "fix": "They are singular."
    }
  ],
  "strategy": [
    {
      "title": "Find the subject first",
      "body": "Ask 'who or what is doing the action?' before looking at the verb."
    }
  ],
  "practice": [
    {
      "question": "The quality of the products ___ (is / are) excellent.",
      "answer": "is"
    },
    {
      "question": "Either Ravi or his friends ___ (is / are) coming.",
      "answer": "are"
    },
    {
      "question": "Everyone ___ (was / were) happy with the result.",
      "answer": "was"
    }
  ]
};

export default content;
