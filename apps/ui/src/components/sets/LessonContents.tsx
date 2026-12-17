import { useTranslation } from 'react-i18next';
import { ALGO_COURSE_KEYS } from '@cyberstars/shared/constants';
import type { Course } from '@cyberstars/shared/lesson';
import type { CourseProgress } from '@cyberstars/shared/progress';
import { ChallengeDrawer } from './ChallengeDrawer';
import { CourseDrawer } from './CourseDrawer';
import { buildCourseData } from './courseData';

// The drawer a lesson's contents button opens: the one its set's own page
// opens, a challenge set's on a challenge, a course's on any other lesson,
// with the lesson it was opened on shaded
export function LessonContents({
  course,
  progress,
  current,
  onClose,
}: {
  course: Course;
  progress: CourseProgress | undefined;
  current: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  if ((ALGO_COURSE_KEYS as readonly string[]).includes(course.key)) {
    return (
      <ChallengeDrawer course={course} progress={progress} current={current} onClose={onClose} />
    );
  }
  return (
    <CourseDrawer
      course={buildCourseData(course, progress, t)}
      current={current}
      onClose={onClose}
    />
  );
}
