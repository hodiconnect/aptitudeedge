import type { Topic } from "./core";
import { tsd } from "./q-tsd";
import { percentages } from "./q-percent";
import { profitLoss } from "./q-pl";
import { simpleInterest } from "./q-si";
import { compoundInterest, ratio } from "./q-ci-ratio-part";
import { averages, ages, timeWork } from "./q-avg-age-work";
import { pipes, trains, boats, mixtures } from "./q-pipes-trains-boats-mix";
import { pnc, probability, numberSystems } from "./q-num-hcf-pnc-prob";
import { numberSeries, alphabetSeries, coding, directions } from "./q-lr1";
import { blood, ranking, venn, syllogisms, analogies, classification } from "./q-lr2";
import { seating, puzzles, dataSufficiency, logicalSequences } from "./q-lr3";
import { tables, barGraphs } from "./q-analytical";
import { slugify } from "../structure";

// Company pattern chapters reuse only machine-verified generators, so every answer still gets
// its independent second check. The topic mix reflects areas these recruiters commonly test;
// placement admins should adjust it as patterns change each year.
type Mix = { company: string; title: string; focus: string[]; topics: Topic[] };
export const COMPANY_MIX: Mix[] = [
  { company: "TCS", title: "TCS NQT Pattern", focus: ["Numerical ability", "Reasoning ability", "Verbal ability"], topics: [percentages, tsd, timeWork, numberSeries, seating, dataSufficiency] },
  { company: "Infosys", title: "Infosys Pattern", focus: ["Logical reasoning and puzzles", "Mathematical ability", "Verbal ability"], topics: [puzzles, seating, tables, probability, pnc, coding] },
  { company: "Wipro", title: "Wipro Pattern", focus: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"], topics: [percentages, profitLoss, ratio, coding, directions, blood] },
  { company: "Accenture", title: "Accenture Pattern", focus: ["Cognitive ability", "Abstract reasoning", "Critical reasoning"], topics: [numberSeries, ratio, averages, syllogisms, blood, logicalSequences] },
  { company: "Cognizant", title: "Cognizant Pattern", focus: ["Quantitative aptitude", "Logical reasoning", "English comprehension"], topics: [tsd, simpleInterest, compoundInterest, logicalSequences, classification, ranking] },
  { company: "Capgemini", title: "Capgemini Pattern", focus: ["Analytical and numerical ability", "Logical reasoning", "Game-based cognitive tasks"], topics: [puzzles, numberSeries, percentages, mixtures, analogies, directions] },
  { company: "HCLTech", title: "HCLTech Pattern", focus: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"], topics: [averages, ages, coding, ranking, profitLoss, trains] },
  { company: "IBM", title: "IBM Pattern", focus: ["Numerical series", "Numerical reasoning and data", "Verbal and logical ability"], topics: [numberSeries, tables, barGraphs, probability, percentages, ratio] },
  { company: "Deloitte", title: "Deloitte Pattern", focus: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"], topics: [profitLoss, timeWork, venn, dataSufficiency, compoundInterest, seating] },
  { company: "Tech Mahindra", title: "Tech Mahindra Pattern", focus: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"], topics: [percentages, pipes, alphabetSeries, analogies, averages, blood] },
  { company: "LTIMindtree", title: "LTIMindtree Pattern", focus: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"], topics: [tsd, trains, boats, syllogisms, seating, numberSystems] },
];

const gather = (ts: Topic[], l: "EASY" | "INTERMEDIATE" | "HARD") => ts.flatMap((t) => t.gens[l]);
export const COMPANY_TOPICS: Topic[] = COMPANY_MIX.map((m) => ({
  slug: slugify(m.title), category: "Company-Specific Preparation", company: m.company,
  gens: { EASY: gather(m.topics, "EASY"), INTERMEDIATE: gather(m.topics, "INTERMEDIATE"), HARD: gather(m.topics, "HARD") },
}));

// Final assessment: a broad mix across Quant, Reasoning and DI.
const FINAL = [percentages, profitLoss, tsd, timeWork, ratio, averages, simpleInterest, compoundInterest, probability, pnc, numberSeries, coding, blood, syllogisms, seating, puzzles, dataSufficiency, tables, barGraphs, directions];
export const finalAssessment: Topic = { slug: "final-placement-readiness-assessment", category: "Final Placement Readiness Assessment", gens: { EASY: gather(FINAL, "EASY"), INTERMEDIATE: gather(FINAL, "INTERMEDIATE"), HARD: gather(FINAL, "HARD") } };
