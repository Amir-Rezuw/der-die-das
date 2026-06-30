import type { Level } from "./level.types";
import { createId } from "@/shared/utils/id.util";
import { nowIso } from "@/shared/utils/date.util";

export type CreateLevelInput = { title: string; description?: string };

export const createLevel = (input: CreateLevelInput): Level => {
  const timestamp = nowIso();
  return {
    id: createId("level"),
    title: input.title.trim(),
    description: input.description?.trim() || undefined,
    cards: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};
