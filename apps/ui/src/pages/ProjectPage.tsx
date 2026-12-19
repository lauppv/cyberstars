import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Check,
  ChevronDown,
  ChevronRight,
  LayoutPanelLeft,
  MonitorPlay,
  RotateCcw,
  Save,
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { useFloatingSidebar, useSidebar } from '../components/layout/AppShell';
import { DevModeBell, DevModeNav } from '../components/layout/DevModeNav';
import { ContentsButton } from '../components/sets/ContentsButton';
import { ProjectContents } from '../components/sets/ProjectDrawer';
import { LessonHeading } from '../components/ui/LessonHeading';
import { ProgressBar } from '../components/sets/ProgressBar';
import { LoadError } from '../components/ui/LoadError';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ResizeHandle } from '../components/ui/ResizeHandle';
import { PanelTabs } from '../components/judge/PanelTabs';
import { MarkdownRenderer } from '../components/markdown/MarkdownRenderer';
import { EndInputContext } from '../components/code/endInput';
import { CodeEditor } from '../components/code/CodeEditor';
import { CodeOutput } from '../components/code/CodeOutput';
import { RunButton } from '../components/code/RunButton';
import { TerminalPanel } from '../components/terminal/TerminalPanel';
import { confirmLeave } from '../components/terminal/files/leaveGuard';
import { ResultPanel } from '../components/judge/ResultPanel';
import { ProjectDemo } from '../components/projects/ProjectDemo';
import { setRunWait, withRunWait } from '../hooks/useRunWait';
import { useAuth } from '../context/AuthContext';
import { useTutor } from '../context/TutorContext';
import { TutorFace } from '../components/tutor/TutorFace';
import { useGuestSignupPrompt } from '../context/GuestSignupPromptContext';
import { useCodeExecution } from '../hooks/useCodeExecution';
import { useGamification } from '../hooks/useGamification';
import { AchievementToast } from '../components/gamification/AchievementToast';
import { useResizeSplit } from '../hooks/useResizeSplit';
import { useDevMode } from '../hooks/useDevMode';
import { DevModeWindow } from '../components/layout/DevModeWindow';
import { useTerminalSession } from '../hooks/useTerminalSession';
import { hasDeviceCode, useProjectCode } from '../hooks/useProjectCode';
import { courseLabel, courseMeta } from '../constants/courses';
import { canAccessFeature } from '@cyberstars/shared/features';
import {
  PROJECTS,
  PROJECT_XP,
  findProject,
  splitProjectText,
  type Project,
} from '@cyberstars/shared/projects';
import { localizeProject, projectLang, type ProjectLang } from '@cyberstars/shared/projects-ro';
import type { RunTestsResponse } from '@cyberstars/shared/tests';
import type { TerminalTestResult } from '@cyberstars/shared/terminal';
import * as projectsService from '../services/projectsService';
import { NotFoundPage } from './NotFoundPage';

