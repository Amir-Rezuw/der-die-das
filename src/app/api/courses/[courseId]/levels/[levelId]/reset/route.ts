import { NextResponse } from "next/server";
import { resetLevelProgress } from "@/shared/services/repository/courseData.util";
import { createServerCourseRepository } from "@/shared/services/repository/serverCourse.repository";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ courseId: string; levelId: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  const { courseId, levelId } = await context.params;
  const repository = createServerCourseRepository();
  const courses = resetLevelProgress(repository.getCourses(), courseId, levelId);
  repository.saveCourses(courses);
  return NextResponse.json({ courses });
}
