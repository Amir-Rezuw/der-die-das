import type { Article } from "../article/article.types";

export type CardStats = {
  timesSeen: number;
  timesCorrect: number;
  timesWrong: number;
  streak: number;
  mastered: boolean;
  lastSeenAt?: string;
  nextReviewAt?: string;
};

export type Card = {
  id: string;
  noun: string;
  article: Article;
  learned: boolean;
  meaning?: string;
  createdAt: string;
  updatedAt: string;
  stats: CardStats;
};
