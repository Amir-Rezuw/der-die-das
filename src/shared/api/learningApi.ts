import type { Course } from "@/entities/course/course.types";
import { httpClient } from "./httpClient";

type CoursesResponse = { courses: Course[] };

export const learningApi = {
  async markLearned(cardIds: string[]): Promise<Course[]> {
    const { data } = await httpClient.post<CoursesResponse>("/learning/learned", { cardIds });
    return data.courses;
  },

  async recordAnswer(input: {
    cardId: string;
    correct: boolean;
    learnedCardIds: string[];
  }): Promise<Course[]> {
    const { data } = await httpClient.post<CoursesResponse>("/learning/answer", input);
    return data.courses;
  },

  async resetLevelProgress(courseId: string, levelId: string): Promise<Course[]> {
    const { data } = await httpClient.post<CoursesResponse>(
      `/courses/${courseId}/levels/${levelId}/reset`,
    );
    return data.courses;
  },
};
