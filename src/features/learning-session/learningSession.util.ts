import { isDue, updateStatsForAnswer } from "@/entities/card/cardStats.util";
import { isCardLearned } from "@/entities/card/cardLearning.util";
import type { Card } from "@/entities/card/card.types";
import type { Course } from "@/entities/course/course.types";
import { shuffle } from "@/shared/utils/shuffle.util";
import { getAnswerOptions } from "./answerOptions.util";
import type { PracticeMode, SessionQuestion, SessionStage } from "./learningSession.types";

const LEARN_ROUND_SIZE = 6;

export const selectCardsForMode = (cards: Card[], mode: PracticeMode): Card[] => {
  if (mode === "new") return cards.filter((card) => !isCardLearned(card));
  if (mode === "review") return cards.filter((card) => isDue(card.stats));
  if (mode === "learned") return cards.filter(isCardLearned);
  if (mode === "mistakes") return cards.filter((card) => card.stats.timesWrong > 0);
  return cards;
};

export const getRoundCards = (cards: Card[], mode: PracticeMode, round: number): Card[] => {
  if (mode !== "new") return cards;
  const start = round * LEARN_ROUND_SIZE;
  return cards.slice(start, start + LEARN_ROUND_SIZE);
};

export const getRoundCount = (cards: Card[], mode: PracticeMode): number => {
  if (mode !== "new") return cards.length ? 1 : 0;
  return Math.ceil(cards.length / LEARN_ROUND_SIZE);
};

export const hasNextRound = (cards: Card[], mode: PracticeMode, round: number): boolean =>
  round + 1 < getRoundCount(cards, mode);

export const updateCoursesForAnswer = (
  courses: Course[],
  cardId: string,
  isCorrect: boolean,
): Course[] =>
  courses.map((course) => ({
    ...course,
    levels: course.levels.map((level) => ({
      ...level,
      cards: level.cards.map((card) =>
        card.id === cardId
          ? { ...card, learned: true, stats: updateStatsForAnswer(card.stats, isCorrect) }
          : card,
      ),
    })),
  }));

export const updateCoursesForLearned = (courses: Course[], cardIds: string[]): Course[] =>
  courses.map((course) => ({
    ...course,
    levels: course.levels.map((level) => ({
      ...level,
      cards: level.cards.map((card) =>
        cardIds.includes(card.id) ? { ...card, learned: true } : card,
      ),
    })),
  }));

export const getInitialStage = (mode: PracticeMode, cards: Card[]): SessionStage =>
  mode === "new" && cards.length > 0 ? "intro" : "quiz";

export const createQuestionsFromCards = (cards: Card[]): SessionQuestion[] =>
  shuffle(cards).map((card) => ({
    card,
    options: getAnswerOptions(),
  }));

export const createQuestions = (
  cards: Card[],
  mode: PracticeMode,
): SessionQuestion[] =>
  createQuestionsFromCards(selectCardsForMode(cards, mode));

export const getScore = (correct: boolean, streak: number) =>
  correct ? 10 + Math.min(streak, 5) * 2 : 0;

export const getResult = (results: boolean[], points: number, mastered: number) => {
  const correct = results.filter(Boolean).length;
  const wrong = results.length - correct;
  return {
    correct,
    wrong,
    words: results.length,
    mastered,
    points,
    accuracy: results.length ? Math.round((correct / results.length) * 100) : 0,
  };
};

export const getProgress = (
  stage: SessionStage,
  introIndex: number,
  introTotal: number,
  quizIndex: number,
  quizTotal: number,
  answered: boolean,
) => {
  if (stage === "intro") return introTotal ? ((introIndex + 1) / introTotal) * 100 : 0;
  return quizTotal ? ((quizIndex + (answered ? 1 : 0)) / quizTotal) * 100 : 0;
};
