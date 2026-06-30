import { LocalCourseRepository } from "./localCourse.repository";
import { FileStorageService } from "../storage/fileStorage";

export const createServerCourseRepository = () =>
  new LocalCourseRepository(new FileStorageService());
