import { useState, useCallback, useRef, useEffect, useId, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import {
  createTerminalSession,
  createProjectTerminalSession,
  createPlaygroundSession,
  execTerminalCommand,
  destroyTerminalSession,
  readTerminalFile,
  saveTerminalFile,
  touchTerminalSession,
} from '../services/terminalService';
import {
  COMMAND_SECONDS,
  MAX_KEPT_FILES_BYTES,
  type TerminalExecResult,
  type TerminalFileRead,
  type TerminalFileSave,
  type TerminalFilesView,
} from '@cyberstars/shared/terminal';
import { ApiClientError } from '../services/apiClient';
import { setRunWait, withRunWait } from './useRunWait';

// How often typing in the file panel's editor tells the server the session is
// in use: well inside the 15 minutes an idle session is kept
const KEEP_ALIVE_MS = 60_000;

const NO_RUNS: readonly string[] = [];

export interface TerminalLine {
  // `stopped` says why the command above it didn't run to its end
  type: 'input' | 'output' | 'system' | 'stopped';
  text: string;
  prompt?: string;
}

// The terminal as the tutor reads it: the commands, what they printed and why
// one was stopped, without the page's own notes
export function terminalText(lines: TerminalLine[]): string {
  return lines
    .filter((line) => line.type !== 'system')
    .map((line) => (line.type === 'input' ? `$ ${line.text}` : line.text))
    .join('\n');
}

// A lesson's sandbox, or with `kind` 'project' the Linux project `lessonSlug`
// names, in the language `shownIn` gives (the one the page shows the project
// in) or else the site's. Another language starts another session, with that
// language's files; the other one's kept files stay for when it comes back.
// With `kind` 'playground', the lesson's playground `playground` names, the
// same in every language.
export function useTerminalSession(
  courseKey: string,
  lessonSlug: string,
  onCommandRun?: () => void,
  kind: 'lesson' | 'project' | 'playground' = 'lesson',
  shownIn?: 'en' | 'ro',
  playground = '',
) {
  const { i18n } = useTranslation();
  const lang = shownIn ?? (i18n.language === 'ro' ? 'ro' : 'en');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [cwd, setCwd] = useState('/home/student');
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  // The home folder's files, when the session has a file panel (#700)
  const [files, setFiles] = useState<TerminalFilesView | undefined>(undefined);
  // A file panel's save on its way
  const [isSaving, setIsSaving] = useState(false);
  const savingRef = useRef(false);
  // The commands run in this lesson, for its guesses (#702): kept across a
  // Reset or another language, and none for another lesson
  const runsKey = `${kind}:${courseKey}/${lessonSlug}:${playground}`;
  const [ran, setRan] = useState<{ key: string; commands: readonly string[] }>({
    key: runsKey,
    commands: NO_RUNS,
  });
  const runs = useMemo(() => (ran.key === runsKey ? ran.commands : NO_RUNS), [ran, runsKey]);
  // The server takes one command, read or save of a session at a time, so
  // they go in turn: a file opened while a command runs is read after it
  const turnRef = useRef<Promise<unknown>>(Promise.resolve());
  const inTurn = useCallback(<T>(work: () => Promise<T>): Promise<T> => {
    const run = turnRef.current.then(work, work);
    turnRef.current = run.catch(() => {});
    return run;
  }, []);
  const sessionRef = useRef<string | null>(null);
  const onCommandRunRef = useRef(onCommandRun);
  // The terminal's entry in the notice about a command waiting for a sandbox,
  // and the latest execute, which its Try again calls
  const runner = useId();
  const executeRef = useRef<(command: string) => Promise<void>>(async () => {});
  const startRef = useRef(0);
  useEffect(() => {
    onCommandRunRef.current = onCommandRun;
  }, [onCommandRun]);

  // Whether the last command's files couldn't be kept, so the note comes once
  const notKeptRef = useRef<TerminalExecResult['notKept']>(undefined);
  const noteNotKept = useCallback((notKept: TerminalExecResult['notKept']) => {
    if (notKept && notKept !== notKeptRef.current) {
      const text = i18next.t(`terminal.notKept.${notKept}`, { size: MAX_KEPT_FILES_BYTES / 1024 });
      setLines((prev) => [...prev, { type: 'system', text }]);
    }
    notKeptRef.current = notKept;
  }, []);

  // `fresh`: a project starts over from its own files (Reset)
  const init = useCallback(
    async (fresh = false) => {
      if (!courseKey || !lessonSlug) return;
      // Only the newest start may fill the terminal: one started before it
      // (React mounting twice in development, a quick Reset) answers late,
      // with a session nobody holds or the error of one the server closed
      const start = ++startRef.current;
      setIsReady(false);
      setLines([]);
      setFiles(undefined);
      // A new session doesn't wait for what the old one still has on its way
      turnRef.current = Promise.resolve();
      notKeptRef.current = undefined;
      try {
        const info =
          kind === 'project'
            ? await createProjectTerminalSession(lessonSlug, lang, fresh)
            : kind === 'playground'
              ? await createPlaygroundSession(courseKey, lessonSlug, playground)
              : await createTerminalSession(courseKey, lessonSlug, lang);
        if (start !== startRef.current) {
          destroyTerminalSession(info.sessionId).catch(() => {});
          return;
        }
        setSessionId(info.sessionId);
        sessionRef.current = info.sessionId;
        setCwd(info.cwd);
        setFiles(info.files);
        if (info.intro) {
          setLines([{ type: 'system', text: info.intro }]);
        }
        setIsReady(true);
      } catch (e: unknown) {
        if (start !== startRef.current) return;
        setLines([
          {
            type: 'system',
            text: i18next.t('terminal.startFailed', {
              reason: e instanceof Error ? e.message : i18next.t('common.somethingWrong'),
            }),
          },
        ]);
      }
    },
    [courseKey, lessonSlug, lang, kind, playground],
  );

  useEffect(() => {
    if (!courseKey || !lessonSlug) return;
    // Starting the session is what the effect is for: init clears the old one's
    // lines before it asks the server
    init(); // eslint-disable-line react-hooks/set-state-in-effect
    return () => {
      // A start still on its way when the terminal goes closes its session.
      // The count is meant to have moved on: it is not a node
      startRef.current++; // eslint-disable-line react-hooks/exhaustive-deps
      if (sessionRef.current) {
        destroyTerminalSession(sessionRef.current).catch(() => {});
        sessionRef.current = null;
      }
    };
  }, [init, courseKey, lessonSlug]);

  const execute = useCallback(
    async (command: string) => {
      if (!sessionRef.current || isExecuting) return;
      setIsExecuting(true);
      const snap = `student@sandbox:${cwd.replace('/home/student', '~')}$`;
      setLines((prev) => [...prev, { type: 'input', text: command, prompt: snap }]);
      const session = sessionRef.current;
      // An answer for a session left since (another lesson, Reset) is dropped,
      // so it can't draw over the new one's terminal
      const left = () => session !== sessionRef.current;
      try {
        const result = await withRunWait(
          runner,
          (runId) => inTurn(() => execTerminalCommand(session, command, runId)),
          () => void executeRef.current(command),
        );
        if (left()) return;
        if (result.output) {
          setLines((prev) => [...prev, { type: 'output', text: result.output }]);
        }
        if (result.stopped) {
          const text = i18next.t(`terminal.stopped.${result.stopped}`, {
            seconds: COMMAND_SECONDS,
          });
          setLines((prev) => [...prev, { type: 'stopped', text }]);
        }
        noteNotKept(result.notKept);
        setCwd(result.cwd);
        if (result.files) setFiles(result.files);
        setRan((prev) => ({
          key: runsKey,
          commands: [...(prev.key === runsKey ? prev.commands : NO_RUNS), command],
        }));
        onCommandRunRef.current?.();
      } catch (e: unknown) {
        if (left()) return;
        // A playground left idle is closed sooner than a lesson's terminal
        const text =
          kind === 'playground' && e instanceof ApiClientError && e.status === 404
            ? i18next.t('playground.closed')
            : e instanceof Error
              ? e.message
              : i18next.t('common.somethingWrong');
        setLines((prev) => [...prev, { type: 'output', text }]);
      } finally {
        setIsExecuting(false);
      }
    },
    [isExecuting, cwd, runner, noteNotKept, inTurn, runsKey, kind],
  );
  useEffect(() => {
    executeRef.current = execute;
  }, [execute]);

  // A file of the panel's, from the session it is shown for: an answer for a
  // session left since is null, which the panel drops
  const readFile = useCallback(
    async (path: string): Promise<TerminalFileRead | null> => {
      const session = sessionRef.current;
      if (!session) return null;
      const read = await inTurn(() => readTerminalFile(session, path));
      return session === sessionRef.current ? read : null;
    },
    [inTurn],
  );

  // A save answers like a command: the files and whether a project kept its
  // files come with it
  const saveFile = useCallback(
    async (
      path: string,
      content: string,
      expected: string | null,
    ): Promise<TerminalFileSave | null> => {
      const session = sessionRef.current;
      if (!session || savingRef.current) return null;
      savingRef.current = true;
      setIsSaving(true);
      try {
        const result = await inTurn(() => saveTerminalFile(session, path, content, expected));
        if (session !== sessionRef.current) return null;
        if (result.saved) {
          setFiles(result.files);
          noteNotKept(result.notKept);
        }
        return result;
      } finally {
        savingRef.current = false;
        setIsSaving(false);
      }
    },
    [noteNotKept, inTurn],
  );
  // Typing in the file panel's editor reaches the server only on a save, so
  // it says it is in use at most once a minute, or the idle sandbox, with the
  // files the editor is about to save, would go
  const touchedRef = useRef(0);
  const keepAlive = useCallback(() => {
    const session = sessionRef.current;
    const now = Date.now();
    if (!session || now - touchedRef.current < KEEP_ALIVE_MS) return;
    touchedRef.current = now;
    touchTerminalSession(session).catch(() => {});
  }, []);
  useEffect(() => () => setRunWait(runner, null), [runner]);

  const reset = useCallback(async () => {
    if (sessionRef.current) {
      await destroyTerminalSession(sessionRef.current).catch(() => {});
      sessionRef.current = null;
    }
    setSessionId(null);
    await init(true);
  }, [init]);

  return {
    sessionId,
    cwd,
    lines,
    isReady,
    isExecuting,
    execute,
    reset,
    runs,
    files,
    readFile,
    saveFile,
    isSaving,
    inTurn,
    keepAlive,
  };
}
