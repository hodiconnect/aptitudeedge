import "server-only";
import { cache } from "react";
import { db } from "./db";

export const getSettings = cache(async () => {
  return (await db.appSettings.findUnique({ where: { id: 1 } })) ?? (await db.appSettings.create({ data: { id: 1 } }));
});

export const getAssessmentConfigs = cache(async () => {
  const rows = await db.assessmentConfig.findMany();
  return Object.fromEntries(rows.map((r) => [r.level, r])) as Record<
    "EASY" | "INTERMEDIATE" | "HARD",
    (typeof rows)[number]
  >;
});
