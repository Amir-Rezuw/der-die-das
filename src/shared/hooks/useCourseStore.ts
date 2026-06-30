"use client";

import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Course } from "@/entities/course/course.types";
import type { CreateCourseInput, UpdateCourseInput } from "@/entities/course/course.factory";
import { courseApi } from "../api/courseApi";

export const COURSES_QUERY_KEY = ["courses"] as const;

export const useCourseStore = () => {
  const queryClient = useQueryClient();
  const coursesQuery = useQuery({
    queryKey: COURSES_QUERY_KEY,
    queryFn: courseApi.getCourses,
  });

  const setCoursesCache = (courses: Course[]) =>
    queryClient.setQueryData<Course[]>(COURSES_QUERY_KEY, courses);

  const saveMutation = useMutation({
    mutationFn: courseApi.saveCourses,
    onMutate: setCoursesCache,
    onSuccess: setCoursesCache,
  });
  const createMutation = useMutation({
    mutationFn: courseApi.createCourse,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY }),
  });
  const updateMutation = useMutation({
    mutationFn: ({ courseId, input }: { courseId: string; input: UpdateCourseInput }) =>
      courseApi.updateCourse(courseId, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY }),
  });
  const deleteMutation = useMutation({
    mutationFn: courseApi.deleteCourse,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY }),
  });
  const clearMutation = useMutation({
    mutationFn: courseApi.clearCourses,
    onSuccess: setCoursesCache,
  });

  const repository = useMemo(
    () => ({
      createCourse: (input: CreateCourseInput) => createMutation.mutate(input),
      updateCourse: (courseId: string, input: UpdateCourseInput) =>
        updateMutation.mutate({ courseId, input }),
      deleteCourse: (courseId: string) => deleteMutation.mutate(courseId),
      clear: () => clearMutation.mutate(),
    }),
    [clearMutation, createMutation, deleteMutation, updateMutation],
  );

  return {
    ready: !coursesQuery.isLoading,
    courses: coursesQuery.data ?? [],
    repository,
    save: (courses: Course[]) => saveMutation.mutate(courses),
    load: () => void coursesQuery.refetch(),
  };
};
