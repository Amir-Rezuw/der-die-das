import { NextResponse } from "next/server";
import { updateCoursesForAnswer, updateCoursesForLearned } from "@/features/learning-session/learningSession.util";
import { createServerCourseRepository } from "@/shared/services/repository/serverCourse.repository";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.cardId !== "string" || typeof body?.correct !== "boolean") {
    return NextResponse.json({ error: "Valid cardId and correct are required." }, { status: 400 });
  }

  const learnedCardIds = isStringArray(body.learnedCardIds) ? body.learnedCardIds : [];
  const repository = createServerCourseRepository();
  const courses = updateCoursesForLearned(
    updateCoursesForAnswer(repository.getCourses(), body.cardId, body.correct),
    learnedCardIds,
  );
  repository.saveCourses(courses);
  return NextResponse.json({ courses });
}

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");
