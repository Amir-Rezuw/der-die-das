"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Course } from "@/entities/course/course.types";
import { learningApi } from "../api/learningApi";
import { COURSES_QUERY_KEY } from "./useCourseStore";

export const useLearningProgress = () => {
  const queryClient = useQueryClient();
  const setCoursesCache = (courses: Course[]) =>
    queryClient.setQueryData<Course[]>(COURSES_QUERY_KEY, courses);
  const learnedMutation = useMutation({
    mutationFn: learningApi.markLearned,
    onSuccess: setCoursesCache,
  });
  const answerMutation = useMutation({
    mutationFn: learningApi.recordAnswer,
    onSuccess: setCoursesCache,
  });
  const resetLevelMutation = useMutation({
    mutationFn: ({ courseId, levelId }: { courseId: string; levelId: string }) =>
      learningApi.resetLevelProgress(courseId, levelId),
    onSuccess: setCoursesCache,
  });

  return {
    markLearned: (cardIds: string[]) => learnedMutation.mutate(cardIds),
    recordAnswer: (cardId: string, correct: boolean, learnedCardIds: string[]) =>
      answerMutation.mutate({ cardId, correct, learnedCardIds }),
    resetLevelProgress: (courseId: string, levelId: string) =>
      resetLevelMutation.mutate({ courseId, levelId }),
  };
};
