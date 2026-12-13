import { useState, useCallback, useRef, useEffect, useId } from 'react';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import {
  createTerminalSession,
  createProjectTerminalSession,
  execTerminalCommand,
  destroyTerminalSession,
} from '../services/terminalService';
import {
  MAX_KEPT_FILES_BYTES,
  type GitRepoView,
  type TerminalExecResult,
} from '@cyberstars/shared/terminal';
import { setRunWait, withRunWait } from './useRunWait';

export interface TerminalLine {
  type: 'input' | 'output' | 'system';
  text: string;
  prompt?: string;
}

// A lesson's sandbox, or with `kind` 'project' the Linux project `lessonSlug`
// names, in the language `shownIn` gives (the one the page shows the project
// in) or else the site's. Another language starts another session, with that
// language's files; the other one's kept files stay for when it comes back.
export function useTerminalSession(
  courseKey: string,
  lessonSlug: string,
  onCommandRun?: () => void,
  kind: 'lesson' | 'project' = 'lesson',
  shownIn?: 'en' | 'ro',
) {
  const { i18n } = useTranslation();
  const lang = shownIn ?? (i18n.language === 'ro' ? 'ro' : 'en');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [cwd, setCwd] = useState('/home/student');
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  // A Git lesson's repository, as the last answer drew it
  const [repo, setRepo] = useState<GitRepoView | undefined>(undefined);
  const sessionRef = useRef<string | null>(null);
  const onCommandRunRef = useRef(onCommandRun);
  // The terminal's entry in the notice about a command waiting for a sandbox,
  // and the latest execute, which its Try again calls
  const runner = useId();
  const executeRef = useRef<(command: string) => Promise<void>>(async () => {});
  useEffect(() => {
    onCommandRunRef.current = onCommandRun;
  }, [onCommandRun]);

  // Whether the last command's files couldn't be kept, so the note comes once
  const notKeptRef = useRef<TerminalExecResult['notKept']>(undefined);

  // `fresh`: a project starts over from its own files (Reset)
  const init = useCallback(
    async (fresh = false) => {
      if (!courseKey || !lessonSlug) return;
      setIsReady(false);
      setLines([]);
      setRepo(undefined);
      notKeptRef.current = undefined;
      try {
        const info =
          kind === 'project'
            ? await createProjectTerminalSession(lessonSlug, lang, fresh)
            : await createTerminalSession(courseKey, lessonSlug, lang);
        setSessionId(info.sessionId);
        sessionRef.current = info.sessionId;
        setCwd(info.cwd);
        setRepo(info.repo);
        if (info.intro) {
          setLines([{ type: 'system', text: info.intro }]);
        }
        setIsReady(true);
      } catch (e: unknown) {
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
    [courseKey, lessonSlug, lang, kind],
  );

  useEffect(() => {
    if (!courseKey || !lessonSlug) return;
    init();
    return () => {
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
      // so it can't draw over the new one's terminal and repository
      const left = () => session !== sessionRef.current;
      try {
        const result = await withRunWait(
          runner,
          (runId) => execTerminalCommand(session, command, runId),
          () => void executeRef.current(command),
        );
        if (left()) return;
        if (result.output) {
          setLines((prev) => [...prev, { type: 'output', text: result.output }]);
        }
        if (result.notKept && result.notKept !== notKeptRef.current) {
          const text = i18next.t(`terminal.notKept.${result.notKept}`, {
            size: MAX_KEPT_FILES_BYTES / 1024,
          });
          setLines((prev) => [...prev, { type: 'system', text }]);
        }
        notKeptRef.current = result.notKept;
        setCwd(result.cwd);
        if (result.repo) setRepo(result.repo);
        onCommandRunRef.current?.();
      } catch (e: unknown) {
        if (left()) return;
        setLines((prev) => [
          ...prev,
          {
            type: 'output',
            text: e instanceof Error ? e.message : i18next.t('common.somethingWrong'),
          },
        ]);
      } finally {
        setIsExecuting(false);
      }
    },
    [isExecuting, cwd, runner],
  );
  useEffect(() => {
    executeRef.current = execute;
  }, [execute]);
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
    repo,
  };
}