// The project's requirements, each with a box the student ticks once their
// program does it; the ticks are kept on the account. Each step is named by
// its section of the text, so its title is in the text's language.
function Steps({
  project,
  sections,
}: {
  project: Project;
  sections: { title: string; body: string }[];
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [checked, setChecked] = useState<Set<string> | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState<Set<string>>(new Set());
  const [saveFailed, setSaveFailed] = useState(false);
  // A guest gets the first step open; a student, the first one still to do
  const [open, setOpen] = useState<Set<string>>(() =>
    user ? new Set() : new Set([project.steps[0].id]),
  );
  const openedFirst = useRef(false);

  const fetchChecks = useCallback(() => {
    projectsService
      .getChecks()
      .then((all) => {
        const mine = new Set(
          all
            .filter((c) => c.language === project.language && c.slug === project.slug)
            .map((c) => c.stepId),
        );
        setChecked(mine);
        // The first step still to do opens, so the student lands on it
        if (!openedFirst.current) {
          openedFirst.current = true;
          const next = project.steps.find((s) => !mine.has(s.id));
          if (next) setOpen(new Set([next.id]));
        }
      })
      .catch(() => setLoadFailed(true));
  }, [project]);

  useEffect(() => {
    if (user) fetchChecks();
  }, [user, fetchChecks]);

  const retry = () => {
    setLoadFailed(false);
    fetchChecks();
  };

  const toggleOpen = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // Ticked at once on screen, put back if the server didn't keep it
  const toggleCheck = (id: string) => {
    if (!user || !checked || saving.has(id)) return;
    const value = !checked.has(id);
    const flip = (set: Set<string>, on: boolean) => {
      const next = new Set(set);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    };
    setSaveFailed(false);
    setChecked((prev) => prev && flip(prev, value));
    setSaving((prev) => flip(prev, true));
    projectsService
      .setCheck(project.language, project.slug, id, value)
      .catch(() => {
        setChecked((prev) => prev && flip(prev, !value));
        setSaveFailed(true);
      })
      .finally(() => setSaving((prev) => flip(prev, false)));
  };

  const done = checked ? project.steps.filter((s) => checked.has(s.id)).length : 0;
  const total = project.steps.length;
  const { color } = courseMeta(project.language);

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-1">
        <h2 className="m-0 text-[16px] font-bold">{t('projects.steps')}</h2>
        {user && checked && (
          <span className="text-[11px] text-[var(--text3)]">
            {t('projects.stepsDone', { done, total })}
          </span>
        )}
      </div>
      {user && checked && <ProgressBar pct={(done / total) * 100} color={color} className="mb-3" />}
      {!user && (
        <p className="mt-0 mb-3 text-[12px] text-[var(--text3)]">{t('projects.signInToTrack')}</p>
      )}
      {loadFailed && (
        <div className="mb-3">
          <LoadError text={t('projects.checksFailed')} onRetry={retry} />
        </div>
      )}
      {saveFailed && (
        <p role="alert" className="mt-0 mb-3 text-[12px] font-semibold text-[var(--error)]">
          {t('projects.saveFailed')}
        </p>
      )}

      <ol className="m-0 p-0 list-none flex flex-col">
        {project.steps.map((step, i) => {
          const title = sections[i]?.title ?? step.title;
          const isChecked = checked?.has(step.id) ?? false;
          const isOpen = open.has(step.id);
          const canTick = !!user && !!checked && !saving.has(step.id);
          return (
            <li key={step.id} className="border-b border-[var(--border)] last:border-b-0">
              <div className="flex items-center gap-3 px-1 py-2.5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={t('projects.markStep', { title })}
                  disabled={!canTick}
                  onClick={() => toggleCheck(step.id)}
                  className={`shrink-0 w-[18px] h-[18px] rounded-[4px] border flex items-center justify-center transition cursor-pointer disabled:cursor-not-allowed ${
                    isChecked
                      ? 'bg-[var(--success)] border-[var(--success)] text-[var(--on-accent)]'
                      : 'bg-transparent border-[var(--text3)] hover:border-[var(--accent)]'
                  } ${user && checked ? '' : 'opacity-50'}`}
                >
                  {isChecked && <Check size={12} strokeWidth={3} />}
                </button>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleOpen(step.id)}
                  className="flex-1 min-w-0 flex items-center gap-2 text-left bg-transparent border-none p-0 cursor-pointer text-[var(--text)] group"
                >
                  <span className="flex-1 min-w-0 text-[14px] font-medium leading-tight group-hover:text-[var(--accent)] transition">
                    {i + 1}. {title}
                  </span>
                  {isOpen ? (
                    <ChevronDown size={16} className="text-[var(--text3)]" />
                  ) : (
                    <ChevronRight size={16} className="text-[var(--text3)]" />
                  )}
                </button>
              </div>
              {isOpen && (
                <div className="lesson-body pl-[30px] pb-4">
                  <MarkdownRenderer content={sections[i]?.body ?? ''} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// A code project's demo opens on its own the first time the project opens in
// this browser; after that, from the editor's ⋯ menu
function demoSeenKey(project: Project): string {
  return `cyberstars.projectDemo.${project.language}.${project.slug}`;
}

function demoSeen(project: Project): boolean {
  if (project.language === 'linux') return true;
  try {
    return localStorage.getItem(demoSeenKey(project)) !== null;
  } catch {
    // Storage refused: the demo is left to the menu rather than opening every time
    return true;
  }
}

function markDemoSeen(project: Project): void {
  try {
    localStorage.setItem(demoSeenKey(project), '1');
  } catch {
    // Nothing to keep it in
  }
}

// Laid out like a lesson: the project on the left, the code on the right
export function ProjectPage() {
  const { user } = useAuth();
  const { language = '', slug = '' } = useParams();
  const project = findProject(language, slug);
  if (!canAccessFeature('projects', user?.role, import.meta.env.PROD) || !project) {
    return <NotFoundPage />;
  }
  // Another project starts with its own text, code and tabs
  return <ProjectLangGate key={`${project.language}/${project.slug}`} project={project} />;
}

// The language a project opens in: the site's, once the project has it,
// unless all the student's work on it is in the other one (code written for
// the other language's tests, or a Linux project's files), where it opens
// with that work until they start it in the site's language too. The work in
// either language stays kept, apart.
function ProjectLangGate({ project }: { project: Project }) {
  const { i18n } = useTranslation();
  const { user, isLoading } = useAuth();
  const userId = user?.id ?? null;
  const siteLang = projectLang(project, i18n.language);
  const other: ProjectLang | null =
    projectLang(project, 'ro') === 'ro' ? (siteLang === 'ro' ? 'en' : 'ro') : null;
  // The languages the signed-in student's account has work in, null on a
  // failed read, which leaves this device's to tell
  const [account, setAccount] = useState<{ userId: number; langs: ProjectLang[] | null } | null>(
    null,
  );
  // Started in the site's language on this visit, by the student's choice
  const [chosen, setChosen] = useState<ProjectLang | null>(null);

  useEffect(() => {
    if (userId === null || other === null) return;
    let live = true;
    projectsService
      .getWorkLangs(project.language, project.slug)
      .then(({ langs }) => live && setAccount({ userId, langs }))
      .catch(() => live && setAccount({ userId, langs: null }));
    return () => {
      live = false;
    };
  }, [project, userId, other]);

  const known = !isLoading && (userId === null || other === null || account?.userId === userId);
  const accountLangs = account?.userId === userId ? account.langs : null;
  // Decided once per language, student and answer, so typing or clearing the
  // editor never moves the page to the other language
  const decided = useMemo(() => {
    if (!known) return null;
    if (other === null || chosen === siteLang) return siteLang;
    const has = (l: ProjectLang) =>
      (accountLangs?.includes(l) ?? false) ||
      (project.language !== 'linux' && hasDeviceCode(project, l, userId));
    return !has(siteLang) && has(other) ? other : siteLang;
  }, [known, other, chosen, siteLang, accountLangs, project, userId]);
  // While another student's answer is on its way, the page stays as it was
  const [last, setLast] = useState<ProjectLang | null>(null);
  if (decided !== null && decided !== last) setLast(decided);
  const lang = decided ?? last;

  if (lang === null) return <LoadingSpinner />;
  return (
    <ProjectView
      key={lang}
      project={project}
      lang={lang}
      startHere={lang !== siteLang ? () => setChosen(siteLang) : undefined}
    />
  );
}

// `lang` is the language the project is shown in: its text, the steps'
// titles, the tests Run Tests runs and the code or files kept all go by it.
// `startHere` starts it in the site's language, when it opened in the other
// one for the student's work there.
function ProjectView({
  project,
  lang,
  startHere,
}: {
  project: Project;
  lang: ProjectLang;
  startHere?: () => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState<{ lang: 'en' | 'ro'; text: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [activeTab, setActiveTab] = useState<'project' | 'workspace'>('project');
  // The language's projects in the drawer over the page; another project opens
  // a page of its own, with it closed
  const [contentsOpen, setContentsOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(() => !demoSeen(project));
  const closeDemo = useCallback(() => setDemoOpen(false), []);
  useEffect(() => markDemoSeen(project), [project]);
  const { user } = useAuth();
  const tutor = useTutor();
  const showPageLang = tutor?.showPageLang;
  // The tutor reads the project as this page shows it, in its language
  useEffect(() => showPageLang?.(lang), [showPageLang, lang]);
  const projectCode = useProjectCode(project, user?.id ?? null, lang);
  const { code } = projectCode;
  const { notifyRunComplete } = useGuestSignupPrompt();
  const gamification = useGamification();
  const { output, isRunning, inputEnded, execute, stop, sendInput, endInput } =
    useCodeExecution(notifyRunComplete);
  // Only passing the project's judge finishes it; the ticks are the student's notes
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<RunTestsResponse | null>(null);
  const [testing, setTesting] = useState(false);
  const [testsError, setTestsError] = useState<string | null>(null);
  const testsRunner = useId();
  const runTestsRef = useRef<() => Promise<void>>(async () => {});
  const bandRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);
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
  // Dev mode, as on a lesson: the whole window from 768px up, the sidebar
  // floating over it, and the lesson's own splits, kept on the device
  const devMode = useDevMode();
  useFloatingSidebar(devMode);
  const sidebar = useSidebar();
  const nav = devMode && sidebar ? <DevModeNav /> : null;
  // and the bell last on the right of the code's bar, as the topbar has it
  const devBell = nav ? <DevModeBell /> : null;
  // The language's projects, right after the bar's tabs, as on a lesson
  const contentsButton = (
    <ContentsButton open={contentsOpen} onOpen={() => setContentsOpen(true)} />
  );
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
  const hSplitShown = devMode ? devHSplit : hSplit;
  const vSplitShown = devMode ? devVSplit : vSplit;

  useEffect(() => {
    let live = true;
    projectsService
      .getProjectText(project.language, project.slug, lang)
      .then((text) => {
        if (!live) return;
        setFailed(false);
        setLoaded({ lang, text });
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [project, lang, attempt]);

  useEffect(() => {
    if (!user) return;
    let live = true;
    projectsService
      .getCompletions()
      .then((done) => {
        if (live) {
          setFinished(done.some((c) => c.language === project.language && c.slug === project.slug));
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [user, project]);
  useEffect(() => () => setRunWait(testsRunner, null), [testsRunner]);

  const retry = () => {
    setFailed(false);
    setAttempt((n) => n + 1);
  };

  const siblings = PROJECTS.filter((p) => p.language === project.language);
  const index = siblings.indexOf(project);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const meta = courseMeta(project.language);
  const shownLang = loaded?.lang ?? lang;
  const { title } = localizeProject(project, shownLang);
  const sections = loaded === null ? null : splitProjectText(loaded.text);

  // The general chat, which is told the page is this project; an open panel stays as it is
  const askTutor = tutor?.enabled
    ? () => {
        if (!tutor.open) tutor.toggle();
      }
    : undefined;
  const run = () => {
    setResults(null);
    execute(code, project.language);
  };
  const passed = (ok: boolean) => {
    if (!ok || !user) return;
    setFinished(true);
    gamification.refresh();
  };

  const runTests = async () => {
    if (testing || isRunning) return;
    setTesting(true);
    setTestsError(null);
    try {
      const verdict = await withRunWait(
        testsRunner,
        (runId) => projectsService.runTests(project.language, project.slug, code, shownLang, runId),
        () => void runTestsRef.current(),
      );
      setResults(verdict);
      passed(verdict.status === 'passed');
    } catch (err) {
      setTestsError(err instanceof Error ? err.message : t('common.somethingWrong'));
    } finally {
      setTesting(false);
    }
  };
  useEffect(() => {
    runTestsRef.current = runTests;
  });
  const passLine = (
    <p className="text-[13px] font-semibold text-[var(--success)]">
      {user
        ? t('projects.passedXp', { xp: PROJECT_XP[project.difficulty] })
        : t('projects.passedGuest')}
    </p>
  );

  return (
    <DevModeWindow
      on={devMode}
      tutor={tutor}
      className={`${devMode ? 'fixed inset-y-0 left-0 z-[60] @container bg-[var(--page-bg)]' : 'h-screen bg-transparent'} flex flex-col text-[var(--text)] overflow-hidden`}
    >
      {!devMode && (
        <Topbar
          breadcrumb={{
            course: t('projects.setTitle', { language: courseLabel(project.language, t) }),
            lesson: title,
            courseHref: `/projects/${project.language}`,
          }}
        />
      )}

      <PanelTabs
        className={`@2xl:hidden bg-[var(--glass)] ${nav ? 'pl-2' : ''}`}
        fill
        lead={nav}
        after={contentsButton}
        tabs={[
          { key: 'project' as const, label: t('projects.tabProject') },
          { key: 'workspace' as const, label: t('lesson.tabCode') },
        ]}
        active={activeTab}
        onSelect={setActiveTab}
      />

      <div className="flex flex-1 overflow-hidden">
        <div ref={bandRef} className="flex w-full overflow-hidden">
          <div
            style={{ '--split': `${hSplitShown.size}%` } as CSSProperties}
            className={`${activeTab === 'project' ? 'flex' : 'hidden'} @2xl:flex w-full @2xl:w-[var(--split)] @2xl:flex-none min-w-0 flex-col bg-[var(--panel-bg)]`}
          >
            {/* Its bar, as a lesson's: the contents button at its far right, and
                with no topbar in dev mode the sidebar's button before it */}
            <PanelTabs
              className="hidden @2xl:flex shrink-0 px-3"
              tabs={[{ key: 'project' as const, label: t('projects.tabProject') }]}
              active="project"
              onSelect={() => {}}
              lead={nav}
              after={contentsButton}
            />
            <div className="flex-1 min-h-0 overflow-y-auto">
              <div className="px-9 py-8">
                <LessonHeading
                  title={title}
                  position={t('projects.nOfM', { n: index + 1, total: siblings.length })}
                  badge={
                    finished && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-[1px] bg-[var(--success)]/15 text-[var(--success)]">
                        {t('projects.finishedTag')}
                      </span>
                    )
                  }
                  difficulty={project.difficulty}
                  difficultyLabel={t(`algoList.filters.${project.difficulty}`)}
                />

                {startHere && (
                  <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--text2)]">
                    {t('projects.startedInOther')}
                    <button
                      type="button"
                      onClick={startHere}
                      className="font-semibold text-[var(--accent)] hover:underline"
                    >
                      {t('projects.startHere')}
                    </button>
                  </p>
                )}

                {failed ? (
                  <LoadError text={t('projects.textFailed')} onRetry={retry} />
                ) : sections === null ? (
                  <LoadingSpinner />
                ) : (
                  <EndInputContext.Provider value>
                    <div className="lesson-body">
                      <MarkdownRenderer content={sections.intro} />
                    </div>
                    <Steps project={project} sections={sections.steps} />
                  </EndInputContext.Provider>
                )}

                <div className="flex gap-3 mt-10 pb-4">
                  <button
                    onClick={() =>
                      prev && confirmLeave() && navigate(`/projects/${prev.language}/${prev.slug}`)
                    }
                    disabled={!prev}
                    className="btn btn-secondary"
                  >
                    {t('projects.previous')}
                  </button>
                  <button
                    onClick={() =>
                      next && confirmLeave() && navigate(`/projects/${next.language}/${next.slug}`)
                    }
                    disabled={!next}
                    className="btn btn-primary"
                  >
                    {t('projects.next')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <ResizeHandle
            axis="x"
            className="hidden @2xl:block"
            onPointerDown={hSplitShown.onPointerDown}
            dragging={hSplitShown.dragging}
          />

          <div
            className={`${activeTab === 'workspace' ? 'flex' : 'hidden'} @2xl:flex flex-1 min-w-0 flex-col bg-[var(--panel-bg)] overflow-hidden`}
          >
            {project.language === 'linux' ? (
              // A sign-in or sign-out (here or in another tab) starts the
              // terminal again as the new owner: the server keys the session
              // by who started it, and keeps the files of a student only
              <ProjectTerminal
                key={`${user?.id ?? 'guest'}/${lang}`}
                slug={project.slug}
                lang={lang}
                signedIn={!!user}
                onCommandRun={notifyRunComplete}
                onChecked={passed}
                passLine={passLine}
                onAskTutor={askTutor}
                trailing={devBell}
              />
            ) : (
              <>
                <div className="flex items-center justify-between px-4 py-2.5 bg-[rgba(30,30,40,0.3)] border-b border-[var(--border)]">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text2)]">
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ background: meta.color }}
                    />
                    {meta.langLabel}
                  </div>
                  <div className="flex items-center gap-2">
                    {devMode && (
                      <button
                        type="button"
                        data-track="dev-mode-reset"
                        onClick={() => {
                          devHSplit.reset();
                          devVSplit.reset();
                        }}
                        aria-label={t('lesson.devModeReset')}
                        title={t('lesson.devModeReset')}
                        className="w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
                      >
                        <LayoutPanelLeft size={14} aria-hidden="true" />
                      </button>
                    )}
                    <CodeActions
                      signedIn={!!user}
                      saved={projectCode.saved}
                      saveError={projectCode.saveError}
                      onAskTutor={askTutor}
                      onDemo={() => setDemoOpen(true)}
                      onSave={projectCode.save}
                      onReset={() => projectCode.change('')}
                    />
                    {devBell}
                  </div>
                </div>
                {projectCode.loadFailed && (
                  <div
                    role="alert"
                    className="shrink-0 flex items-center gap-3 px-4 py-2 border-b border-[var(--border)] bg-[var(--glass)] text-[12px] text-[var(--error)]"
                  >
                    <span className="flex-1 min-w-0">{t('projects.codeLoadFailed')}</span>
                    <button
                      type="button"
                      onClick={projectCode.retryLoad}
                      className="shrink-0 px-3 py-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-transparent text-[var(--text)] font-semibold hover:bg-[var(--surface)] transition cursor-pointer"
                    >
                      {t('lesson.savedCodeRetry')}
                    </button>
                  </div>
                )}
                <div ref={workspaceRef} className="flex-1 min-h-0 flex flex-col">
                  <div
                    className="shrink-0 overflow-auto bg-[rgba(13,17,23,0.3)] max-h-[60%] @2xl:max-h-none @2xl:h-[var(--vsplit)]"
                    style={{ '--vsplit': `${vSplitShown.size}%` } as CSSProperties}
                  >
                    <CodeEditor
                      value={code}
                      onChange={projectCode.change}
                      language={project.language}
                      fontSize="16px"
                      onRun={run}
                    />
                  </div>
                  <ResizeHandle
                    axis="y"
                    className="hidden @2xl:block"
                    onPointerDown={vSplitShown.onPointerDown}
                    dragging={vSplitShown.dragging}
                  />
                  {/* In dev mode the output sits low, so Run and Run Tests stand
                      one above the other beside it, as on a lesson */}
                  <div
                    className={`flex-1 min-h-0 p-3 border-t border-[var(--border)] bg-[var(--glass)] flex ${devMode ? 'flex-row gap-3' : 'flex-col'}`}
                  >
                    <div
                      className={`flex gap-2 ${devMode ? 'flex-col items-stretch shrink-0 max-w-[160px]' : 'mb-3 items-center flex-wrap'}`}
                    >
                      <RunButton onClick={run} isRunning={isRunning} onStop={stop} />
                      <button
                        onClick={runTests}
                        disabled={testing || isRunning}
                        className="px-4 py-1.5 rounded-full bg-[var(--btn-bg)] text-[var(--text)] font-semibold text-[13px] hover:bg-[var(--btn-bg-hover)] disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
                      >
                        {testing ? t('tests.running') : t('tests.run')}
                      </button>
                      {results && (
                        <button
                          onClick={() => setResults(null)}
                          className="ml-auto text-[12px] font-semibold text-[var(--text2)] hover:text-[var(--accent)] bg-transparent border-none cursor-pointer"
                        >
                          {t('projects.showOutput')}
                        </button>
                      )}
                      {testsError && (
                        <span className="text-[12px] font-semibold text-[var(--error)]">
                          {testsError}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 min-h-0 flex flex-col">
                      {results ? (
                        <div className="flex-1 min-h-0 overflow-y-auto">
                          <ResultPanel results={results} showRuntime={false} next={passLine} />
                        </div>
                      ) : (
                        <CodeOutput
                          output={output}
                          isRunning={isRunning}
                          onInput={sendInput}
                          onEndInput={endInput}
                          inputEnded={inputEnded}
                          fillHeight
                        />
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <AchievementToast
        title={t('lesson.badgeEarned', { label: gamification.newBadge?.label ?? '' })}
        visible={!!gamification.newBadge}
        badge={gamification.newBadge ?? undefined}
        onClose={gamification.dismissNewBadge}
      />
      {demoOpen && (
        <ProjectDemo
          language={project.language}
          slug={project.slug}
          lang={lang}
          onClose={closeDemo}
        />
      )}
      {contentsOpen && (
        <ProjectContents
          language={project.language}
          current={project.slug}
          onClose={() => setContentsOpen(false)}
        />
      )}
    </DevModeWindow>
  );
}

// A Linux project's sandbox: a signed-in student's starts where they left it
// (the server keeps its files after every command, apart for each language),
// a guest's from the project's files in `lang`. Reset starts it over from
// those, after asking a student, whose kept files in that language it forgets. Run Tests checks what the session left behind
// against the project's checks.
function ProjectTerminal({
  slug,
  lang,
  signedIn,
  onCommandRun,
  onChecked,
  passLine,
  onAskTutor,
  trailing,
}: {
  slug: string;
  lang: 'en' | 'ro';
  signedIn: boolean;
  onCommandRun: (exitCode: number | undefined) => void;
  onChecked: (passed: boolean) => void;
  passLine: ReactNode;
  onAskTutor?: () => void;
  trailing?: ReactNode;
}) {
  const { t } = useTranslation();
  // A command counts for the guest's sign-up nudge like a lesson's, as one that went well
  const commandRun = useCallback(() => onCommandRun(0), [onCommandRun]);
  const terminal = useTerminalSession('linux', slug, commandRun, 'project', lang);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<TerminalTestResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const check = async () => {
    if (!terminal.sessionId || checking) return;
    setChecking(true);
    setError(null);
    try {
      const session = terminal.sessionId;
      // After a save or a command still on its way, so the judge reads the
      // files they leave
      const verdict = await terminal.inTurn(() => projectsService.checkTerminal(session, slug));
      setResult(verdict);
      onChecked(verdict.status === 'passed');
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.somethingWrong'));
    } finally {
      setChecking(false);
    }
  };

  return (
    <TerminalPanel
      lines={terminal.lines}
      cwd={terminal.cwd}
      filePanel={{
        files: terminal.files,
        sessionId: terminal.sessionId,
        onRead: terminal.readFile,
        onSave: terminal.saveFile,
        onEdit: terminal.keepAlive,
      }}
      isReady={terminal.isReady}
      isExecuting={terminal.isExecuting}
      onExecute={terminal.execute}
      onReset={() => {
        if (signedIn && !window.confirm(t('projects.confirmTerminalReset'))) return;
        setResult(null);
        setError(null);
        terminal.reset();
      }}
      hasTests
      isChecking={checking}
      onRunTests={check}
      testResult={result}
      onCloseTests={() => setResult(null)}
      nextAfterPass={passLine}
      testsError={error}
      onAskTutor={onAskTutor}
      trailing={trailing}
    />
  );
}

// The ⋯ menu over a code project's editor, a lesson's without Show Solution:
// the whole program is the project, so its solution stays on the server. The
// demo runs it there, for the student to see what they'll build.
function CodeActions({
  signedIn,
  saved,
  saveError,
  onAskTutor,
  onDemo,
  onSave,
  onReset,
}: {
  signedIn: boolean;
  saved: boolean;
  saveError: string | null;
  onAskTutor?: () => void;
  onDemo: () => void;
  onSave: () => void;
  onReset: () => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const item =
    'w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none';
  const pick = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <div className="flex items-center gap-2">
      {saved && (
        <span className="text-[var(--success)] text-[12px] font-semibold animate-pulse">
          {t('lesson.codeSaved')}
        </span>
      )}
      {saveError && (
        <span role="alert" className="text-[var(--error)] text-[12px] font-semibold">
          {saveError}
        </span>
      )}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={t('lesson.actions')}
          className="w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
        >
          <span className="text-[16px] leading-none">⋯</span>
        </button>
        {open && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-52 bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius)] shadow-[0_8px_32px_#0008] overflow-hidden z-50 fade-in-up"
          >
            {onAskTutor && (
              <button
                role="menuitem"
                data-track="ask-tutor"
                onClick={pick(onAskTutor)}
                className={item}
              >
                <TutorFace size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t('lesson.askTutor')}
              </button>
            )}
            <button
              role="menuitem"
              data-track="project-demo"
              onClick={pick(onDemo)}
              className={item}
            >
              <MonitorPlay size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
              {t('projects.demo.open')}
            </button>
            {signedIn && (
              <button role="menuitem" onClick={pick(onSave)} className={item}>
                <Save size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                {t('lesson.save')}
              </button>
            )}
            <button
              role="menuitem"
              onClick={pick(() => {
                if (window.confirm(t('projects.confirmReset'))) onReset();
              })}
              className={item}
            >
              <RotateCcw size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
              {t('lesson.reset')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
