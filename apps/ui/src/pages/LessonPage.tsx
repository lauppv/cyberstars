import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
  useMemo,
  useId,
  type CSSProperties,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, LayoutPanelLeft, RotateCcw, Save, Share2 } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router';
import { useLesson } from '../hooks/useLesson';
import { useCodeSave } from '../hooks/useCodeSave';
import { useCodeLanguage } from '../hooks/useCodeLanguage';
import { useCodeExecution } from '../hooks/useCodeExecution';
import { useTerminalSession } from '../hooks/useTerminalSession';
import { useProgress } from '../hooks/useProgress';
import { useGamification } from '../hooks/useGamification';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';
import { useGuestSignupPrompt } from '../context/GuestSignupPromptContext';
import { useTutor, type TutorLessonStage } from '../context/TutorContext';
import { xpForLesson } from '@cyberstars/shared/constants';
import { Topbar } from '../components/layout/Topbar';
import { DevModeBell, DevModeNav } from '../components/layout/DevModeNav';
import { ContentsButton } from '../components/sets/ContentsButton';
import { LessonContents } from '../components/sets/LessonContents';
import { useFloatingSidebar, useSidebar } from '../components/layout/AppShell';
import { LessonHeading } from '../components/ui/LessonHeading';
import type { Difficulty } from '../constants/difficulty';
import { TutorFace } from '../components/tutor/TutorFace';
import { AchievementToast } from '../components/gamification/AchievementToast';
import { TutorToast } from '../components/tutor/TutorToast';
import { CodeEditor } from '../components/code/CodeEditor';
import { CodeOutput } from '../components/code/CodeOutput';
import { RunButton } from '../components/code/RunButton';
import { CodeDrafts } from '../components/code/codeDrafts';
import { PanelTabs, type PanelTab } from '../components/judge/PanelTabs';
import { ResultPanel } from '../components/judge/ResultPanel';
import { SubmissionsPanel } from '../components/judge/SubmissionsPanel';
import { SolutionModal } from '../components/code/SolutionModal';
import { RunTestsButton } from '../components/judge/RunTestsButton';
import { SolutionConfirmModal } from '../components/code/SolutionConfirmModal';
import { ShareToForumModal } from '../components/forum/ShareToForumModal';
import { isFeatureOff } from '@cyberstars/shared/features';
import { SendFeedback } from '../components/support/SendFeedback';
import { LessonTour } from '../components/tour/LessonTour';
import { SkipTourButton } from '../components/tour/SkipTourButton';
import { TourNotice } from '../components/tour/TourNotice';
import { TerminalPanel } from '../components/terminal/TerminalPanel';
import { PlaygroundLesson } from '../components/terminal/playground/PlaygroundLesson';
import { confirmLeave } from '../components/terminal/files/leaveGuard';
import type { OpenFileState } from '../components/terminal/files/FilePanel';
import { MarkdownRenderer } from '../components/markdown/MarkdownRenderer';
import { TerminalRuns } from '../components/terminal/git/TerminalRuns';
import { PreviewCourseContext } from '../components/web/previewCell';
import { EmbeddedOutput } from '../components/embedded/EmbeddedOutput';
import { RoverPanel } from '../components/embedded/RoverPanel';
import { roverRunOf, runOutputOf } from '../components/embedded/liveRun';
import { useLessonWorld } from '../components/embedded/useLessonWorld';
import { useLive, useLiveRunner } from '../components/embedded/useLiveRun';
import { VisualSteps } from '../components/visual/VisualSteps';
import { Segmented } from '../components/ui/Segmented';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ResizeHandle } from '../components/ui/ResizeHandle';
import { useResizeSplit } from '../hooks/useResizeSplit';
import { devTutorRoom, useDevMode } from '../hooks/useDevMode';
import { useSubmissions } from '../hooks/useSubmissions';
import { setRunWait, withRunWait } from '../hooks/useRunWait';
import type { LessonMeta, RunLesson } from '@cyberstars/shared/lesson';
import type { RunTestsResponse } from '@cyberstars/shared/tests';
import type { TerminalTestResult } from '@cyberstars/shared/terminal';
import { TUTOR_RUN_OUTPUT_MAX_LENGTH, type TutorLessonWork } from '@cyberstars/shared/tutor';
import * as progressService from '../services/progressService';
import { skipTour } from '../services/profileService';
import * as testsService from '../services/testsService';
import * as terminalService from '../services/terminalService';
import { courseMeta } from '../constants/courses';
import {
  TERMINAL_COURSE_KEYS,
  ALGO_COURSE_KEYS,
  EMBEDDED_COURSE_KEYS,
  MAIN_COURSE_KEYS,
  WEB_COURSE_KEYS,
  TOUR_LESSON,
  CODE_LANGUAGES,
  isBeta,
  isMultiLanguage,
  type CodeLanguage,
} from '@cyberstars/shared/constants';
import { BetaBadge } from '../components/ui/BetaBadge';

// A web lesson's IDE, with its editors for HTML, CSS and JavaScript and the
// parser behind the preview, loads only on a web lesson
const WebWorkspace = lazy(() => import('../components/web/WebWorkspace'));

function parseDifficulty(title: string): {
  difficulty: 'Easy' | 'Medium' | 'Hard' | null;
  rest: string;
} {
  const m = title.match(/^(Easy|Medium|Hard)\s*[·-]\s*(.+)$/i);
  if (!m) return { difficulty: null, rest: title };
  const d = m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase();
  return { difficulty: d as 'Easy' | 'Medium' | 'Hard', rest: m[2] };
}

// What the lesson panel (the left side) shows.
type LeftView = 'lesson' | 'result' | 'submissions';

