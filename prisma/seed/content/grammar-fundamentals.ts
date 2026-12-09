import type { ChapterContent } from "../../../src/lib/content-types";

const content: ChapterContent = {
  "objectives": [
    "Identify the parts of speech in a sentence.",
    "Recognise subjects, verbs, objects and clauses.",
    "Use pronouns, adjectives and adverbs correctly."
  ],
  "introduction": "Grammar is the set of rules that makes sentences clear. Placement tests check whether you can spot and fix common errors quickly.\n\nEvery sentence needs a subject (who or what) and a verb (the action or state). \"The manager approved the plan\": subject = the manager, verb = approved, object = the plan.\n\nThe eight parts of speech are noun, pronoun, verb, adjective, adverb, preposition, conjunction and interjection. Adjectives describe nouns (a quick reply); adverbs describe verbs, adjectives or other adverbs (she replied quickly).\n\nA clause has its own subject and verb. An independent clause can stand alone; a dependent clause (because it rained) cannot.\n\nPronouns must agree with the noun they replace in number and gender, and must be in the right case: subject (I, he, she, we, they) or object (me, him, her, us, them).",
  "formulae": [
    {
      "name": "Basic sentence",
      "formula": "Subject + Verb (+ Object)"
    },
    {
      "name": "Pronoun case",
      "formula": "Subject: I, he, she, we, they · Object: me, him, her, us, them"
    },
    {
      "name": "Adjective vs adverb",
      "formula": "Adjective → noun; adverb → verb, adjective or adverb"
    }
  ],
  "shortcuts": [
    {
      "title": "Remove the extra words",
      "body": "To choose between 'I' and 'me' in 'Ravi and I/me', remove 'Ravi and' and test each."
    },
    {
      "title": "-ly test",
      "body": "If a word describes how something is done, it is usually an adverb (-ly)."
    }
  ],
  "memory": [
    {
      "title": "Between you and me",
      "body": "After a preposition, always use the object form: between you and me, for him and her."
    }
  ],
  "examples": {
    "easy": [
      {
        "question": "Choose the correct option: She sings very ___ (good / well).",
        "understanding": "The word describes how she sings.",
        "concept": "Adverb modifies a verb.",
        "method": "Pick the adverb.",
        "steps": [
          "'Sings' is a verb",
          "'Well' is the adverb; 'good' is an adjective"
        ],
        "answer": "well"
      }
    ],
    "intermediate": [
      {
        "question": "Choose the correct option: The manager gave the report to Priya and ___ (I / me).",
        "understanding": "After 'to', the pronoun is an object.",
        "concept": "Pronoun case.",
        "method": "Remove 'Priya and'.",
        "steps": [
          "'gave the report to me' is correct",
          "'to I' is wrong"
        ],
        "answer": "me"
      }
    ],
    "hard": [
      {
        "question": "Identify the dependent clause: 'Although the train was late, we reached the venue on time.'",
        "understanding": "Find the clause that cannot stand alone.",
        "concept": "Dependent clauses begin with words like although, because, when.",
        "method": "Split the sentence.",
        "steps": [
          "'Although the train was late' cannot stand alone",
          "'we reached the venue on time' is independent"
        ],
        "answer": "Although the train was late"
      }
    ]
  },
  "mistakes": [
    {
      "mistake": "Using 'good' as an adverb.",
      "fix": "'Good' is an adjective; use 'well' for actions."
    },
    {
      "mistake": "Using 'I' after a preposition.",
      "fix": "Prepositions take object pronouns: 'for you and me'."
    }
  ],
  "strategy": [
    {
      "title": "Read aloud mentally",
      "body": "Many grammar errors sound wrong when the sentence is read slowly."
    }
  ],
  "practice": [
    {
      "question": "He runs ___ (quick / quickly).",
      "answer": "quickly"
    },
    {
      "question": "This is between you and ___ (I / me).",
      "answer": "me"
    },
    {
      "question": "Identify the verb: 'The students submitted the assignment.'",
      "answer": "submitted"
    }
  ]
};

export default content;
