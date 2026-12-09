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
};
