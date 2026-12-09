import type { Topic } from "./core";
import { tsd } from "./q-tsd";
import { percentages } from "./q-percent";
import { profitLoss } from "./q-pl";
import { simpleInterest } from "./q-si";
import { compoundInterest, ratio, partnership } from "./q-ci-ratio-part";
import { ciRatioPartSolvers } from "./solvers/ci-ratio-part";
import { tsdSolvers } from "./solvers/tsd";
import { percentSolvers } from "./solvers/percent";
import { plSolvers } from "./solvers/pl";
import { siSolvers } from "./solvers/si";

export const TOPICS: Topic[] = [tsd, percentages, profitLoss, simpleInterest, compoundInterest, ratio, partnership];
export const SOLVERS: Record<string, (text: string) => string> = { ...tsdSolvers, ...percentSolvers, ...plSolvers, ...siSolvers, ...ciRatioPartSolvers };
