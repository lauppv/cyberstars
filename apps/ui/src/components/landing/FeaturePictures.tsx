import { useMemo, useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check } from 'lucide-react';
import { findProject } from '@cyberstars/shared/projects';
import { localizeProject } from '@cyberstars/shared/projects-ro';
import { useCurriculum } from '../../context/CurriculumContext';
import { TutorHero } from '../tutor/TutorHero';
import { useTimesShown } from './useTimesShown';
import { curriculumCounts } from './curriculumCounts';
import { DIFF_COLORS } from '../../constants/difficulty';
import { courseMeta } from '../../constants/courses';
import type { Book } from '@cyberstars/shared/books';
import type { GitCommit, GitLabel } from '@cyberstars/shared/terminal';
import { CommitGraph } from '../terminal/git/CommitGraph';
import { BookCover } from '../../pages/books/BookCover';

// The pictures for "what's inside", one per place a visitor can go. They are
// drawn with the app's own pieces and real data, so there are no screenshots
// to go stale and no editor to load.
function Box({
  label,
  height = 'h-[220px]',
  children,
}: {
  label: string;
  height?: string;
  children: ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className={`${height} overflow-hidden p-4 text-left`}>
      {children}
    </div>
  );
}

// Every listed course with its real lesson count, in the page's language,
// longest bar for the most; a course still being built is marked Beta. The
// picture grows when a launch adds a course, rather than cutting it off
export function CoursesPicture() {
  const { t } = useTranslation();
  const { courses } = useCurriculum();
  const rows = useMemo(() => curriculumCounts(courses).perCourse, [courses]);
  const most = Math.max(1, ...rows.map((r) => r.lessons));
  return (
    <Box label={t('landing.features.courses.picture')} height="min-h-[220px]">
      <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
        {rows.map((r) => (
          <li key={r.key}>
            <div className="flex items-center justify-between gap-2 text-[13px] leading-4 mb-1.5">
              <span className="flex items-center gap-1.5 min-w-0">
                <span className="font-semibold truncate">
                  {t(`courses.names.${r.key}`, { defaultValue: r.label })}
                </span>
                {r.beta && (
                  <span
                    title={t('common.betaHint')}
                    className="px-1.5 rounded-full border border-[var(--border)] text-[10px] leading-[14px] font-semibold text-[var(--text2)]"
                  >
                    {t('common.beta')}
                  </span>
                )}
              </span>
              <span className="text-[var(--text3)] flex-shrink-0">
                {r.lessons} {t('courses.lessons', { count: r.lessons })}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--surface2)] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${(r.lessons / most) * 100}%`, background: r.color }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Box>
  );
}

// Real Python challenges as the algorithm list shows them: the number, or a
// tick once solved, the title and the difficulty in its colour
const DIFFICULTY = DIFF_COLORS;

// slug, English title (until the curriculum is in), difficulty, solved
const CHALLENGES: [string, string, keyof typeof DIFFICULTY, boolean][] = [
  ['reverse-string', 'Reverse a String', 'easy', true],
  ['palindrome', 'Palindrome Check', 'easy', true],
  ['caesar-cipher', 'Caesar Cipher', 'medium', true],
  ['two-sum', 'Two Sum', 'medium', false],
  ['group-anagrams', 'Group Anagrams', 'hard', false],
];

export function AlgorithmsPicture() {
  const { t } = useTranslation();
  const { courses } = useCurriculum();
  const lessons = courses.find((c) => c.key === 'algo-python')?.lessons ?? [];
  // the title in the page's language, without the difficulty the pill shows
  const titleOf = (slug: string, english: string) =>
    lessons.find((l) => l.slug === slug)?.title.replace(/^(Easy|Medium|Hard) · /, '') ?? english;
  return (
    <Box label={t('landing.features.algorithms.picture')}>
      <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
        {CHALLENGES.map(([slug, english, diff, solved], i) => {
          const d = DIFFICULTY[diff];
          return (
            <li key={slug} className="flex items-center gap-3 h-[32px]">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                style={{
                  background: solved ? 'var(--success)' : d.bg,
                  color: solved ? 'var(--on-accent)' : d.text,
                }}
              >
                {solved ? '✓' : i + 1}
              </span>
              <span className="text-[13px] font-medium flex-1">{titleOf(slug, english)}</span>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: d.bg, color: d.text }}
              >
                {t(`algoList.diff.${diff}`)}
              </span>
            </li>
          );
        })}
      </ul>
    </Box>
  );
}

// A real project's steps as its page lists them, the first three ticked off
// and the bar filled as far: what a project is, a program built a step at a
// time, without any of its code, in the page's language
const LEAGUE_TABLE = findProject('python', 'league-table')!;
const PROJECT_DONE = 3;

export function ProjectsPicture() {
  const { t, i18n } = useTranslation();
  const project = localizeProject(LEAGUE_TABLE, i18n.language);
  const d = DIFFICULTY[project.difficulty];
  const total = project.steps.length;
  return (
    <Box label={t('landing.features.projects.picture')} height="min-h-[220px]">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[14px] font-bold">{project.title}</span>
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
          style={{ background: d.bg, color: d.text }}
        >
          {t(`algoList.diff.${project.difficulty}`)}
        </span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <div className="flex-1 h-1.5 rounded-full bg-[var(--surface2)] overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${(PROJECT_DONE / total) * 100}%`,
              background: courseMeta(project.language).color,
            }}
          />
        </div>
        <span className="text-[11px] text-[var(--text3)]">
          {t('projects.stepsDone', { done: PROJECT_DONE, total })}
        </span>
      </div>
      <ul className="m-0 p-0 list-none">
        {project.steps.map((step, i) => (
          <li
            key={step.id}
            className="flex items-center gap-2.5 py-[5px] border-b border-[var(--border)] last:border-b-0 text-[13px] leading-4"
          >
            <span
              className={`shrink-0 w-4 h-4 rounded-[4px] border flex items-center justify-center ${
                i < PROJECT_DONE
                  ? 'bg-[var(--success)] border-[var(--success)] text-[var(--on-accent)]'
                  : 'border-[var(--text3)]'
              }`}
            >
              {i < PROJECT_DONE && <Check size={11} strokeWidth={3} />}
            </span>
            <span className="min-w-0 truncate font-medium">
              {i + 1}. {step.title}
            </span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

// Three of the site's books as the Books page draws their covers. Their titles
// are written here, as each book.json has them, so the landing page doesn't
// load the list of every book and chapter; a test holds them to it
const BOOKS: Pick<Book, 'title' | 'authors' | 'course'>[] = [
  { title: 'Think Python', authors: ['Allen B. Downey'], course: 'python' },
  { title: 'Pro Git', authors: ['Scott Chacon', 'Ben Straub'], course: 'git' },
  { title: 'Eloquent JavaScript', authors: ['Marijn Haverbeke'], course: 'web-dev' },
];

export function BooksPicture() {
  const { t } = useTranslation();
  return (
    <Box label={t('landing.features.books.picture')} height="h-auto">
      <div className="grid grid-cols-3 gap-2.5">
        {BOOKS.map((book) => (
          <BookCover key={book.title} book={book} />
        ))}
      </div>
    </Box>
  );
}

// Commands with what they print, in the lesson terminal's prompt and colours,
// the cursor waiting after the last one; a long command wraps anywhere, as in
// a terminal
function TerminalLines({ prompt, session }: { prompt: string; session: [string, string][] }) {
  return (
    <div className="font-mono text-[11px] min-[400px]:text-[12px] leading-[1.7]">
      {session.map(([command, output]) => (
        <div key={command}>
          <div className="break-all">
            <span className="text-[#7EE787]">{prompt} </span>
            {command}
          </div>
          {output && <div className="text-[var(--text2)] whitespace-pre">{output}</div>}
        </div>
      ))}
      <div>
        <span className="text-[#7EE787]">{prompt} </span>
        <span className="inline-block w-[7px] h-[14px] align-middle bg-[var(--text2)]" />
      </div>
    </div>
  );
}

// The course's story: the intern's old account open on Halvenor's server,
// the bank's own files (the same in English and Romanian, as in the lessons)
// searched with grep, a pipe and a script. None of it is a mission's
// solution; the outputs are what the lessons' server prints.
const LINUX_SESSION: [string, string][] = [
  ['grep -c HX- data/ledger/transfers.log', '36'],
  ["grep HX- data/ledger/transfers.log | cut -d ' ' -f 5 | sort -u", 'HX-2208\nHX-4471\nHX-9035'],
  ['bash ops/tools/check-disk.sh', 'done'],
];

export function LinuxPicture() {
  const { t } = useTranslation();
  return (
    <Box label={t('landing.features.linux.picture')} height="min-h-[220px]">
      <div className="min-h-[220px] -m-4 p-4 bg-[rgba(13,17,23,0.3)]">
        <TerminalLines prompt="student@sandbox:~/halvenor$" session={LINUX_SESSION} />
      </div>
    </Box>
  );
}

// The Git course's merge lesson (merge-commit) once the student merged
// Oliver's branch: the command and what git prints, then the commit graph
// as a lesson's films draw it (each subject over its branches, without the
// short ids, so nothing is cut on a phone), the ids those of the lesson's
// repository. The repository stays in English, as in the course.
const GIT_SESSION: [string, string][] = [
  [
    'git merge leaderboard-colors',
    "Merge made by the 'ort' strategy.\n style.css | 4 ++++\n 1 file changed, 4 insertions(+)",
  ],
];

const GIT_COMMITS: GitCommit[] = [
  {
    id: '96aba64',
    parents: ['86de972', 'ef465a9'],
    subject: "Merge branch 'leaderboard-colors'",
  },
  { id: '86de972', parents: ['5314f7f'], subject: 'Add the loops lesson' },
  { id: 'ef465a9', parents: ['5314f7f'], subject: 'Colour the top three' },
  { id: '5314f7f', parents: ['962bf63'], subject: 'Add a footer' },
  { id: '962bf63', parents: ['98e6287'], subject: 'Make the title bigger' },
];

const GIT_LABELS: GitLabel[] = [
  { name: 'main', kind: 'branch', commit: '96aba64' },
  { name: 'leaderboard-colors', kind: 'branch', commit: 'ef465a9' },
];

export function GitPicture() {
  const { t } = useTranslation();
  return (
    <Box label={t('landing.features.git.picture')} height="min-h-[220px]">
      <div className="-m-4 p-4 pb-3 bg-[rgba(13,17,23,0.3)] border-b border-[var(--border)]">
        <TerminalLines prompt="student@sandbox:~/cyberstars$" session={GIT_SESSION} />
      </div>
      <div className="mt-7 overflow-hidden">
        <CommitGraph
          commits={GIT_COMMITS}
          labels={GIT_LABELS}
          head={{ branch: 'main', commit: '96aba64' }}
        />
      </div>
    </Box>
  );
}

// What the tutor offers to start with on a lesson the student hasn't begun
const TUTOR_STARTERS = ['tutor.start.task', 'tutor.start.broken', 'tutor.start.nudge'];

// The tutor's chat before a conversation starts, as the panel shows it: its
// face circled by the turning arc, the greeting typed in, the line under it
// and three questions to start with, which here lead nowhere. The greeting
// types in again each time the picture comes into view, rather than once
// unseen when the page loads. Under reduced motion it all stands still.
export function TutorPicture() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const shown = useTimesShown(ref);
  return (
    <Box label={t('landing.features.tutor.picture')} height="min-h-[220px]">
      <div ref={ref} className="max-w-[360px] mx-auto pt-6">
        <div key={shown} className="flex flex-col items-center gap-2.5 text-center">
          <TutorHero title={t('tutor.emptyTitle')} mood="idle" titleAs="p" />
          <p
            className="m-0 text-[13px] text-[var(--text2)] rise-in"
            style={{ animationDelay: '0.5s' }}
          >
            {t('tutor.intro')}
          </p>
          <div className="flex flex-col gap-2 w-full">
            {TUTOR_STARTERS.map((key, i) => (
              <div key={key} className="rise-in" style={{ animationDelay: `${0.6 + i * 0.07}s` }}>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] text-left text-[13px] text-[var(--text2)]">
                  <span className="flex-1 min-w-0">{t(key)}</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="flex-shrink-0 text-[var(--text3)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Box>
  );
}

// A web lesson's code coloured as the editor's oneDark colours it: keywords
// purple, strings and template literals green, the rest plain
const JS_TOKEN = /(`[^`]*`|"[^"]*")|\b(const|let|for|of|if|else|function|return)\b|(\s+|.)/g;

function JsLine({ text }: { text: string }) {
  return (
    <>
      {[...text.matchAll(JS_TOKEN)].map((m, i) =>
        m[1] ? (
          <span key={i} className="text-[#98c379]">
            {m[0]}
          </span>
        ) : m[2] ? (
          <span key={i} className="text-[#c678dd]">
            {m[0]}
          </span>
        ) : (
          m[0]
        ),
      )}
    </>
  );
}

// The lesson texts' own example of a click (selecting-elements, first-click),
// no mission's solution, on the station's home page as the course builds it
const SITE_SCRIPT = `const bayStatus = document.querySelector("#bay-status");
bayStatus.textContent = "Doors closed";

const openDoors = document.querySelector("#open-doors");

openDoors.addEventListener("click", () => {
  console.log("Doors opening");
  bayStatus.textContent = "Doors open";
});`;

// The course's own picture of the station (web-dev/assets/img/station.svg)
function StationImage() {
  return (
    <svg
      viewBox="0 0 320 200"
      className="block w-full max-w-[170px] mx-auto rounded-[10px]"
      aria-hidden="true"
    >
      <rect width="320" height="200" rx="16" fill="#101a33" />
      <g fill="#ffffff">
        <circle cx="24" cy="30" r="1.5" />
        <circle cx="70" cy="170" r="1.2" />
        <circle cx="290" cy="40" r="1.6" />
        <circle cx="250" cy="176" r="1.2" />
        <circle cx="150" cy="22" r="1" />
        <circle cx="300" cy="120" r="1" />
      </g>
      <ellipse cx="160" cy="100" rx="70" ry="22" fill="none" stroke="#7aa7d9" strokeWidth="6" />
      <g fill="#3d6fb6" stroke="#9cc3ee" strokeWidth="2">
        <rect x="30" y="80" width="56" height="40" rx="3" />
        <rect x="234" y="80" width="56" height="40" rx="3" />
      </g>
      <g stroke="#9cc3ee" strokeWidth="1.5">
        <line x1="58" y1="80" x2="58" y2="120" />
        <line x1="30" y1="100" x2="86" y2="100" />
        <line x1="262" y1="80" x2="262" y2="120" />
        <line x1="234" y1="100" x2="290" y2="100" />
      </g>
      <rect x="86" y="96" width="148" height="8" fill="#9cc3ee" />
      <circle cx="160" cy="100" r="26" fill="#ffd166" stroke="#fff3cc" strokeWidth="3" />
      <circle cx="160" cy="100" r="9" fill="#101a33" />
    </svg>
  );
}

const panel =
  'min-w-0 flex flex-col rounded-[var(--radius-sm)] border border-[var(--border)] overflow-hidden';
const panelHead =
  'flex-shrink-0 flex items-center h-7 border-b border-[var(--border)] font-mono text-[11px] text-[var(--text3)]';

// A web lesson as the student has it: the code on the left, script.js open
// among the site's files, and on the right the page it runs on, the
// station's home page in the course's colours, after the click. Side by side
// where the picture has room (the pinned story lends it the empty column
// beside it), one under the other on a phone. The site stays in English,
// like the course.
export function WebPicture() {
  const { t } = useTranslation();
  return (
    <Box label={t('landing.features.web.picture')} height="min-h-[220px]">
      <div className="@container">
        <div className="flex flex-col @2xl:flex-row gap-3 @2xl:h-[300px]">
          <div className={`${panel} @2xl:flex-[1.4]`}>
            <div className={panelHead}>
              <span className="px-2.5">index.html</span>
              <span className="px-2.5">style.css</span>
              <span className="px-2.5 h-full flex items-center border-x border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
                script.js
              </span>
            </div>
            <pre className="m-0 py-2.5 flex-1 overflow-hidden font-mono text-[10.5px] min-[400px]:text-[11px] leading-[1.7] text-[#abb2bf] bg-[rgba(13,17,23,0.3)]">
              {SITE_SCRIPT.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-7 pr-2 text-right text-[var(--text3)] select-none flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    <JsLine text={line} />
                  </span>
                </div>
              ))}
            </pre>
          </div>
          <div className={`${panel} @2xl:flex-1`}>
            <div className={`${panelHead} px-2.5`}>index.html</div>
            <div
              className="flex-1 overflow-hidden px-3 pt-2 pb-3 bg-[#0b1d3a] text-[#f0f4ff] text-[10.5px] leading-[1.5]"
              style={{ fontFamily: 'Verdana, Geneva, sans-serif' }}
            >
              <div className="flex justify-center gap-1 rounded-[7px] bg-[#13294f] text-[#8ecbff]">
                {['Home', 'Crew', 'Duty', 'Schedule'].map((link) => (
                  <span key={link} className="px-1.5 py-1 underline border-b-2 border-[#ffd166]">
                    {link}
                  </span>
                ))}
              </div>
              <div className="my-2 text-center text-[20px] font-bold text-[#ffd166]">
                Welcome aboard
              </div>
              <StationImage />
              <p className="mt-2 mb-1.5">The station orbits the Earth every 92 minutes.</p>
              <p className="m-0 mb-1.5">Doors open</p>
              <span className="inline-block px-1.5 py-px rounded-[3px] border border-[#767676] bg-[#efefef] text-black text-[10px]">
                Open the doors
              </span>
            </div>
          </div>
        </div>
      </div>
    </Box>
  );
}

// An embedded lesson's C coloured as the editor's oneDark colours it:
// keywords purple, numbers orange, a function's name blue, the rest plain
const C_TOKEN = /\b(long|void|int|if|else|return)\b|\b(\d+)\b|([A-Za-z_]\w*)(?=\()|(\s+|.)/g;

function CLine({ text }: { text: string }) {
  return (
    <>
      {[...text.matchAll(C_TOKEN)].map((m, i) => {
        const tone = m[1] ? '#c678dd' : m[2] ? '#d19a66' : m[3] ? '#61afef' : null;
        return tone ? (
          <span key={i} style={{ color: tone }}>
            {m[0]}
          </span>
        ) : (
          m[0]
        );
      })}
    </>
  );
}

// The lesson text's own example (embedded/stop-before-the-rock), no mission's
// solution: the distance sensor asked in every round of the loop
const SKETCH = `long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void loop() {
  if (distance() < 100) {
    digitalWrite(LED, HIGH);
  } else {
    digitalWrite(LED, LOW);
  }
  delay(50);
}`;

// An embedded lesson as the student has it: the sketch on the left and on the
// right the rover on Mars, its distance sensor pinging the rock ahead. The
// rover is a still of the course's own 3D scene (#754), taken from a run of
// that lesson, so the landing page loads no three.js; its width and height
// are written, so the page doesn't move while it loads. Side by side where
// the picture has room, one under the other on a phone, like Web Development's.
export function EmbeddedPicture() {
  const { t } = useTranslation();
  return (
    <Box label={t('landing.features.embedded.picture')} height="min-h-[220px]">
      <div className="@container">
        <div className="flex flex-col @2xl:flex-row gap-3">
          <div className={`${panel} @2xl:flex-1`}>
            <div className={`${panelHead} px-2.5`}>sketch.ino</div>
            <pre className="m-0 py-2.5 flex-1 overflow-hidden font-mono text-[10.5px] min-[400px]:text-[11px] leading-[1.7] text-[#abb2bf] bg-[rgba(13,17,23,0.3)]">
              {SKETCH.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-7 pr-2 text-right text-[var(--text3)] select-none flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    <CLine text={line} />
                  </span>
                </div>
              ))}
            </pre>
          </div>
          <div className={`${panel} @2xl:flex-[1.4] @2xl:self-center`}>
            <div className={`${panelHead} px-2.5`}>{t('embeddedRun.tabRover')}</div>
            <img
              src="/landing/embedded-rover.webp"
              alt=""
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto"
            />
          </div>
        </div>
      </div>
    </Box>
  );
}

// A still of the game's own scene, a planet ahead of the ship, so the landing
// page loads no three.js; its width and height are written, so the page
// doesn't move while it loads
export function LaniakeaPicture() {
  const { t } = useTranslation();
  return (
    <div role="img" aria-label={t('landing.features.laniakea.picture')}>
      <img
        src="/landing/laniakea-planet.webp"
        alt=""
        width={960}
        height={600}
        loading="lazy"
        decoding="async"
        className="block w-full h-auto"
      />
    </div>
  );
}
