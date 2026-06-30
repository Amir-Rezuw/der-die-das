import type { Article } from "@/entities/article/article.types";
import type { Card } from "@/entities/card/card.types";

export type PracticeMode = "new" | "review" | "learned" | "mistakes" | "level" | "course";

export type SessionStage = "intro" | "quiz";

export type SessionQuestion = {
  card: Card;
  options: Article[];
};

export type AnswerResult = {
  correct: boolean;
  selected: Article | null;
  cardId: string;
};
