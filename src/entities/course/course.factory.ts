import type { Course } from "./course.types";
import { createId } from "@/shared/utils/id.util";
import { nowIso } from "@/shared/utils/date.util";

export type CreateCourseInput = { title: string; description?: string };
export type UpdateCourseInput = Partial<CreateCourseInput>;

export const createCourseEntity = (input: CreateCourseInput): Course => {
  const timestamp = nowIso();
  return {
    id: createId("course"),
    title: input.title.trim(),
    description: input.description?.trim() || undefined,
    levels: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};
