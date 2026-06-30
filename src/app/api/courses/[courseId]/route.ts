import { NextResponse } from "next/server";
import { createServerCourseRepository } from "@/shared/services/repository/serverCourse.repository";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ courseId: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const { courseId } = await context.params;
  const body = await request.json().catch(() => null);
  try {
    const course = createServerCourseRepository().updateCourse(courseId, {
      title: body?.title,
      description: body?.description,
    });
    return NextResponse.json({ course });
  } catch {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { courseId } = await context.params;
  createServerCourseRepository().deleteCourse(courseId);
  return NextResponse.json({ ok: true });
}
