import type { ContentChecks } from "./types";
import { CHECKS as batch1 } from "./batch1";
import { CHECKS as batch2 } from "./batch2";
import { CHECKS as batch3 } from "./batch3";
import { CHECKS as batch4 } from "./batch4";
import { CHECKS as batch5 } from "./batch5";
import { CHECKS as batch6 } from "./batch6";
import { CHECKS as batch7 } from "./batch7";
import { CHECKS as batch8 } from "./batch8";
import { CHECKS as batch9 } from "./batch9";
import { CHECKS as batch10 } from "./batch10";
import { CHECKS as batch11 } from "./batch11";
import { CHECKS as batch12 } from "./batch12";

export const CHECKS: Record<string, ContentChecks> = { ...batch1, ...batch2, ...batch3, ...batch4, ...batch5, ...batch6, ...batch7, ...batch8, ...batch9, ...batch10, ...batch11, ...batch12 };
