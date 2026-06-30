import type { Course } from "@/entities/course/course.types";
import type { CreateCourseInput, UpdateCourseInput } from "@/entities/course/course.factory";
import { httpClient } from "./httpClient";

type CoursesResponse = { courses: Course[] };
type CourseResponse = { course: Course };

export const courseApi = {
  async getCourses(): Promise<Course[]> {
    const { data } = await httpClient.get<CoursesResponse>("/courses");
    return data.courses;
  },

  async saveCourses(courses: Course[]): Promise<Course[]> {
    const { data } = await httpClient.put<CoursesResponse>("/courses", { courses });
    return data.courses;
  },

  async createCourse(input: CreateCourseInput): Promise<Course> {
    const { data } = await httpClient.post<CourseResponse>("/courses", input);
    return data.course;
  },

  async updateCourse(courseId: string, input: UpdateCourseInput): Promise<Course> {
    const { data } = await httpClient.patch<CourseResponse>(`/courses/${courseId}`, input);
    return data.course;
  },

  async deleteCourse(courseId: string): Promise<void> {
    await httpClient.delete(`/courses/${courseId}`);
  },

  async clearCourses(): Promise<Course[]> {
    const { data } = await httpClient.delete<CoursesResponse>("/courses");
    return data.courses;
  },
};
