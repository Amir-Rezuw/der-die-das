"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { getCourseStats } from "@/shared/services/repository/stats.util";
import { useConfirm } from "@/shared/components/ConfirmDialog/ConfirmProvider";
import { useCourseStore } from "@/shared/hooks/useCourseStore";
import { readForm, resetForm } from "@/shared/utils/form.util";
import { percent } from "@/shared/utils/format.util";

export const useCoursesPagePresenter = () => {
  const { ready, courses, repository } = useCourseStore();
  const confirm = useConfirm();
  const [editingId, setEditingId] = useState<string | null>(null);
  const courseCards = useMemo(
    () =>
      courses.map((course) => {
        const stats = getCourseStats(course);
        return {
          course,
          stats: { ...stats, accuracyLabel: percent(stats.accuracy) },
          href: `/courses/${course.id}`,
          learnHref: `/courses/${course.id}/learn?mode=course`,
          reviewHref: `/courses/${course.id}/learn?mode=review`,
          mistakesHref: `/courses/${course.id}/learn?mode=mistakes`,
          editing: editingId === course.id,
        };
      }),
    [courses, editingId],
  );

  const createCourse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readForm(form);
    if (!values.title?.trim()) return;
    repository.createCourse({ title: values.title, description: values.description });
    resetForm(form);
  };

  const updateCourse = (event: FormEvent<HTMLFormElement>, courseId: string) => {
    event.preventDefault();
    const values = readForm(event.currentTarget);
    repository.updateCourse(courseId, {
      title: values.title,
      description: values.description,
    });
    setEditingId(null);
  };

  const deleteCourse = async (courseId: string) => {
    const ok = await confirm({
      title: "Delete this course?",
      message: "The course and all of its levels and cards will be permanently removed.",
      confirmLabel: "Delete course",
      tone: "danger",
    });
    if (!ok) return;
    repository.deleteCourse(courseId);
  };

  return {
    ready,
    courseCards,
    hasCourses: courseCards.length > 0,
    editingId,
    createCourse,
    updateCourse,
    deleteCourse,
    setEditingId,
  };
};
