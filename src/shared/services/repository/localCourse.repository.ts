import { createCourseEntity } from "@/entities/course/course.factory";
import type { Course } from "@/entities/course/course.types";
import { nowIso } from "@/shared/utils/date.util";
import type { StorageService } from "../storage/storage.types";
import type { CourseRepository } from "./courseRepository.types";
import { DATA_VERSION, normalizeAppData, type AppData } from "./dataValidation.util";

const STORAGE_KEY = "der-die-das:data";

export class LocalCourseRepository implements CourseRepository {
  constructor(private readonly storage: StorageService) {}

  getCourses(): Course[] {
    const data = normalizeAppData(this.storage.getItem<AppData>(STORAGE_KEY));
    return data?.courses ?? [];
  }

  saveCourses(courses: Course[]): void {
    this.storage.setItem<AppData>(STORAGE_KEY, { version: DATA_VERSION, courses });
  }

  createCourse(input: { title: string; description?: string }): Course {
    const course = createCourseEntity(input);
    this.saveCourses([course, ...this.getCourses()]);
    return course;
  }

  updateCourse(courseId: string, input: { title?: string; description?: string }): Course {
    const courses = this.getCourses();
    const course = courses.find((item) => item.id === courseId);
    if (!course) throw new Error("Course not found");
    course.title = input.title?.trim() || course.title;
    course.description = input.description?.trim() || undefined;
    course.updatedAt = nowIso();
    this.saveCourses(courses);
    return course;
  }

  deleteCourse(courseId: string): void {
    this.saveCourses(this.getCourses().filter((course) => course.id !== courseId));
  }

  clear(): void {
    this.storage.removeItem(STORAGE_KEY);
  }
}
