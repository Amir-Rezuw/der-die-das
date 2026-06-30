import { NextResponse } from "next/server";
import { updateCoursesForLearned } from "@/features/learning-session/learningSession.util";
import { createServerCourseRepository } from "@/shared/services/repository/serverCourse.repository";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!isStringArray(body?.cardIds)) {
    return NextResponse.json({ error: "Valid cardIds are required." }, { status: 400 });
  }

  const repository = createServerCourseRepository();
  const courses = updateCoursesForLearned(repository.getCourses(), body.cardIds);
  repository.saveCourses(courses);
  return NextResponse.json({ courses });
}

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");
