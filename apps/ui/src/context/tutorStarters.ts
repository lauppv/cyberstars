import { INTEREST_COURSES, isOpenInterest, type Interest } from '@cyberstars/shared/interests';
import type { PlacementLevel } from '@cyberstars/shared/placement';
import type { CourseProgress } from '@cyberstars/shared/progress';

// A question the student can ask with one click on an empty conversation: its
// i18n key and what fills it in.
export interface TutorStarter {
  key: string;
  values?: Record<string, string | number>;
}

// What a general conversation can start with when nothing is known about the
// student: three of them at random, one that fits the page first.
const GENERAL_STARTERS = [
  'course',
  'idea',
  'help',
  'loop',
  'function',
  'error',
  'languages',
  'challenge',
  'recursion',
  'list',
  'linux',
  'git',
  'motor',
  'stuck',
  'debug',
  'better',
];
// From the placement test: the same kind of questions, fitted to how far the
// student is, so an advanced one is never offered what a variable is.
const LEVEL_STARTERS: Record<PlacementLevel, string[]> = {
  beginner: [
    'course',
    'idea',
    'help',
    'loop',
    'function',
    'error',
    'languages',
    'list',
    'linux',
    'git',
    'motor',
    'stuck',
  ],
  intermediate: [
    'function',
    'error',
    'languages',
    'challenge',
    'recursion',
    'list',
    'linux',
    'git',
    'motor',
    'stuck',
    'debug',
    'better',
  ],
  advanced: [
    'challenge',
    'recursion',
    'debug',
    'better',
    'pointers',
    'complexity',
    'threads',
    'git',
    'motor',
  ],
};
// The questions that belong to one thing to learn: offered first to a student
// who picked it, never to one who picked other things, and to no one while
// its course is closed.
const STARTER_INTEREST: Record<string, Interest> = {
  list: 'python',
  pointers: 'c',
  threads: 'c',
  linux: 'linux',
  git: 'git',
  motor: 'embedded',
  challenge: 'algorithms',
};
const PAGE_STARTERS: [path: string, starter: string][] = [
  ['/algorithms', 'challenge'],
  ['/courses', 'course'],
];

// A lesson opened this long ago or less is what the student is learning now.
const RECENT_MS = 7 * 24 * 60 * 60 * 1000;

export interface StudentState {
  level: PlacementLevel | null;
  // null until asked, or for an account from before the question
  interests: Interest[] | null;
  progress: Record<string, CourseProgress>;
  now: number;
}

// What the student is learning now (CYB-69), from the lessons opened in the
// last week: the one left unfinished, then a quiz on the one finished last
// and what its idea is used for. One away for longer is offered where they
// left off, and one who never opened a lesson nothing.
function fromProgress({ progress, now }: StudentState): TutorStarter[] {
  const opened = Object.values(progress)
    .flatMap((course) => course.lessons)
    .filter((l) => l.lastAccessedAt)
    .sort((a, b) => b.lastAccessedAt!.localeCompare(a.lastAccessedAt!));
  if (!opened.length) return [];
  const recent = opened.filter((l) => now - Date.parse(l.lastAccessedAt!) <= RECENT_MS);
  if (!recent.length) return [{ key: 'tutor.start.resume' }];
  const unfinished = recent.find((l) => !l.completed);
  const done = recent.find((l) => l.completed);

  return [
    ...(unfinished ? [{ key: 'tutor.start.finish', values: { lesson: unfinished.title } }] : []),
    ...(done
      ? [
          { key: 'tutor.start.quiz', values: { lesson: done.title } },
          { key: 'tutor.start.use', values: { lesson: done.title } },
        ]
      : []),
  ];
}

// The three questions a new general conversation offers. A student who has
// opened a lesson gets them from that, then the one fitting the page. A new
// account gets the page's first, then the first lesson of what it picked and
// questions for its level and picks, the same ones for the same state; one
// the app knows nothing about gets them at random.
export function pickStarters(pathname: string, student: StudentState): TutorStarter[] {
  const fits = PAGE_STARTERS.find(([path]) => pathname.startsWith(path))?.[1];
  const picked = fits ? [fits] : [];
  const personal = fromProgress(student);
  if (personal.length) {
    return [...personal, ...picked.map((starter) => ({ key: `tutor.start.${starter}` }))].slice(
      0,
      3,
    );
  }

  const tied = (starter: string) => STARTER_INTEREST[starter];
  const pool = (student.level ? LEVEL_STARTERS[student.level] : GENERAL_STARTERS).filter(
    (starter) => starter !== fits && (!tied(starter) || isOpenInterest(tied(starter))),
  );
  const interests = student.interests ?? [];
  if (!interests.length) {
    while (picked.length < 3) {
      picked.push(...pool.splice(Math.floor(Math.random() * pool.length), 1));
    }
    return picked.map((starter) => ({ key: `tutor.start.${starter}` }));
  }

  const first = interests
    .flatMap((i) => INTEREST_COURSES[i])
    .map((key) => student.progress[key]?.lessons[0])
    .find(Boolean);
  const fill = [
    ...pool.filter((s) => tied(s) && interests.includes(tied(s))),
    ...pool.filter((s) => !tied(s)),
  ];
  return [
    ...picked.map((starter) => ({ key: `tutor.start.${starter}` })),
    ...(first ? [{ key: 'tutor.start.next', values: { lesson: first.title } }] : []),
    ...fill.map((starter) => ({ key: `tutor.start.${starter}` })),
  ].slice(0, 3);
}
