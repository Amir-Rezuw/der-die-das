import type { Article } from "../article/article.types";
import type { Card, CardStats } from "./card.types";
import { createId } from "@/shared/utils/id.util";
import { nowIso } from "@/shared/utils/date.util";

export type CreateCardInput = { noun: string; article: Article; meaning?: string };

export const createDefaultStats = (): CardStats => ({
  timesSeen: 0,
  timesCorrect: 0,
  timesWrong: 0,
  streak: 0,
  mastered: false,
});

export const createCard = (input: CreateCardInput): Card => {
  const timestamp = nowIso();
  return {
    id: createId("card"),
    noun: input.noun.trim(),
    article: input.article,
    learned: false,
    meaning: input.meaning?.trim() || undefined,
    createdAt: timestamp,
    updatedAt: timestamp,
    stats: createDefaultStats(),
  };
};
