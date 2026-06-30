import type { Card } from "@/entities/card/card.types";
import type { Course } from "@/entities/course/course.types";
import { isDue } from "@/entities/card/cardStats.util";
import { isCardLearned } from "@/entities/card/cardLearning.util";

export type CourseStats = {
  total: number;
  learned: number;
  due: number;
  mastered: number;
  mistakes: number;
  accuracy: number;
};

export const getCourseCards = (course: Course): Card[] =>
  course.levels.flatMap((level) => level.cards);

export const getStats = (cards: Card[]): CourseStats => {
  const correct = cards.reduce((sum, card) => sum + card.stats.timesCorrect, 0);
  const seen = cards.reduce((sum, card) => sum + card.stats.timesSeen, 0);
  return {
    total: cards.length,
    learned: cards.filter(isCardLearned).length,
    due: cards.filter((card) => isDue(card.stats)).length,
    mastered: cards.filter((card) => card.stats.mastered).length,
    mistakes: cards.filter((card) => card.stats.timesWrong > 0).length,
    accuracy: seen ? Math.round((correct / seen) * 100) : 0,
  };
};

export const getCourseStats = (course: Course): CourseStats =>
  getStats(getCourseCards(course));
