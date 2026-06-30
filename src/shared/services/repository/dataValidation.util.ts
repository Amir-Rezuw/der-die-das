import { isArticle } from "@/entities/article/article.guards";
import type { Course } from "@/entities/course/course.types";

export type AppData = { version: number; courses: Course[] };
export const DATA_VERSION = 1;

export const isCourseArray = (value: unknown): value is Course[] =>
  Array.isArray(value) &&
  value.every((course) => {
    if (!course || typeof course !== "object") return false;
    const item = course as Course;
    return (
      typeof item.id === "string" &&
      typeof item.title === "string" &&
      Array.isArray(item.levels) &&
      item.levels.every((level) =>
        level.cards.every((card) => isArticle(card.article) && !!card.stats),
      )
    );
  });

export const normalizeAppData = (value: unknown): AppData | null => {
  if (!value || typeof value !== "object") return null;
  const data = value as Partial<AppData>;
  return data.version === DATA_VERSION && isCourseArray(data.courses)
    ? { version: DATA_VERSION, courses: data.courses }
    : null;
};
