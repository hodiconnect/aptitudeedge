import type { ContentChecks } from "./types";
import { CHECKS as batch1 } from "./batch1";
import { CHECKS as batch2 } from "./batch2";

export const CHECKS: Record<string, ContentChecks> = { ...batch1, ...batch2 };
