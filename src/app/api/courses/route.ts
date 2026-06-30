import { NextResponse } from "next/server";
import { isCourseArray } from "@/shared/services/repository/dataValidation.util";
import { createServerCourseRepository } from "@/shared/services/repository/serverCourse.repository";

export const runtime = "nodejs";

export function GET() {
  return NextResponse.json({ courses: createServerCourseRepository().getCourses() });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.title?.trim()) {
    return NextResponse.json({ error: "Course title is required." }, { status: 400 });
  }

  const course = createServerCourseRepository().createCourse({
    title: body.title,
    description: body.description,
  });
  return NextResponse.json({ course }, { status: 201 });
}

export async function PUT(request: Request) {
  const body = await request.json().catch(() => null);
  if (!isCourseArray(body?.courses)) {
    return NextResponse.json({ error: "Invalid course data." }, { status: 400 });
  }

  createServerCourseRepository().saveCourses(body.courses);
  return NextResponse.json({ courses: body.courses });
}

export function DELETE() {
  createServerCourseRepository().clear();
  return NextResponse.json({ courses: [] });
}
