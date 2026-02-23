import { getEnrolledCourseIds, getProgress } from '../store/localStorage';
import type { Course } from './courses';

export function getCourseWithStorage(course: Course): Course {
  const enrolled = getEnrolledCourseIds().includes(course.id);
  const progressData = getProgress()[course.id];
  return { ...course, enrolled, progress: progressData?.progress };
}

export function getCoursesWithStorage(courses: Course[]): Course[] {
  const enrolledIds = getEnrolledCourseIds();
  const progress = getProgress();
  return courses.map((c) => ({
    ...c,
    enrolled: enrolledIds.includes(c.id),
    progress: progress[c.id]?.progress,
  }));
}
