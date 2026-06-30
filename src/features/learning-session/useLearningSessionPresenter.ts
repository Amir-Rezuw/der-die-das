"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import type { Article } from "@/entities/article/article.types";
import { useCourseStore } from "@/shared/hooks/useCourseStore";
import { useLearningProgress } from "@/shared/hooks/useLearningProgress";
import { findCourse, findLevel } from "@/shared/services/repository/courseData.util";
import { getCourseCards } from "@/shared/services/repository/stats.util";
import { createQuestionsFromCards, getInitialStage, getProgress, getResult, getRoundCards, getRoundCount, getScore, hasNextRound, selectCardsForMode } from "./learningSession.util";
import type { PracticeMode, SessionStage } from "./learningSession.types";

export const useLearningSessionPresenter = () => {
  const params = useParams<{ courseId: string; levelId?: string }>();
  const mode = (useSearchParams().get("mode") ?? "course") as PracticeMode;
  const { ready, courses } = useCourseStore();
  const { markLearned, recordAnswer } = useLearningProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Article | "unknown" | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [streak, setStreak] = useState(0);
  const [points, setPoints] = useState(0);
  const [masteredWords, setMasteredWords] = useState(0);
  const course = useMemo(() => findCourse(courses, params.courseId), [courses, params.courseId]);
  const level = useMemo(() => findLevel(course, params.levelId ?? ""), [course, params.levelId]);
  const sourceCards = useMemo(() => params.levelId ? level?.cards ?? [] : course ? getCourseCards(course) : [], [course, level, params.levelId]);
  const [studyCards, setStudyCards] = useState(() => selectCardsForMode(sourceCards, mode));
  const [round, setRound] = useState(0);
  const [roundCards, setRoundCards] = useState(() => getRoundCards(studyCards, mode, 0));
  const [stage, setStage] = useState<SessionStage>(() => getInitialStage(mode, studyCards));
  const [introIndex, setIntroIndex] = useState(0);
  const [questions, setQuestions] = useState(() => createQuestionsFromCards(roundCards));
  const [questionKey, setQuestionKey] = useState("");
  const sessionKey = useMemo(
    () => `${mode}:${sourceCards.map((card) => card.id).join("|")}`,
    [mode, sourceCards],
  );
  const question = questions[index];
  const introCard = stage === "intro" ? roundCards[introIndex] : null;
  const answered = stage === "quiz" && selected !== null;
  const complete = stage === "quiz" && questions.length > 0 && index >= questions.length;
  const correct = answered && selected !== "unknown" && selected === question?.card.article;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (questionKey === sessionKey) return;
      const cardsForSession = selectCardsForMode(sourceCards, mode);
      const cardsForRound = getRoundCards(cardsForSession, mode, 0);
      setStudyCards(cardsForSession);
      setRound(0);
      setRoundCards(cardsForRound);
      setStage(getInitialStage(mode, cardsForSession));
      setIntroIndex(0);
      setQuestions(createQuestionsFromCards(cardsForRound));
      setQuestionKey(sessionKey);
      setIndex(0);
      setSelected(null);
      setResults([]);
      setStreak(0);
      setPoints(0);
      setMasteredWords(0);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [mode, questionKey, sessionKey, sourceCards]);

  const answer = useCallback((article: Article | null) => {
    if (stage !== "quiz" || !question || answered) return;
    const isCorrect = article === question.card.article;
    const nextStreak = isCorrect ? streak + 1 : 0;
    setSelected(article ?? "unknown");
    setResults([...results, isCorrect]);
    setStreak(nextStreak);
    setPoints(points + getScore(isCorrect, nextStreak));
    if (!question.card.stats.mastered && nextStreak >= 3) {
      setMasteredWords(masteredWords + 1);
    }
    recordAnswer(question.card.id, isCorrect, mode === "new" ? roundCards.map((card) => card.id) : []);
  }, [answered, masteredWords, mode, points, question, recordAnswer, results, roundCards, stage, streak]);

  const nextIntro = useCallback(() => {
    if (stage !== "intro") return;
    if (introIndex + 1 >= roundCards.length) {
      markLearned(roundCards.map((card) => card.id));
      setStage("quiz");
      setIndex(0);
      return;
    }
    setIntroIndex(introIndex + 1);
  }, [introIndex, markLearned, roundCards, stage]);

  const previousIntro = useCallback(() =>
    stage === "intro" && introIndex > 0 && setIntroIndex(introIndex - 1), [introIndex, stage]);

  const next = useCallback(() => {
    if (!answered) return;
    if (index + 1 >= questions.length && hasNextRound(studyCards, mode, round)) {
      const nextRound = round + 1;
      const cardsForRound = getRoundCards(studyCards, mode, nextRound);
      setRound(nextRound);
      setRoundCards(cardsForRound);
      setQuestions(createQuestionsFromCards(cardsForRound));
      setStage(getInitialStage(mode, cardsForRound));
      setIntroIndex(0);
      setIndex(0);
      setSelected(null);
      return;
    }
    setSelected(null);
    setIndex(index + 1);
  }, [answered, index, mode, questions.length, round, studyCards]);

  const restart = () => {
    const cardsForRound = getRoundCards(studyCards, mode, 0);
    setIndex(0);
    setSelected(null);
    setResults([]);
    setStreak(0);
    setPoints(0);
    setMasteredWords(0);
    setRound(0);
    setRoundCards(cardsForRound);
    setIntroIndex(0);
    setStage(getInitialStage(mode, studyCards));
    setQuestions(createQuestionsFromCards(cardsForRound));
  };

  const handleKey = useCallback((key: string) => {
    if ((key === "Enter" || key === " ") && stage === "intro") nextIntro();
    if (["1", "2", "3"].includes(key) && question && !answered) answer(question.options[Number(key) - 1]);
    if ((key === "Enter" || key === " ") && answered) next();
  }, [answer, answered, next, nextIntro, question, stage]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => handleKey(event.key);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleKey]);

  return {
    ready, course, level, mode, introCard, question, answered, complete, selected, correct, streak, points,
    progress: getProgress(stage, introIndex, roundCards.length, index, questions.length, answered),
    number: Math.min(index + 1, questions.length), total: questions.length,
    introNumber: Math.min(introIndex + 1, roundCards.length), introTotal: roundCards.length,
    roundNumber: round + 1, roundTotal: getRoundCount(studyCards, mode), canGoToPreviousIntro: introIndex > 0,
    backHref: params.levelId ? `/courses/${params.courseId}/levels/${params.levelId}` : `/courses/${params.courseId}`,
    result: getResult(results, points, masteredWords),
    answer, next, nextIntro, previousIntro, restart,
  };
};
