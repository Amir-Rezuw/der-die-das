import type { CardStats } from "./card.types";
import { addMinutes, addDays, nowIso } from "@/shared/utils/date.util";

export const isDue = (stats: CardStats, now = new Date()): boolean =>
  !stats.nextReviewAt || new Date(stats.nextReviewAt).getTime() <= now.getTime();

export const updateStatsForAnswer = (
  stats: CardStats,
  correct: boolean,
  now = new Date(),
): CardStats => {
  const streak = correct ? stats.streak + 1 : 0;
  const mastered = correct ? streak >= 3 || stats.mastered : false;
  return {
    timesSeen: stats.timesSeen + 1,
    timesCorrect: stats.timesCorrect + (correct ? 1 : 0),
    timesWrong: stats.timesWrong + (correct ? 0 : 1),
    streak,
    mastered,
    lastSeenAt: nowIso(now),
    nextReviewAt: getNextReviewAt(correct, streak, mastered, now),
  };
};

const getNextReviewAt = (
  correct: boolean,
  streak: number,
  mastered: boolean,
  now: Date,
): string => {
  if (!correct) return addMinutes(now, 2);
  if (mastered) return addDays(now, 7);
  if (streak === 1) return addMinutes(now, 10);
  if (streak === 2) return addDays(now, 1);
  return addDays(now, 3);
};
