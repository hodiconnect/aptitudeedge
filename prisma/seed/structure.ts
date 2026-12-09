// Default programme structure (spec section 4). Admins can add, remove, reorder and edit afterwards.
export const PROGRAMME_NAME = "AptitudeEdge Placement Aptitude Programme";

export const PHASES: { title: string; description: string; chapters: string[] }[] = [
  {
    title: "Quantitative Aptitude",
    description: "Arithmetic and quantitative techniques tested in every IT recruitment aptitude round.",
    chapters: [
      "Number Systems", "Simplification and Approximation", "Percentages", "Profit and Loss", "Simple Interest",
      "Compound Interest", "Ratio and Proportion", "Partnership", "Averages", "Problems on Ages", "Time and Work",
      "Pipes and Cisterns", "Time, Speed and Distance", "Trains", "Boats and Streams", "Mixtures and Alligations",
      "Permutations and Combinations", "Probability", "HCF and LCM", "Mensuration", "Geometry", "Data Interpretation",
    ],
  },
  {
    title: "Logical Reasoning",
    description: "Pattern recognition, deduction and arrangement problems.",
    chapters: [
      "Number Series", "Alphabet Series", "Coding and Decoding", "Blood Relations", "Direction Sense",
      "Seating Arrangements", "Puzzles", "Syllogisms", "Statement and Conclusions", "Analogies", "Classification",
      "Ranking and Ordering", "Clocks", "Calendars", "Venn Diagrams", "Data Sufficiency", "Logical Sequences",
      "Non-verbal Reasoning",
    ],
  },
  {
    title: "Verbal Ability",
    description: "Grammar, vocabulary and comprehension for the verbal section.",
    chapters: [
      "Grammar Fundamentals", "Subject-Verb Agreement", "Tenses", "Articles and Prepositions", "Sentence Correction",
      "Error Identification", "Vocabulary", "Synonyms and Antonyms", "Idioms and Phrases", "Reading Comprehension",
      "Para Jumbles", "Sentence Completion", "Cloze Tests", "Verbal Analogies",
    ],
  },
  {
    title: "Analytical and Data Interpretation",
    description: "Reading and reasoning with tables, charts and case data.",
    chapters: [
      "Tables", "Bar Graphs", "Pie Charts", "Line Graphs", "Caselet Analysis", "Data Comparison",
      "Logical Data Analysis", "Multi-source Data Interpretation",
    ],
  },
  {
    title: "Advanced Placement Aptitude",
    description: "Higher-difficulty problems seen in advanced and digital-track rounds.",
    chapters: [
      "Advanced Mathematical Reasoning", "Advanced Probability", "Advanced Permutations and Combinations",
      "Advanced Time and Work", "Advanced Logical Puzzles", "Complex Data Interpretation", "Critical Reasoning",
      "Advanced Analytical Problems",
    ],
  },
  {
    title: "Company-Specific Preparation",
    description: "Pattern-based practice for individual recruiters.",
    chapters: [
      "TCS NQT Pattern", "Infosys Pattern", "Wipro Pattern", "Accenture Pattern", "Cognizant Pattern",
      "Capgemini Pattern", "HCLTech Pattern", "IBM Pattern", "Deloitte Pattern", "Tech Mahindra Pattern",
      "LTIMindtree Pattern",
    ],
  },
  {
    title: "Final Placement Readiness Assessment",
    description: "Mixed-topic assessment that confirms placement readiness.",
    chapters: ["Final Placement Readiness Assessment"],
  },
];

export const COMPANIES = [
  "TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Capgemini", "HCLTech", "IBM", "Deloitte",
  "Tech Mahindra", "LTIMindtree",
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
