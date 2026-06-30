"use client";

import { useState } from "react";
import { DATA_VERSION, isCourseArray, normalizeAppData } from "@/shared/services/repository/dataValidation.util";
import { useConfirm } from "@/shared/components/ConfirmDialog/ConfirmProvider";
import { useCourseStore } from "@/shared/hooks/useCourseStore";
import { downloadText } from "@/shared/utils/download.util";
import { parseJson } from "@/shared/utils/safeJson.util";
import { toTsv } from "@/shared/utils/format.util";
import type { Course } from "@/entities/course/course.types";

export const useSettingsPagePresenter = () => {
  const { ready, courses, save, repository } = useCourseStore();
  const confirm = useConfirm();
  const [fullJson, setFullJson] = useState("");
  const [courseJson, setCourseJson] = useState("");
  const [message, setMessage] = useState("");

  const exportAll = () =>
    downloadText("der-die-das-data.json", JSON.stringify({ version: DATA_VERSION, courses }, null, 2), "application/json");

  const importAll = async () => {
    const data = normalizeAppData(parseJson(fullJson));
    if (!data) return setMessage("Invalid full data JSON.");
    if (courses.length && !(await confirm({
      title: "Overwrite all courses?",
      message: "Importing replaces every existing course, level, and progress record with this file.",
      confirmLabel: "Overwrite all",
      tone: "primary",
    }))) return;
    save(data.courses);
    setMessage("Imported full data.");
  };

  const exportCourse = (courseId: string) => {
    const course = courses.find((item) => item.id === courseId);
    if (course) downloadText(`${course.title}.json`, JSON.stringify(course, null, 2), "application/json");
  };

  const importCourse = async () => {
    const parsed = parseJson<Course>(courseJson);
    const candidate = parsed ? [parsed] : null;
    if (!isCourseArray(candidate)) return setMessage("Invalid course JSON.");
    const courseToImport = candidate[0];
    if (courses.some((course) => course.id === courseToImport.id) && !(await confirm({
      title: "Overwrite this course?",
      message: "A course with the same id already exists and will be replaced.",
      confirmLabel: "Overwrite course",
      tone: "primary",
    }))) return;
    save([courseToImport, ...courses.filter((course) => course.id !== courseToImport.id)]);
    setMessage("Imported one course.");
  };

  const exportLevel = (courseId: string, levelId: string) => {
    const level = courses.find((course) => course.id === courseId)?.levels.find((item) => item.id === levelId);
    if (level) downloadText(`${level.title}.tsv`, toTsv(level.cards.map((card) => [card.article, card.noun])), "text/tab-separated-values");
  };

  const clearAll = async () => {
    if (!(await confirm({
      title: "Clear all local data?",
      message: "This permanently removes all courses, levels, and learning progress from this device.",
      confirmLabel: "Clear everything",
      tone: "danger",
    }))) return;
    repository.clear();
    setMessage("Local data cleared.");
  };

  return { ready, courses, fullJson, courseJson, message, setFullJson, setCourseJson, exportAll, importAll, exportCourse, importCourse, exportLevel, clearAll };
};
