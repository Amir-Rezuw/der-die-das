"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { useConfirm } from "@/shared/components/ConfirmDialog/ConfirmProvider";
import { useCourseStore } from "@/shared/hooks/useCourseStore";
import { findCourse, reorderLevels, upsertLevel, deleteLevel } from "@/shared/services/repository/courseData.util";
import { getCourseStats, getStats } from "@/shared/services/repository/stats.util";
import { percent } from "@/shared/utils/format.util";
import { readForm, resetForm } from "@/shared/utils/form.util";

export const useCourseDetailPagePresenter = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { ready, courses, save } = useCourseStore();
  const confirm = useConfirm();
  const [editingId, setEditingId] = useState<string | null>(null);
  const course = useMemo(() => findCourse(courses, courseId), [courses, courseId]);
  const courseStats = useMemo(() => course ? getCourseStats(course) : null, [course]);
  const levels = useMemo(
    () =>
      course?.levels.map((level, index) => {
        const stats = getStats(level.cards);
        return {
          level,
          index,
          stats: { ...stats, accuracyLabel: percent(stats.accuracy) },
          href: `/courses/${courseId}/levels/${level.id}`,
          learnHref: `/courses/${courseId}/levels/${level.id}/learn?mode=new`,
          reviewHref: `/courses/${courseId}/levels/${level.id}/learn?mode=review`,
          learnedReviewHref: `/courses/${courseId}/levels/${level.id}/learn?mode=learned`,
          mistakesHref: `/courses/${courseId}/levels/${level.id}/learn?mode=mistakes`,
          practiceHref: `/courses/${courseId}/levels/${level.id}/learn?mode=level`,
          editing: editingId === level.id,
        };
      }) ?? [],
    [course, courseId, editingId],
  );

  const submitLevel = (event: FormEvent<HTMLFormElement>, levelId?: string) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readForm(form);
    if (!values.title?.trim()) return;
    save(upsertLevel(courses, courseId, {
      id: levelId,
      title: values.title,
      description: values.description,
    }));
    resetForm(form);
    setEditingId(null);
  };

  const removeLevel = async (levelId: string) => {
    const ok = await confirm({
      title: "Delete this level?",
      message: "The level and all of its cards will be permanently removed.",
      confirmLabel: "Delete level",
      tone: "danger",
    });
    if (!ok) return;
    save(deleteLevel(courses, courseId, levelId));
  };

  const moveLevel = (levelId: string, direction: -1 | 1) =>
    save(reorderLevels(courses, courseId, levelId, direction));

  return {
    ready,
    course,
    courseStats,
    levels,
    hasLevels: levels.length > 0,
    courseLearnHref: `/courses/${courseId}/learn?mode=course`,
    courseReviewHref: `/courses/${courseId}/learn?mode=review`,
    courseMistakesHref: `/courses/${courseId}/learn?mode=mistakes`,
    submitLevel,
    removeLevel,
    moveLevel,
    setEditingId,
  };
};
