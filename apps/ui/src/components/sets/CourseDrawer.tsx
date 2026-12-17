import { useTranslation } from 'react-i18next';
import type { Chapter, CourseData } from './courseData';
import { SetDrawer } from './SetDrawer';
import { SetRow } from './SetRow';

// A course's chapters in the drawer, on Courses and over a lesson (current:
// the one it was opened from)
export function CourseDrawer({
  course,
  current,
  onClose,
}: {
  course: CourseData;
  current?: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  return (
    <SetDrawer
      setKey={course.key}
      title={course.name}
      beta={course.beta}
      meta={[
        {
          text: `${course.lessonCount} ${t('courses.lessons', { count: course.lessonCount })}`,
        },
        { text: t('common.xpTotal', { xp: course.totalXp }), accent: true },
      ]}
      description={course.desc}
      progress={
        course.progress > 0
          ? {
              pct: course.progress,
              label: t('courses.percentComplete', { pct: course.progress }),
            }
          : undefined
      }
      label={t('courses.chapters')}
      onClose={onClose}
    >
      <CourseChapters course={course} current={current} />
    </SetDrawer>
  );
}

// A course's chapters in order on a track that fills as they are done, the
// next one to do ringed in the accent; a course with parts shows each part's
// name and how many of its chapters are done over a track of its own
function CourseChapters({ course, current }: { course: CourseData; current?: string }) {
  const { t } = useTranslation();
  const next = course.chapters.find((ch) => !ch.done)?.slug;
  if (!course.parts)
    return (
      <ChapterTrack
        courseKey={course.key}
        chapters={course.chapters}
        next={next}
        current={current}
      />
    );
  return (
    <div className="flex flex-col gap-5">
      {course.parts.map((part) => (
        <section key={part.key}>
          <div className="flex items-baseline justify-between gap-3 px-1 mb-1.5">
            <h4 className="m-0 text-[13px] font-semibold text-[var(--text)]">{part.name}</h4>
            <span className="text-xs text-[var(--text3)] flex-shrink-0">
              {t('courses.partDone', {
                done: part.chapters.filter((ch) => ch.done).length,
                total: part.chapters.length,
              })}
            </span>
          </div>
          <ChapterTrack
            courseKey={course.key}
            chapters={part.chapters}
            next={next}
            current={current}
          />
        </section>
      ))}
    </div>
  );
}

function ChapterTrack({
  courseKey,
  chapters,
  next,
  current,
}: {
  courseKey: string;
  chapters: Chapter[];
  next?: string;
  current?: string;
}) {
  const { t } = useTranslation();
  const total = chapters.length;
  const segs: { cls: string; top: number; height: number; delay: number }[] = [];
  for (let i = 0; i < total - 1; i++) {
    const a = chapters[i].done;
    const b = chapters[i + 1].done;
    segs.push({
      cls: a && b ? 'seg-filled' : a ? 'seg-half' : '',
      top: (i / (total - 1)) * 100,
      height: (1 / (total - 1)) * 100,
      delay: i,
    });
  }
  return (
    <div className="relative flex flex-col gap-0.5 pl-1">
      <div className="absolute left-[21px] top-6 bottom-6 w-0.5 bg-[var(--bg3)] rounded-full pointer-events-none">
        {segs
          .filter((s) => s.cls)
          .map((s, k) => (
            <div
              key={k}
              className={`seg absolute left-0 right-0 rounded-full ${s.cls}`}
              style={{
                top: `${s.top}%`,
                height: `${s.height}%`,
                animationDelay: `${0.25 + s.delay * 0.08}s`,
              }}
            />
          ))}
      </div>
      {chapters.map((ch) => (
        <SetRow
          key={ch.slug}
          to={`/lesson/${courseKey}/${ch.slug}`}
          number={ch.number}
          title={ch.name}
          done={ch.done}
          next={ch.slug === next}
          current={ch.slug === current}
          trailing={t('common.xpReward', { xp: ch.xp })}
          order={ch.number - 1}
        />
      ))}
    </div>
  );
}
