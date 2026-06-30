import { createCard, createDefaultStats, type CreateCardInput } from "@/entities/card/card.factory";
import type { Card } from "@/entities/card/card.types";
import { createLevel, type CreateLevelInput } from "@/entities/level/level.factory";
import type { Course } from "@/entities/course/course.types";
import { nowIso } from "@/shared/utils/date.util";

export const findCourse = (courses: Course[], courseId: string) =>
  courses.find((course) => course.id === courseId);

export const findLevel = (course: Course | undefined, levelId: string) =>
  course?.levels.find((level) => level.id === levelId);

export const upsertLevel = (
  courses: Course[],
  courseId: string,
  input: CreateLevelInput & { id?: string },
): Course[] =>
  courses.map((course) => {
    if (course.id !== courseId) return course;
    const levels = input.id
      ? course.levels.map((level) =>
          level.id === input.id
            ? { ...level, ...input, title: input.title.trim(), updatedAt: nowIso() }
            : level,
        )
      : [...course.levels, createLevel(input)];
    return { ...course, levels, updatedAt: nowIso() };
  });

export const deleteLevel = (courses: Course[], courseId: string, levelId: string) =>
  courses.map((course) =>
    course.id === courseId
      ? { ...course, levels: course.levels.filter((level) => level.id !== levelId) }
      : course,
  );

export const reorderLevels = (
  courses: Course[],
  courseId: string,
  levelId: string,
  direction: -1 | 1,
) =>
  courses.map((course) => {
    if (course.id !== courseId) return course;
    const index = course.levels.findIndex((level) => level.id === levelId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= course.levels.length) return course;
    const levels = [...course.levels];
    [levels[index], levels[target]] = [levels[target], levels[index]];
    return { ...course, levels, updatedAt: nowIso() };
  });

export const upsertCard = (
  courses: Course[],
  courseId: string,
  levelId: string,
  input: CreateCardInput & { id?: string },
) =>
  updateCards(courses, courseId, levelId, (cards) =>
    input.id
      ? cards.map((card) => (card.id === input.id ? updateCard(card, input) : card))
      : [...cards, createCard(input)],
  );

export const updateCards = (
  courses: Course[],
  courseId: string,
  levelId: string,
  updater: (cards: Card[]) => Card[],
) =>
  courses.map((course) =>
    course.id === courseId
      ? {
          ...course,
          levels: course.levels.map((level) =>
            level.id === levelId ? { ...level, cards: updater(level.cards) } : level,
          ),
        }
      : course,
  );

export const resetLevelProgress = (
  courses: Course[],
  courseId: string,
  levelId: string,
) =>
  updateCards(courses, courseId, levelId, (cards) =>
    cards.map((card) => ({
      ...card,
      learned: false,
      stats: createDefaultStats(),
      updatedAt: nowIso(),
    })),
  );

const updateCard = (card: Card, input: CreateCardInput): Card => ({
  ...card,
  noun: input.noun.trim(),
  article: input.article,
  meaning: input.meaning?.trim() || undefined,
  updatedAt: nowIso(),
});