export function LessonPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { category = '', lesson = '' } = useParams<{ category: string; lesson: string }>();
  // Where each visual of this lesson is, kept across a switch of programming language
  // eslint-disable-next-line react-hooks/exhaustive-deps -- a new lesson starts every visual over
  const visualSteps = useMemo(() => new Map<string, number>(), [category, lesson]);
  const { isLoggedIn, user, refreshUser } = useAuth();
  const tutor = useTutor();

  const isTerminal = (TERMINAL_COURSE_KEYS as readonly string[]).includes(category);
  // A web lesson's code is a site of several files (packages/shared/webFiles.ts),
  // kept as one text like any lesson's code and edited in its own IDE
  const isWeb = WEB_COURSE_KEYS.includes(category);
  // An Embedded Programming lesson's sketch is built on the server and played
  // on the page, on an emulated board in the lesson's world (#753)
  const isEmbedded = (EMBEDDED_COURSE_KEYS as readonly string[]).includes(category);
  const isAlgo = (ALGO_COURSE_KEYS as readonly string[]).includes(category);
  const isMainCourse = (MAIN_COURSE_KEYS as readonly string[]).includes(category);
  const inTour =
    !!user &&
    !user.onboardedAt &&
    category === TOUR_LESSON.courseKey &&
    lesson === TOUR_LESSON.slug;
  // The tour's first cards cover the page and carry the skip button themselves;
  // once they're gone the page's own bars carry it, until the lesson is done.
  const [tourCardOpen, setTourCardOpen] = useState(true);

  // A multi-language course's lessons come in each of CODE_LANGUAGES, and the
  // student switches between them here; every other course has one language.
  const multiLanguage = isMultiLanguage(category);
  const [pickedLanguage, pickLanguage] = useCodeLanguage();
  const {
    title: loadedTitle,
    content,
    starterCode,
    courseStarter,
    passedStarter,
    startFailed,
    reloadStart,
    savedCode,
    savedCodeFailed,
    reloadSavedCode,
    isLoading,
    language: shownLanguage,
  } = useLesson(category, lesson, multiLanguage ? pickedLanguage : undefined);
  // What the editor, a run and the forum go by: the course key on a course
  // with one language, the language on screen on a multi-language one.
  const editorLanguage = shownLanguage ?? category;
  const { notifyRunComplete } = useGuestSignupPrompt();
  const notifyGuestRun = useCallback(() => notifyRunComplete(0), [notifyRunComplete]);
  const {
    output,
    isRunning,
    execute,
    stop: stopRun,
    sendInput,
    clearOutput,
  } = useCodeExecution(notifyRunComplete);
  const terminal = useTerminalSession(
    isTerminal ? category : '',
    isTerminal ? lesson : '',
    notifyGuestRun,
  );
  const terminalInTurn = terminal.inTurn;
  const liveRunner = useLiveRunner();
  const liveStatus = useLive(liveRunner, (s) => s.status);
  const liveRunning =
    liveStatus === 'building' || liveStatus === 'running' || liveStatus === 'paused';
  const buildErrors = useLive(liveRunner, (s) => s.errors);
  // The lines a build failed on, marked in the editor
  const editorProblems = useMemo(
    () =>
      buildErrors.flatMap((error) =>
        error.line ? [{ line: error.line, message: error.message }] : [],
      ),
    [buildErrors],
  );
  const lessonWorld = useLessonWorld(isEmbedded ? category : '', lesson);
  // A guest's run counts once it plays, as an editor run's does when it ends
  useEffect(() => {
    if (liveStatus === 'running') notifyGuestRun();
  }, [liveStatus, notifyGuestRun]);
  // The lesson a ```playground in its text asks its sandbox for
  const playgroundLesson = useMemo(
    () => (isTerminal ? { courseKey: category, lessonSlug: lesson } : null),
    [isTerminal, category, lesson],
  );
  const { saveCode, progress, loadProgress } = useProgress(category);
  const saveShownCode = useCallback(
    (code: string) => saveCode(lesson, code, shownLanguage),
    [saveCode, lesson, shownLanguage],
  );
  const codeSave = useCodeSave(
    saveShownCode,
    savedCodeFailed,
    `${category}/${lesson}/${shownLanguage ?? ''}`,
  );
  const { autoSave, savedCodeUnknown } = codeSave;
  const [retryingSavedCode, setRetryingSavedCode] = useState(false);
  const [retryingStart, setRetryingStart] = useState(false);
  const submissions = useSubmissions(category, lesson);
  const { add: addSubmission } = submissions;
  const gamification = useGamification();
  const { refresh: refreshGamification } = gamification;
  const { courses } = useCurriculum();

  const [userCode, setUserCode] = useState('');
  // What a web lesson's console holds, for the tutor
  const [webConsole, setWebConsole] = useState('');
  // On a phone: the lesson side, the code, or an embedded lesson's rover
  const [activeTab, setActiveTab] = useState<'lesson' | 'workspace' | 'rover'>('lesson');
  const [leftView, setLeftView] = useState<LeftView>('lesson');
  const [showToast, setShowToast] = useState(false);
  // `tutor` when the lesson finished the whole course: the tutor cheers it.
  const [toastData, setToastData] = useState({ title: '', tutor: false });
  const [solution, setSolution] = useState<string | null>(null);
  const [confirmSolution, setConfirmSolution] = useState(false);
  // Counts the verdicts come back, so a web lesson's workspace shows its lesson side
  const [verdictShown, setVerdictShown] = useState(0);
  const [showShareModal, setShowShareModal] = useState(false);
  const [optimisticCompleted, setOptimisticCompleted] = useState<boolean | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // The set's drawer over the lesson, open for the lesson it was opened on, so
  // a row that goes to another lesson leaves it closed there, and forgotten
  // once the lesson changes, so coming back doesn't open it again
  const [contentsFor, setContentsFor] = useState<string | null>(null);
  const contentsOpen = contentsFor === `${category}/${lesson}`;
  if (contentsFor !== null && !contentsOpen) setContentsFor(null);
  const [testResults, setTestResults] = useState<RunTestsResponse | null>(null);
  // Failed Run Tests in a row on this lesson; at three the tutor offers help,
  // until the student closes it or the lesson changes.
  const [failedRuns, setFailedRuns] = useState(0);
  const [stuckClosed, setStuckClosed] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  // Run Tests' entry in the notice about a run waiting for a sandbox, and the
  // run its Try again starts
  const testsRunner = useId();
  const runTestsRef = useRef<() => Promise<void>>(async () => {});
  const [testsError, setTestsError] = useState<string | null>(null);
  const [terminalTestResult, setTerminalTestResult] = useState<TerminalTestResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  // Bumped on every blocked attempt to leave the tour, so the notice replays.
  const [tourNotice, setTourNotice] = useState(0);
  const hideTourNotice = useCallback(() => setTourNotice(0), []);
  const showTourNotice = useCallback(() => setTourNotice((n) => n + 1), []);
  const [terminalTestsError, setTerminalTestsError] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const justMarkedRef = useRef(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const lessonScrollRef = useRef(0);
  const bandRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);
  // An embedded lesson's code and rover, side by side
  const embeddedBandRef = useRef<HTMLDivElement>(null);

  const hSplit = useResizeSplit({
    axis: 'x',
    initial: 50,
    min: 28,
    max: 68,
    containerRef: bandRef,
  });
  const vSplit = useResizeSplit({
    axis: 'y',
    initial: 60,
    min: 25,
    max: 80,
    containerRef: workspaceRef,
  });
  // Dev mode, the layout of every wide window, has splits of its own, kept on
  // the device: the statement narrow on the left, the output low under the
  // code (a Linux lesson's terminal takes the whole right side)
  const devMode = useDevMode();
  // Dev mode's window holds the whole screen, so its sidebar floats over the
  // lesson: opened to go somewhere else, not to keep beside the code
  const sidebar = useSidebar();
  useFloatingSidebar(devMode);
  const devHSplit = useResizeSplit({
    axis: 'x',
    initial: 25,
    min: 15,
    max: 50,
    containerRef: bandRef,
    storageKey: 'cyberstars.devMode.lesson',
  });
  const devVSplit = useResizeSplit({
    axis: 'y',
    initial: 85,
    min: 40,
    max: 92,
    containerRef: workspaceRef,
    storageKey: 'cyberstars.devMode.code',
  });
  // The code's share of an embedded lesson's code and rover
  const codeSplit = useResizeSplit({
    axis: 'x',
    initial: 55,
    min: 30,
    max: 75,
    containerRef: embeddedBandRef,
  });
  const devCodeSplit = useResizeSplit({
    axis: 'x',
    initial: 55,
    min: 30,
    max: 75,
    containerRef: embeddedBandRef,
    storageKey: 'cyberstars.devMode.embeddedCode',
  });
  const codeSplitShown = devMode ? devCodeSplit : codeSplit;
  const hSplitShown = devMode ? devHSplit : hSplit;
  const vSplitShown = devMode ? devVSplit : vSplit;
  const loadedLessonRef = useRef('');
  const loadedStarterRef = useRef('');
  // On a multi-language lesson, the code each language had when the student
  // switched away from it, so switching back finds it as it was.
  const draftsRef = useRef(new CodeDrafts());

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const course = courses.find((c) => c.key === category) ?? null;
  // The lesson's title from the curriculum, in the page's language and without
  // a challenge's difficulty; what the lesson loaded with until it is in
  const title = parseDifficulty(
    course?.lessons.find((l) => l.slug === lesson)?.title ?? loadedTitle,
  ).rest;

  const serverCompleted = progress?.lessons.find((l) => l.slug === lesson)?.completed ?? false;
  const lessonCompleted = optimisticCompleted ?? serverCompleted;

  // Populate the editor once a lesson's code is loaded. Opening a lesson loads
  // the user's saved code (or the starter). A language switch within the same
  // lesson re-translates the editor only while it still holds the untouched
  // starter; code the user has written or saved is preserved. Switching the
  // code's language on a multi-language lesson opens that language's code: the
  // draft it was left with, else the saved code, else the starter.
  useEffect(() => {
    if (isLoading) return;
    const lessonKey = `${category}/${lesson}/${shownLanguage ?? ''}`;
    if (loadedLessonRef.current !== lessonKey) {
      loadedLessonRef.current = lessonKey;
      loadedStarterRef.current = starterCode;
      setUserCode(
        draftsRef.current.open(
          shownLanguage ?? '',
          { code: savedCode, failed: savedCodeFailed },
          starterCode,
          () => window.confirm(t('lesson.confirmLoadSaved')),
        ),
      );
      return;
    }
    if (starterCode !== loadedStarterRef.current) {
      const prevStarter = loadedStarterRef.current;
      loadedStarterRef.current = starterCode;
      setUserCode((prev) => (prev === prevStarter ? starterCode : prev));
    }
  }, [isLoading, category, lesson, shownLanguage, starterCode, savedCode, savedCodeFailed, t]);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
    justMarkedRef.current = false;
    draftsRef.current.clear();
    clearOutput();
    liveRunner.clear();
    setTimeout(() => {
      // Another lesson may have no rover: a phone left on it goes to the code
      setActiveTab((tab) => (tab === 'rover' ? 'workspace' : tab));
      setShowToast(false);
      setSolution(null);
      setOptimisticCompleted(null);
      setTestResults(null);
      setFailedRuns(0);
      setStuckClosed(false);
      setLeftView('lesson');
      setTestsError(null);
      setTerminalTestResult(null);
      setTerminalTestsError(null);
    }, 0);
  }, [lesson, clearOutput, liveRunner]);

  useEffect(() => {
    if (isLoggedIn && category && lesson) {
      progressService.trackAccess(category, lesson).catch(() => {});
    }
  }, [isLoggedIn, category, lesson]);

  // The lesson chat sends the work as it is when a message goes: the code, the
  // end of the last run's output and the verdict on screen, which the server
  // reads from the stored attempt. A Linux lesson has no code: it sends the end
  // of the terminal session and the checks of its last Run Tests instead, with
  // the session, from which the server reads a Git lesson's repository.
  const tutorWork = useRef<TutorLessonWork>({ code: '', runOutput: '' });
  // The file open in the terminal's file panel, which the server reads for
  // the tutor from the session (sent with it), as it reads a Git lesson's
  // repository
  const tutorOpenFile = useRef<OpenFileState | null>(null);
  const reportOpenFile = useCallback((open: OpenFileState | null) => {
    tutorOpenFile.current = open;
  }, []);
  useEffect(() => {
    if (isTerminal) {
      const session = terminal.lines
        .filter((line) => line.type !== 'system')
        .map((line) => (line.type === 'input' ? `$ ${line.text}` : line.text))
        .join('\n');
      tutorWork.current = {
        code: '',
        runOutput: session.slice(-TUTOR_RUN_OUTPUT_MAX_LENGTH),
        ...(terminal.sessionId && { sessionId: terminal.sessionId }),
        ...(terminalTestResult && {
          checks: terminalTestResult.checks.map((check) => ({
            passed: check.passed,
            text: t(check.messageKey, check.params),
          })),
        }),
      };
      return;
    }
    // A web lesson's files go as their text, and its console as the output
    if (isWeb) {
      tutorWork.current = {
        code: userCode,
        runOutput: webConsole.slice(-TUTOR_RUN_OUTPUT_MAX_LENGTH),
      };
      return;
    }
    tutorWork.current = {
      code: userCode,
      runOutput: output.slice(-TUTOR_RUN_OUTPUT_MAX_LENGTH),
      ...(testResults?.submission && { submissionId: testResults.submission.id }),
      ...(shownLanguage && { language: shownLanguage }),
    };
  }, [
    isTerminal,
    isWeb,
    terminal.lines,
    terminal.sessionId,
    terminalTestResult,
    t,
    userCode,
    output,
    webConsole,
    testResults,
    shownLanguage,
  ]);

  // Where the student stands, for the tutor's first suggestions in this
  // lesson's chat: the verdict on screen, else whether they wrote anything yet.
  const reportTutorStage = tutor?.reportStage;
  useEffect(() => {
    if (!reportTutorStage) return;
    let stage: TutorLessonStage;
    if (isTerminal) {
      if (terminalTestResult) {
        stage = { stage: terminalTestResult.status === 'passed' ? 'passed' : 'failing' };
      } else {
        stage = { stage: terminal.lines.some((l) => l.type === 'input') ? 'working' : 'empty' };
      }
    } else if (testResults?.status === 'passed') {
      stage = { stage: 'passed' };
    } else if (testResults) {
      const failed = testResults.cases.find((c) => !c.passed);
      stage = failed ? { stage: 'failing', test: failed.index + 1 } : { stage: 'failing' };
    } else {
      stage = { stage: userCode.trim() && userCode !== starterCode ? 'working' : 'empty' };
    }
    reportTutorStage({ courseKey: category, lessonSlug: lesson }, stage);
  }, [
    reportTutorStage,
    category,
    lesson,
    isTerminal,
    terminalTestResult,
    terminal.lines,
    testResults,
    userCode,
    starterCode,
  ]);

  // While the lesson is open the tutor reads its work from here; leaving it
  // closes its conversation.
  const enterTutorLesson = tutor?.enterLesson;
  useEffect(() => {
    if (!enterTutorLesson) return;
    // An embedded lesson's run prints many times a second, so it is read when the message goes
    const embedded = (EMBEDDED_COURSE_KEYS as readonly string[]).includes(category);
    return enterTutorLesson({ courseKey: category, lessonSlug: lesson }, () => {
      const run = embedded ? roverRunOf(liveRunner, tutorWork.current.code) : undefined;
      const work = embedded
        ? {
            ...tutorWork.current,
            runOutput: runOutputOf(liveRunner.getState()).slice(-TUTOR_RUN_OUTPUT_MAX_LENGTH),
            ...(run && { run }),
          }
        : tutorWork.current;
      const openFile = tutorOpenFile.current;
      return work.sessionId && openFile ? { ...work, openFile } : work;
    });
  }, [enterTutorLesson, category, lesson, liveRunner]);

  useEffect(() => {
    if (lessonCompleted && justMarkedRef.current) {
      justMarkedRef.current = false;
      const meta = course?.lessons.find((l) => l.slug === lesson);
      const isLast = course && course.lessons[course.lessons.length - 1].slug === lesson;
      const base = isLast ? t('lesson.courseMilestone') : t('lesson.lessonComplete');
      const xpGain =
        course && meta
          ? t('lesson.xpGained', { xp: xpForLesson(category, meta, course.lessons.length) })
          : '';
      const courseDone =
        !!course && !!progress?.lessons.every((l) => l.completed || l.slug === lesson);
      const title = courseDone ? t('tutor.cheer.course', { course: course.title }) : base;
      setToastData({
        title: xpGain ? `${title} ${xpGain}` : title,
        tutor: courseDone,
      });
      setShowToast(true);
    }
  }, [lessonCompleted, course, category, lesson, progress, t]);

  const lessonList: LessonMeta[] = course?.lessons ?? [];
  const currentIndex = lessonList.findIndex((l) => l.slug === lesson);
  const prevLesson = currentIndex > 0 ? lessonList[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < lessonList.length - 1 ? lessonList[currentIndex + 1] : null;
  const goNext = () => {
    if (!nextLesson) return;
    // The tour holds a new account here until the tests pass.
    if (inTour) showTourNotice();
    else if (confirmLeave()) navigate(`/lesson/${category}/${nextLesson.slug}`);
  };
  // Under a passing Run Tests: a student who just passed most likely wants to
  // move on, without going back to the lesson tab and scrolling to its end.
  const nextAfterPass = nextLesson && (
    <button
      type="button"
      data-track="next-lesson-after-pass"
      onClick={goNext}
      className="btn btn-primary self-start"
    >
      {isAlgo ? t('lesson.nextChallenge') : t('lesson.nextLesson')}
    </button>
  );

  const lessonMeta = lessonList.find((l) => l.slug === lesson);
  const hasTests = lessonMeta?.hasTests ?? false;
  // Solutions are for signed-in students only; each reveal spends a daily allowance.
  const canShowSolution = isLoggedIn && !!lessonMeta?.hasSolution;

  // A Run names the lesson, so a challenge with a hidden part runs whole.
  const runLesson = useMemo<RunLesson>(
    () => ({ courseKey: category, lessonSlug: lesson, lang: i18n.language === 'ro' ? 'ro' : 'en' }),
    [category, lesson, i18n.language],
  );

  const handleRun = useCallback(() => {
    if (isEmbedded) {
      const world = lessonWorld.world;
      if (liveRunning || !world) return;
      setTestsError(null);
      // A phone goes from the code to the rover once the sketch plays
      void liveRunner.run(userCode, world).then(() => {
        const status = liveRunner.getState().status;
        if (status === 'running' || status === 'paused') {
          setActiveTab((tab) => (tab === 'workspace' ? 'rover' : tab));
        }
      });
      return;
    }
    if (isRunning) return;
    setTestsError(null);
    execute(userCode, editorLanguage, runLesson);
  }, [
    isEmbedded,
    lessonWorld.world,
    liveRunning,
    liveRunner,
    isRunning,
    execute,
    userCode,
    editorLanguage,
    runLesson,
  ]);

  // The language's code stays as it was, here and, for a signed-in student,
  // saved, so it is there after a reload too. A run's output and verdict were
  // the other language's, so they go.
  const switchCodeLanguage = useCallback(
    (next: CodeLanguage) => {
      if (!shownLanguage || next === shownLanguage || isRunning || isTesting) return;
      draftsRef.current.leave(shownLanguage, userCode, starterCode, savedCodeUnknown);
      if (userCode !== starterCode && userCode !== savedCode) autoSave(userCode);
      clearOutput();
      setTestResults(null);
      setTestsError(null);
      setFailedRuns(0);
      pickLanguage(next);
    },
    [
      shownLanguage,
      isRunning,
      isTesting,
      userCode,
      starterCode,
      savedCode,
      savedCodeUnknown,
      autoSave,
      clearOutput,
      pickLanguage,
    ],
  );

  // Judge run: all test cases pass → the lesson marks itself complete (lessons
  // with tests have no manual Mark Complete). Guests see the verdict but have
  // no progress to persist.
  const handleRunTests = useCallback(async () => {
    // An embedded build and the judge take the same sandbox
    if (isTesting || isRunning || liveStatus === 'building') return;
    setIsTesting(true);
    setTestsError(null);
    try {
      const lang = i18n.language === 'ro' ? 'ro' : 'en';
      const results = await withRunWait(
        testsRunner,
        (runId) => testsService.runTests(category, lesson, userCode, lang, shownLanguage, runId),
        () => void runTestsRef.current(),
      );
      setTestResults(results);
      setFailedRuns((n) => (results.status === 'passed' ? 0 : n + 1));
      if (results.submission) addSubmission(results.submission);
      // The verdict opens in the lesson panel, which a phone has to bring up
      // (a web lesson's workspace brings up its lesson side).
      setLeftView('result');
      setActiveTab('lesson');
      setVerdictShown((n) => n + 1);
      // The server marks the lesson complete on a passing verdict (see
      // tests.controller). Reflect it optimistically, then refresh from the DB.
      if (results.status === 'passed' && isLoggedIn) {
        // Persist the passing code so reopening the lesson (e.g. "Review")
        // shows the solved state instead of an empty editor. Stays until the
        // student resets or saves again manually.
        autoSave(userCode);
        if (!lessonCompleted) {
          justMarkedRef.current = true;
          setOptimisticCompleted(true);
          loadProgress();
          refreshGamification();
        }
      }
    } catch (err) {
      setTestsError(err instanceof Error ? err.message : t('common.somethingWrong'));
    } finally {
      setIsTesting(false);
    }
  }, [
    isTesting,
    t,
    isRunning,
    liveStatus,
    category,
    lesson,
    userCode,
    shownLanguage,
    i18n,
    isLoggedIn,
    lessonCompleted,
    loadProgress,
    refreshGamification,
    autoSave,
    addSubmission,
    testsRunner,
  ]);
  useEffect(() => {
    runTestsRef.current = handleRunTests;
  }, [handleRunTests]);
  useEffect(() => () => setRunWait(testsRunner, null), [testsRunner]);

  // Terminal (Linux) judge: validates sandbox state against the live session
  // container (no code; the student's typed commands built the state). Same
  // server-authoritative completion as the code judge.
  const handleRunTerminalChecks = useCallback(async () => {
    if (isChecking || !terminal.sessionId) return;
    setIsChecking(true);
    setTerminalTestsError(null);
    try {
      const lang = i18n.language === 'ro' ? 'ro' : 'en';
      const session = terminal.sessionId;
      // After a save or a command still on its way, so the judge reads the
      // files they leave
      const results = await terminalInTurn(() =>
        terminalService.checkTerminalTests(session, category, lesson, lang),
      );
      setTerminalTestResult(results);
      setFailedRuns((n) => (results.status === 'passed' ? 0 : n + 1));
      if (results.status === 'passed' && isLoggedIn && !lessonCompleted) {
        justMarkedRef.current = true;
        setOptimisticCompleted(true);
        loadProgress();
        refreshGamification();
      }
    } catch (err) {
      setTerminalTestsError(err instanceof Error ? err.message : t('common.somethingWrong'));
    } finally {
      setIsChecking(false);
    }
  }, [
    isChecking,
    t,
    terminal.sessionId,
    terminalInTurn,
    category,
    lesson,
    i18n,
    isLoggedIn,
    lessonCompleted,
    loadProgress,
    refreshGamification,
  ]);

  // The lesson panel's tabs; Result appears once a test run has come back.
  const leftTabs: PanelTab<LeftView>[] = [{ key: 'lesson', label: t('lesson.tabLesson') }];
  if (testResults && !isTerminal) leftTabs.push({ key: 'result', label: t('lesson.tabResult') });
  // History is kept for signed-in students only; guests would get a 401.
  if (isLoggedIn && hasTests && !isTerminal) {
    leftTabs.push({ key: 'submissions', label: t('lesson.tabSubmissions') });
  }
  const view: LeftView = leftTabs.some((tab) => tab.key === leftView) ? leftView : 'lesson';

  // Hiding the lesson drops its scroll position; put it back on return.
  useLayoutEffect(() => {
    if (view === 'lesson' && activeTab === 'lesson' && contentRef.current) {
      contentRef.current.scrollTop = lessonScrollRef.current;
    }
  }, [view, activeTab]);

  // Loading an old attempt asks first when it would throw away code the
  // student has written since the lesson opened. On a multi-language lesson an
  // attempt in another language opens in that language, the code on screen
  // kept as its own language's draft.
  const loadSubmissionCode = useCallback(
    (code: string, language: CodeLanguage) => {
      if (shownLanguage && language !== shownLanguage) {
        switchCodeLanguage(language);
        draftsRef.current.set(language, code);
        setActiveTab('workspace');
        return;
      }
      const untouched =
        userCode === code ||
        userCode.trim() === '' ||
        userCode === starterCode ||
        userCode === savedCode;
      if (!untouched && !window.confirm(t('tests.submissions.confirmLoad'))) return;
      setUserCode(code);
      setActiveTab('workspace');
    },
    [shownLanguage, switchCodeLanguage, userCode, starterCode, savedCode, t],
  );

  // Saved code that failed to load, once it comes: into the editor, unless the
  // student has written something there since and would rather keep it.
  const retrySavedCode = useCallback(async () => {
    setRetryingSavedCode(true);
    try {
      const code = await reloadSavedCode();
      const untouched = userCode === starterCode || userCode.trim() === '';
      if (code !== null && (untouched || window.confirm(t('lesson.confirmLoadSaved')))) {
        setUserCode(code);
      }
    } catch {
      // still unknown: the notice stays up with its Try again
    } finally {
      setRetryingSavedCode(false);
    }
  }, [reloadSavedCode, userCode, starterCode, t]);

  // A web lesson's start that failed to load, once it comes: the starter it
  // brings is the Reset target, and an editor still on the old one follows it.
  const retryStart = useCallback(async () => {
    setRetryingStart(true);
    try {
      await reloadStart();
    } catch {
      // still missing: the notice stays up with its Try again
    } finally {
      setRetryingStart(false);
    }
  }, [reloadStart]);

  if (isLoading) {
    return (
      <div className="h-screen flex flex-col bg-transparent text-[var(--text)]">
        {/* Dev mode has no topbar, so it doesn't flash one while loading */}
        {!devMode && <Topbar />}
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  // Dev mode's sidebar button, first on the left, before the lesson's tabs
  const sidebarButton =
    devMode && sidebar && !inTour ? <DevModeNav onOpen={() => setMenuOpen(false)} /> : null;
  // and the set's contents beside it, on every lesson but the tour's, which
  // holds a new account on it
  const contentsButton =
    course && !inTour ? (
      <ContentsButton
        open={contentsOpen}
        onOpen={() => {
          setMenuOpen(false);
          setContentsFor(`${category}/${lesson}`);
        }}
      />
    ) : null;
  const barButtons =
    sidebarButton || contentsButton ? (
      <div className="flex items-center gap-1.5">
        {sidebarButton}
        {contentsButton}
      </div>
    ) : null;
  // A web lesson puts them in its own bar
  const lessonBarButton = isWeb ? null : barButtons;
  // and the bell last on the right of the code's bar, as the topbar has it
  const devBell = sidebarButton ? <DevModeBell /> : null;
  // The tour lets go only once the account is read again, so a failed read
  // shows the button's error instead of leaving it greyed out
  const skipTourButton = (
    <SkipTourButton
      onSkip={async () => {
        await skipTour();
        if (!(await refreshUser())) throw new Error('Could not read the account again');
      }}
    />
  );
  const inlineSkip = inTour && !tourCardOpen && !lessonCompleted;

  // The lesson's text and the latest test run, on the left of every lesson
  const lessonColumn = (
    <>
      {(leftTabs.length > 1 || lessonBarButton) && (
        <PanelTabs
          aria-label={t('lesson.panelTabs')}
          className="hidden @2xl:flex shrink-0 px-3"
          tabs={leftTabs}
          active={view}
          onSelect={setLeftView}
          lead={lessonBarButton}
        />
      )}
      <div
        ref={contentRef}
        data-testid="lesson"
        onScroll={(e) => {
          lessonScrollRef.current = e.currentTarget.scrollTop;
        }}
        className={`${view === 'lesson' ? 'block' : 'hidden'} flex-1 min-h-0 overflow-y-auto`}
      >
        <div className="px-9 py-8">
          {multiLanguage && (
            <div className="mb-5">
              <Segmented
                value={pickedLanguage}
                options={CODE_LANGUAGES}
                onChange={switchCodeLanguage}
                optionLabel={(language) => courseMeta(language).label}
                ariaLabel={t('lesson.codeLanguage')}
              />
            </div>
          )}
          {(() => {
            const { rest } = parseDifficulty(title);
            const { difficulty } = parseDifficulty(lessonList[currentIndex]?.title ?? '');
            return (
              <LessonHeading
                title={rest}
                position={t(isAlgo ? 'lesson.algoNofM' : 'lesson.lessonNofM', {
                  n: currentIndex + 1,
                  total: lessonList.length,
                })}
                xp={
                  currentIndex >= 0
                    ? t('common.xpReward', {
                        xp: xpForLesson(category, lessonList[currentIndex], lessonList.length),
                      })
                    : null
                }
                done={lessonCompleted}
                badge={isBeta(category) ? <BetaBadge /> : undefined}
                completed={lessonCompleted ? t('lesson.completed') : null}
                difficulty={difficulty ? (difficulty.toLowerCase() as Difficulty) : null}
                difficultyLabel={difficulty ? t(`lesson.difficulty.${difficulty}`) : undefined}
              />
            );
          })()}

          <div className="lesson-body">
            <VisualSteps.Provider value={visualSteps}>
              <PreviewCourseContext.Provider value={category}>
                <TerminalRuns.Provider value={isTerminal ? terminal.runs : null}>
                  <PlaygroundLesson.Provider value={playgroundLesson}>
                    <MarkdownRenderer content={content} />
                  </PlaygroundLesson.Provider>
                </TerminalRuns.Provider>
              </PreviewCourseContext.Provider>
            </VisualSteps.Provider>
          </div>

          {/* Real links, so a search engine goes from lesson to lesson as a
              student does; with no lesson on that side, a disabled button */}
          <div className="flex gap-3 mt-10 pb-4">
            {prevLesson ? (
              <Link
                to={`/lesson/${category}/${prevLesson.slug}`}
                data-track="previous-lesson"
                className="btn btn-secondary"
              >
                {t('lesson.previous')}
              </Link>
            ) : (
              <button type="button" disabled className="btn btn-secondary">
                {t('lesson.previous')}
              </button>
            )}
            {/* The tour holds a new account here until the tests pass, so its
                Next stays a button that only says why (goNext) */}
            {nextLesson && !inTour ? (
              <Link
                to={`/lesson/${category}/${nextLesson.slug}`}
                data-track="next-lesson"
                className="btn btn-primary"
              >
                {t('lesson.next')}
              </Link>
            ) : (
              <button
                type="button"
                data-track="next-lesson"
                onClick={goNext}
                disabled={!nextLesson}
                className="btn btn-primary"
              >
                {t('lesson.next')}
              </button>
            )}
          </div>
          {isLoggedIn && (
            <div className="pb-4">
              <SendFeedback
                key={`${category}/${lesson}`}
                prompt={t('feedback.lesson')}
                subject={t('feedback.lessonSubject', {
                  title,
                  path: `${category}/${lesson}`,
                })}
              />
            </div>
          )}
        </div>
      </div>
      {view === 'result' && testResults && (
        <div data-testid="result" className="flex-1 min-h-0 overflow-y-auto">
          <ResultPanel
            results={testResults}
            showRuntime={isAlgo}
            next={nextAfterPass}
            embedded={isEmbedded}
          />
        </div>
      )}
      {view === 'submissions' && (
        <div className="flex-1 min-h-0 overflow-y-auto">
          <SubmissionsPanel
            showRuntime={isAlgo}
            list={submissions.list}
            failed={submissions.failed}
            onLoad={submissions.load}
            onRetry={submissions.retry}
            onLoadCode={loadSubmissionCode}
            web={isWeb}
            embedded={isEmbedded}
          />
        </div>
      )}
    </>
  );
  // Reset's ways back: a web lesson after a passing site of the student's
  // offers that site or the course's version, each with the lesson's new
  // files (CYB-119); any other lesson its starter
  const resetTargets =
    passedStarter !== null && passedStarter !== courseStarter
      ? [
          {
            track: 'reset-code-own',
            label: 'lesson.resetOwnSite',
            confirm: 'lesson.confirmResetOwnSite',
            code: passedStarter,
          },
          {
            track: 'reset-code-course',
            label: 'lesson.resetCourseSite',
            confirm: 'lesson.confirmResetCourseSite',
            code: courseStarter,
          },
        ]
      : [
          {
            track: 'reset-code',
            label: 'lesson.reset',
            confirm: 'lesson.confirmReset',
            code: starterCode,
          },
        ];
  // What the lesson's code can do (save, solution, forum, reset, the tutor)
  // and how its saving went
  const actions = (
    <div className="flex items-center gap-2">
      {/* On a narrow page the tab bar above carries it */}
      {inlineSkip && <div className="hidden @2xl:block">{skipTourButton}</div>}
      {codeSave.saved && (
        <span className="text-[var(--success)] text-[12px] font-semibold animate-pulse">
          {t('lesson.codeSaved')}
        </span>
      )}
      {codeSave.error && (
        <span role="alert" className="text-[var(--error)] text-[12px] font-semibold">
          {codeSave.error}
        </span>
      )}
      {lessonCompleted && (
        <span className="text-[12px] font-semibold text-[var(--success)]">
          {t('lesson.completed')}
        </span>
      )}
      {/* A web lesson's IDE keeps splits of its own */}
      {devMode && !isWeb && (
        <button
          type="button"
          data-track="dev-mode-reset"
          onClick={() => {
            devHSplit.reset();
            devVSplit.reset();
            devCodeSplit.reset();
          }}
          aria-label={t('lesson.devModeReset')}
          title={t('lesson.devModeReset')}
          className="w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
        >
          <LayoutPanelLeft size={14} aria-hidden="true" />
        </button>
      )}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label={t('lesson.actions')}
          className="w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
        >
          <span className="text-[16px] leading-none">⋯</span>
        </button>
        {menuOpen && (
          <div
            role="menu"
            // Wider for a web lesson's two Resets, so each stays on one line
            className={`absolute right-0 mt-2 ${resetTargets.length > 1 ? 'w-64' : 'w-52'} bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius)] shadow-[0_8px_32px_#0008] overflow-hidden z-50 fade-in-up`}
          >
            {tutor?.enabled && (
              <button
                role="menuitem"
                data-track="ask-tutor"
                onClick={() => {
                  setMenuOpen(false);
                  tutor.openLesson({
                    courseKey: category,
                    lessonSlug: lesson,
                    title,
                  });
                }}
                className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
              >
                <TutorFace size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t('lesson.askTutor')}
              </button>
            )}
            {canShowSolution && (
              <button
                role="menuitem"
                data-track="show-solution"
                onClick={() => {
                  setMenuOpen(false);
                  setConfirmSolution(true);
                }}
                className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
              >
                <Eye size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t('lesson.showSolution')}
              </button>
            )}
            {isLoggedIn && (
              <button
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  codeSave.save(userCode);
                }}
                className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
              >
                <Save size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t('lesson.save')}
              </button>
            )}
            {isLoggedIn && !isFeatureOff('forum') && userCode.trim().length > 0 && (
              <button
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setShowShareModal(true);
                }}
                className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
              >
                <Share2 size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t('lesson.shareToForum')}
              </button>
            )}
            {resetTargets.map((target) => (
              <button
                key={target.track}
                role="menuitem"
                data-track={target.track}
                onClick={() => {
                  setMenuOpen(false);
                  if (window.confirm(t(target.confirm))) setUserCode(target.code);
                }}
                className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
              >
                <RotateCcw size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t(target.label)}
              </button>
            ))}
          </div>
        )}
      </div>
      {devBell}
    </div>
  );

  // The saved code couldn't be loaded: the starter shows, and Retry asks again
  // A web lesson whose start didn't load shows only its own files (CYB-119)
  const startAlert = startFailed && (
    <div
      role="alert"
      className="shrink-0 flex items-center gap-3 px-4 py-2 border-b border-[var(--border)] bg-[var(--glass)] text-[12px] text-[var(--error)]"
    >
      <span className="flex-1 min-w-0">{t('lesson.webStartLoadFailed')}</span>
      <button
        type="button"
        onClick={retryStart}
        disabled={retryingStart}
        className="shrink-0 px-3 py-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-transparent text-[var(--text)] font-semibold hover:bg-[var(--surface)] disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
      >
        {t('lesson.savedCodeRetry')}
      </button>
    </div>
  );
  // An embedded lesson's world didn't load: Run waits for it
  const worldAlert = isEmbedded && lessonWorld.failed && (
    <div
      role="alert"
      className="shrink-0 flex items-center gap-3 px-4 py-2 border-b border-[var(--border)] bg-[var(--glass)] text-[12px] text-[var(--error)]"
    >
      <span className="flex-1 min-w-0">{t('embeddedRun.worldFailed')}</span>
      <button
        type="button"
        onClick={lessonWorld.retry}
        className="shrink-0 px-3 py-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-transparent text-[var(--text)] font-semibold hover:bg-[var(--surface)] transition cursor-pointer"
      >
        {t('lesson.savedCodeRetry')}
      </button>
    </div>
  );
  const savedCodeAlert = savedCodeUnknown && (
    <div
      role="alert"
      className="shrink-0 flex items-center gap-3 px-4 py-2 border-b border-[var(--border)] bg-[var(--glass)] text-[12px] text-[var(--error)]"
    >
      <span className="flex-1 min-w-0">{t('lesson.savedCodeLoadFailed')}</span>
      <button
        type="button"
        onClick={retrySavedCode}
        disabled={retryingSavedCode}
        className="shrink-0 px-3 py-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-transparent text-[var(--text)] font-semibold hover:bg-[var(--surface)] disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
      >
        {t('lesson.savedCodeRetry')}
      </button>
    </div>
  );

  return (
    <div
      className={`${devMode ? `fixed inset-y-0 left-0 ${devTutorRoom(tutor)} z-[60] @container bg-[var(--page-bg)]` : 'h-screen bg-transparent'} flex flex-col text-[var(--text)] overflow-hidden`}
    >
      {/* A new account held on the tour lesson gets no way off it: no topbar
          here and no sidebar in the shell */}
      {!devMode && !inTour && (
        <Topbar
          breadcrumb={{
            course: course?.title,
            lesson: title,
            // The course's own page, which lists all its lessons
            courseHref: category.startsWith('algo-')
              ? `/algorithms/${category.replace('algo-', '')}`
              : `/courses/${category}`,
          }}
        />
      )}

      {/* The split needs room, so it follows the width the page really has
          (less with the tutor beside it), not the window's; below that the
          panels are tabs that take the full width */}
      {!isWeb && (
        <PanelTabs
          className={`@2xl:hidden bg-[var(--glass)] ${barButtons ? 'pl-2' : ''}`}
          fill
          lead={barButtons}
          trail={inlineSkip ? skipTourButton : null}
          tabs={[
            ...leftTabs,
            {
              key: 'workspace' as const,
              label: isTerminal ? t('lesson.tabTerminal') : t('lesson.tabCode'),
            },
            ...(isEmbedded ? [{ key: 'rover' as const, label: t('embeddedRun.tabRover') }] : []),
          ]}
          active={activeTab === 'lesson' ? view : activeTab}
          onSelect={(key) => {
            if (key === 'workspace' || key === 'rover') {
              setActiveTab(key);
            } else {
              setActiveTab('lesson');
              setLeftView(key);
            }
          }}
        />
      )}

      <div className="flex flex-1 overflow-hidden">
        <div ref={bandRef} className="flex w-full overflow-hidden">
          {isWeb ? (
            <Suspense
              fallback={
                <div className="flex-1 flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              }
            >
              <WebWorkspace
                key={`${category}/${lesson}`}
                value={userCode}
                onChange={setUserCode}
                courseKey={category}
                lessonSlug={lesson}
                onConsole={setWebConsole}
                lesson={lessonColumn}
                actions={actions}
                barButtons={barButtons}
                banner={
                  <>
                    {startAlert}
                    {savedCodeAlert}
                  </>
                }
                devMode={devMode}
                runTests={
                  hasTests ? (
                    <RunTestsButton onClick={handleRunTests} isTesting={isTesting} />
                  ) : undefined
                }
                testsError={testsError}
                verdictShown={verdictShown}
              />
            </Suspense>
          ) : (
            <>
              {/* Lesson panel: the lesson, and the latest test run's result */}
              <div
                style={{ '--split': `${hSplitShown.size}%` } as CSSProperties}
                className={`${activeTab === 'lesson' ? 'flex' : 'hidden'} @2xl:flex w-full @2xl:w-[var(--split)] @2xl:flex-none min-w-0 flex-col bg-[var(--panel-bg)]`}
              >
                {lessonColumn}
              </div>

              <ResizeHandle
                axis="x"
                className="hidden @2xl:block"
                onPointerDown={hSplitShown.onPointerDown}
                dragging={hSplitShown.dragging}
              />

              {/* Right panel: terminal or editor */}
              {isTerminal ? (
                <div
                  className={`${activeTab === 'workspace' ? 'flex' : 'hidden'} @2xl:flex flex-1 min-w-0 flex-col bg-[var(--panel-bg)] overflow-hidden`}
                >
                  <TerminalPanel
                    lines={terminal.lines}
                    cwd={terminal.cwd}
                    repo={terminal.repo}
                    filePanel={{
                      files: terminal.files,
                      sessionId: terminal.sessionId,
                      onRead: terminal.readFile,
                      onSave: terminal.saveFile,
                      onEdit: terminal.keepAlive,
                      onOpenChange: reportOpenFile,
                    }}
                    isReady={terminal.isReady}
                    isExecuting={terminal.isExecuting}
                    onExecute={terminal.execute}
                    onReset={() => {
                      setTerminalTestResult(null);
                      setTerminalTestsError(null);
                      terminal.reset();
                    }}
                    lessonCompleted={lessonCompleted}
                    hasSolution={canShowSolution}
                    onShowSolution={() => setConfirmSolution(true)}
                    hasTests={hasTests}
                    isChecking={isChecking}
                    onRunTests={handleRunTerminalChecks}
                    testResult={terminalTestResult}
                    onCloseTests={() => setTerminalTestResult(null)}
                    nextAfterPass={nextAfterPass}
                    testsError={terminalTestsError}
                    onAskTutor={
                      tutor?.enabled
                        ? () => tutor.openLesson({ courseKey: category, lessonSlug: lesson, title })
                        : undefined
                    }
                    trailing={devBell}
                  />
                </div>
              ) : (
                // An embedded lesson's code and rover share the right side; any
                // other lesson's code has it alone, as if this box weren't there
                <div
                  ref={embeddedBandRef}
                  style={{ '--code': `${codeSplitShown.size}%` } as CSSProperties}
                  // Below 1024px of page the rover goes under the code, where three
                  // columns would leave each too narrow
                  className={
                    isEmbedded
                      ? 'flex flex-col @5xl:flex-row flex-1 min-w-0 min-h-0 overflow-hidden'
                      : 'contents'
                  }
                >
                  <div
                    className={`${activeTab === 'workspace' ? 'flex' : 'hidden'} @2xl:flex ${isEmbedded ? 'w-full flex-1 min-h-0 @5xl:w-[var(--code)] @5xl:flex-none' : 'flex-1'} min-w-0 flex-col bg-[var(--panel-bg)] overflow-hidden`}
                  >
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[rgba(30,30,40,0.3)] border-b border-[var(--border)]">
                      <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text2)]">
                        <span
                          className="inline-block w-2 h-2 rounded-full"
                          style={{ background: courseMeta(editorLanguage).color }}
                        />
                        {courseMeta(editorLanguage).langLabel}
                      </div>
                      {actions}
                    </div>

                    <div ref={workspaceRef} className="flex-1 min-h-0 flex flex-col">
                      {worldAlert}
                      {savedCodeAlert}
                      <div
                        data-testid="editor"
                        className="shrink-0 overflow-auto bg-[rgba(13,17,23,0.3)] max-h-[60%] @2xl:max-h-none @2xl:h-[var(--vsplit)]"
                        style={{ '--vsplit': `${vSplitShown.size}%` } as CSSProperties}
                      >
                        <CodeEditor
                          value={userCode}
                          onChange={setUserCode}
                          language={editorLanguage}
                          fontSize="16px"
                          onRun={handleRun}
                          problems={isEmbedded ? editorProblems : undefined}
                        />
                      </div>

                      <ResizeHandle
                        axis="y"
                        className="hidden @2xl:block"
                        onPointerDown={vSplitShown.onPointerDown}
                        dragging={vSplitShown.dragging}
                      />

                      {/* In dev mode the output sits low, so Run and Run Tests stand
                    one above the other beside it rather than above it */}
                      <div
                        className={`flex-1 min-h-0 p-3 border-t border-[var(--border)] bg-[var(--glass)] flex ${devMode ? 'flex-row gap-3' : 'flex-col'}`}
                      >
                        <div
                          className={`flex gap-2 ${devMode ? 'flex-col items-stretch shrink-0 max-w-[160px]' : 'mb-3 items-center flex-wrap'}`}
                        >
                          <RunButton
                            onClick={handleRun}
                            isRunning={isEmbedded ? liveRunning : isRunning}
                            onStop={isEmbedded ? () => liveRunner.stop() : stopRun}
                          />
                          {hasTests ? (
                            <RunTestsButton
                              onClick={handleRunTests}
                              isTesting={isTesting}
                              disabled={isEmbedded ? liveStatus === 'building' : isRunning}
                            />
                          ) : (
                            isMainCourse && (
                              <span title={t('tests.comingSoon')} className="inline-flex">
                                <button
                                  disabled
                                  className="px-4 py-1.5 rounded-full bg-[var(--btn-bg)] text-[var(--text)] font-semibold text-[13px] flex items-center gap-1.5 opacity-60 cursor-not-allowed"
                                >
                                  {t('tests.run')}
                                </button>
                              </span>
                            )
                          )}
                          {testsError && (
                            <span className="text-[var(--error)] text-[12px] font-semibold">
                              {testsError}
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0 min-h-0 flex flex-col">
                          {isEmbedded ? (
                            <EmbeddedOutput runner={liveRunner} />
                          ) : (
                            <CodeOutput
                              output={output}
                              isRunning={isRunning}
                              onInput={sendInput}
                              fillHeight
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {isEmbedded && (
                    <>
                      <ResizeHandle
                        axis="x"
                        className="hidden @5xl:block"
                        onPointerDown={codeSplitShown.onPointerDown}
                        dragging={codeSplitShown.dragging}
                      />
                      <div
                        data-testid="rover"
                        className={`${activeTab === 'rover' ? 'flex' : 'hidden'} @2xl:flex flex-1 min-w-0 min-h-0 @2xl:@max-5xl:flex-none @2xl:@max-5xl:h-[45%] @2xl:@max-5xl:border-t @2xl:@max-5xl:border-[var(--border)] flex-col bg-[var(--panel-bg)] overflow-hidden`}
                      >
                        {/* A phone's tab already says Rover */}
                        <div className="hidden @2xl:flex items-center h-[53px] shrink-0 px-4 bg-[rgba(30,30,40,0.3)] border-b border-[var(--border)] text-[12px] font-semibold text-[var(--text2)]">
                          {t('embeddedRun.tabRover')}
                        </div>
                        {lessonWorld.world ? (
                          <RoverPanel runner={liveRunner} scenario={lessonWorld.world} />
                        ) : (
                          !lessonWorld.failed && (
                            <div className="flex-1 flex items-center justify-center">
                              <LoadingSpinner />
                            </div>
                          )
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <AchievementToast
        title={toastData.title}
        visible={showToast && !toastData.tutor}
        onClose={() => setShowToast(false)}
      />
      {showToast && toastData.tutor && (
        <TutorToast text={toastData.title} mood="happy" onClose={() => setShowToast(false)} />
      )}
      <AchievementToast
        title={t('lesson.badgeEarned', { label: gamification.newBadge?.label ?? '' })}
        visible={!!gamification.newBadge}
        badge={gamification.newBadge ?? undefined}
        onClose={gamification.dismissNewBadge}
      />
      {tutor?.enabled && failedRuns >= 3 && !stuckClosed && (
        <TutorToast
          text={t('tutor.stuck.title')}
          mood="idle"
          onOpen={() => {
            setStuckClosed(true);
            tutor.askLesson(
              { courseKey: category, lessonSlug: lesson, title },
              t('tutor.start.nudge'),
            );
          }}
          onClose={() => setStuckClosed(true)}
        />
      )}
      {confirmSolution && canShowSolution && (
        <SolutionConfirmModal
          courseKey={category}
          lessonSlug={lesson}
          lang={i18n.language === 'ro' ? 'ro' : 'en'}
          language={shownLanguage}
          onClose={() => setConfirmSolution(false)}
          onConfirmed={(revealed) => {
            setConfirmSolution(false);
            setSolution(revealed);
          }}
        />
      )}
      {solution && (
        <SolutionModal
          solution={solution}
          currentCode={isTerminal || isWeb ? undefined : userCode}
          web={isWeb}
          language={editorLanguage}
          runLesson={runLesson}
          onClose={() => setSolution(null)}
        />
      )}
      {inTour && user && (
        <LessonTour
          userName={user.name}
          completed={lessonCompleted}
          onFinish={refreshUser}
          skip={skipTourButton}
          onCardOpen={setTourCardOpen}
        />
      )}
      {contentsOpen && course && (
        <LessonContents
          course={course}
          progress={progress ?? undefined}
          current={lesson}
          onClose={() => setContentsFor(null)}
        />
      )}
      <TourNotice key={tourNotice} visible={tourNotice > 0} onClose={hideTourNotice} />
      {showShareModal && (
        <ShareToForumModal
          code={userCode}
          language={editorLanguage}
          lessonTitle={title}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}
