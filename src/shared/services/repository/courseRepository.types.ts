import type { Course } from "@/entities/course/course.types";
import type {
  CreateCourseInput,
  UpdateCourseInput,
} from "@/entities/course/course.factory";

export interface CourseRepository {
  getCourses(): Course[];
  saveCourses(courses: Course[]): void;
  createCourse(input: CreateCourseInput): Course;
  updateCourse(courseId: string, input: UpdateCourseInput): Course;
  deleteCourse(courseId: string): void;
}
