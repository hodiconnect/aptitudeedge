import type { ChapterContent } from "../../../src/lib/content-types";
import tsd from "./time-speed-distance";
import percentages from "./percentages";
import profitLoss from "./profit-and-loss";
import simpleInterest from "./simple-interest";
import compoundInterest from "./compound-interest";
import ratio from "./ratio-and-proportion";
import partnership from "./partnership";
import averages from "./averages";
import ages from "./problems-on-ages";
import timeWork from "./time-and-work";
import pipes from "./pipes-and-cisterns";
import trains from "./trains";
import boats from "./boats-and-streams";
import mixtures from "./mixtures-and-alligations";
import numberSystems from "./number-systems";
import hcfLcm from "./hcf-and-lcm";
import pnc from "./permutations-and-combinations";
import probability from "./probability";
import simplification from "./simplification-and-approximation";
import mensuration from "./mensuration";
import geometry from "./geometry";
import di from "./data-interpretation";
import numberSeries from "./number-series";
import alphabetSeries from "./alphabet-series";
import coding from "./coding-and-decoding";
import clocks from "./clocks";
import calendars from "./calendars";
import directions from "./direction-sense";
import blood from "./blood-relations";
import ranking from "./ranking-and-ordering";
import venn from "./venn-diagrams";
import syllogisms from "./syllogisms";
import analogies from "./analogies";
import classification from "./classification";
import seating from "./seating-arrangements";
import puzzles from "./puzzles";
import statementConclusions from "./statement-and-conclusions";
import dataSufficiency from "./data-sufficiency";
import logicalSequences from "./logical-sequences";
import nonVerbal from "./non-verbal-reasoning";
import v0 from "./grammar-fundamentals";
import v1 from "./subject-verb-agreement";
import v2 from "./tenses";
import v3 from "./articles-and-prepositions";
import v4 from "./sentence-correction";
import v5 from "./error-identification";
import v6 from "./vocabulary";
import v7 from "./synonyms-and-antonyms";
import v8 from "./idioms-and-phrases";
import v9 from "./reading-comprehension";
import v10 from "./para-jumbles";
import v11 from "./sentence-completion";
import v12 from "./cloze-tests";
import v13 from "./verbal-analogies";
import a0 from "./tables";
import a1 from "./bar-graphs";
import a2 from "./pie-charts";
import a3 from "./line-graphs";
import a4 from "./caselet-analysis";
import a5 from "./data-comparison";
import a6 from "./logical-data-analysis";
import a7 from "./multi-source-data-interpretation";
import { COMPANY_NOTES, FINAL_NOTES } from "./companies";
import b0 from "./advanced-mathematical-reasoning";
import b1 from "./advanced-probability";
import b2 from "./advanced-permutations-and-combinations";
import b3 from "./advanced-time-and-work";
import b4 from "./advanced-logical-puzzles";
import b5 from "./complex-data-interpretation";
import b6 from "./critical-reasoning";
import b7 from "./advanced-analytical-problems";

export const CONTENT: Record<string, ChapterContent> = {
  "time-speed-and-distance": tsd,
  percentages,
  "profit-and-loss": profitLoss,
  "simple-interest": simpleInterest,
  "compound-interest": compoundInterest,
  "ratio-and-proportion": ratio,
  partnership,
  averages,
  "problems-on-ages": ages,
  "time-and-work": timeWork,
  "pipes-and-cisterns": pipes,
  trains,
  "boats-and-streams": boats,
  "mixtures-and-alligations": mixtures,
  "number-systems": numberSystems,
  "hcf-and-lcm": hcfLcm,
  "permutations-and-combinations": pnc,
  probability,
  "simplification-and-approximation": simplification,
  mensuration,
  geometry,
  "data-interpretation": di,
  "number-series": numberSeries,
  "alphabet-series": alphabetSeries,
  "coding-and-decoding": coding,
  clocks,
  calendars,
  "direction-sense": directions,
  "blood-relations": blood,
  "ranking-and-ordering": ranking,
  "venn-diagrams": venn,
  syllogisms,
  analogies,
  classification,
  "seating-arrangements": seating,
  puzzles,
  "statement-and-conclusions": statementConclusions,
  "data-sufficiency": dataSufficiency,
  "logical-sequences": logicalSequences,
  "non-verbal-reasoning": nonVerbal,
  "grammar-fundamentals": v0,
  "subject-verb-agreement": v1,
  "tenses": v2,
  "articles-and-prepositions": v3,
  "sentence-correction": v4,
  "error-identification": v5,
  "vocabulary": v6,
  "synonyms-and-antonyms": v7,
  "idioms-and-phrases": v8,
  "reading-comprehension": v9,
  "para-jumbles": v10,
  "sentence-completion": v11,
  "cloze-tests": v12,
  "verbal-analogies": v13,
  "tables": a0,
  "bar-graphs": a1,
  "pie-charts": a2,
  "line-graphs": a3,
  "caselet-analysis": a4,
  "data-comparison": a5,
  "logical-data-analysis": a6,
  "multi-source-data-interpretation": a7,
  "advanced-mathematical-reasoning": b0,
  "advanced-probability": b1,
  "advanced-permutations-and-combinations": b2,
  "advanced-time-and-work": b3,
  "advanced-logical-puzzles": b4,
  "complex-data-interpretation": b5,
  "critical-reasoning": b6,
  "advanced-analytical-problems": b7,
  ...Object.fromEntries(Object.entries(COMPANY_NOTES).map(([k, v]) => [k, v.content])),
  "final-placement-readiness-assessment": FINAL_NOTES.content,
};
