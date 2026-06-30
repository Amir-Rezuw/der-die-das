"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { normalizeArticle } from "@/entities/article/article.guards";
import { createCard } from "@/entities/card/card.factory";
import { useConfirm } from "@/shared/components/ConfirmDialog/ConfirmProvider";
import { useCourseStore } from "@/shared/hooks/useCourseStore";
import { useLearningProgress } from "@/shared/hooks/useLearningProgress";
import { findCourse, findLevel, updateCards, upsertCard } from "@/shared/services/repository/courseData.util";
import { getStats } from "@/shared/services/repository/stats.util";
import { percent } from "@/shared/utils/format.util";
import { readForm, resetForm } from "@/shared/utils/form.util";

export const useLevelDetailPagePresenter = () => {
  const { courseId, levelId } = useParams<{ courseId: string; levelId: string }>();
  const { ready, courses, save } = useCourseStore();
  const { resetLevelProgress } = useLearningProgress();
  const confirm = useConfirm();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [error, setError] = useState("");
  const course = useMemo(() => findCourse(courses, courseId), [courses, courseId]);
  const level = useMemo(() => findLevel(course, levelId), [course, levelId]);
  const stats = useMemo(() => level ? { ...getStats(level.cards), accuracyLabel: percent(getStats(level.cards).accuracy) } : null, [level]);
  const existingNouns = useMemo(() => level?.cards.map((card) => card.noun) ?? [], [level]);

  const submitCard = (event: FormEvent<HTMLFormElement>, cardId?: string) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readForm(form);
    const article = normalizeArticle(values.article ?? "");
    const duplicate = level?.cards.some((card) => card.noun.toLowerCase() === values.noun?.trim().toLowerCase() && card.id !== cardId);
    if (!article || !values.noun?.trim() || duplicate) return setError("Use der, die, or das and a unique noun.");
    save(upsertCard(courses, courseId, levelId, { id: cardId, noun: values.noun, article, meaning: values.meaning }));
    setError("");
    setEditingId(null);
    resetForm(form);
  };

  const deleteCard = async (cardId: string) => {
    const ok = await confirm({
      title: "Delete this card?",
      message: "This card and its learning progress will be permanently removed.",
      confirmLabel: "Delete card",
      tone: "danger",
    });
    if (!ok) return;
    save(updateCards(courses, courseId, levelId, (cards) => cards.filter((card) => card.id !== cardId)));
  };

  const importCards = (rows: { article: "der" | "die" | "das"; noun: string }[]) => {
    save(updateCards(courses, courseId, levelId, (cards) => [...cards, ...rows.map(createCard)]));
  };

  const resetProgress = async () => {
    const ok = await confirm({
      title: "Reset level progress?",
      message: "Learning progress for every card in this level will be cleared.",
      confirmLabel: "Reset progress",
      tone: "danger",
    });
    if (!ok) return;
    resetLevelProgress(courseId, levelId);
  };

  return {
    ready, course, level, stats, existingNouns, editingId, bulkOpen, error,
    learnHref: `/courses/${courseId}/levels/${levelId}/learn?mode=new`,
    reviewHref: `/courses/${courseId}/levels/${levelId}/learn?mode=review`,
    learnedReviewHref: `/courses/${courseId}/levels/${levelId}/learn?mode=learned`,
    mistakesHref: `/courses/${courseId}/levels/${levelId}/learn?mode=mistakes`,
    practiceHref: `/courses/${courseId}/levels/${levelId}/learn?mode=level`,
    submitCard, deleteCard, importCards, resetProgress, setEditingId, setBulkOpen,
  };
};
