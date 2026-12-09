import type { ContentChecks } from "./types";
import { CHECKS as batch1 } from "./batch1";
import { CHECKS as batch2 } from "./batch2";
import { CHECKS as batch3 } from "./batch3";
import { CHECKS as batch4 } from "./batch4";

export const CHECKS: Record<string, ContentChecks> = { ...batch1, ...batch2, ...batch3, ...batch4 };
