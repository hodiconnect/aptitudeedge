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
};
