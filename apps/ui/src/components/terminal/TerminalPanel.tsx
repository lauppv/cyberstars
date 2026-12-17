import { useState, useRef, useEffect, useCallback, useId, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, RotateCcw } from 'lucide-react';
import type { TerminalLine } from '../../hooks/useTerminalSession';
import type {
  GitRepoView,
  TerminalFilesView,
  TerminalTestResult,
} from '@cyberstars/shared/terminal';
import { TerminalTestResults } from './TerminalTestResults';
import { TutorFace } from '../tutor/TutorFace';
import { RepoPanel } from './git/RepoPanel';
import { FilePanel, type OpenFileState } from './files/FilePanel';
import type { ReadFile, SaveFile } from './files/useOpenFile';
import { confirmLeave } from './files/leaveGuard';
import { useResizeSplit } from '../../hooks/useResizeSplit';

interface Props {
  lines: TerminalLine[];
  cwd: string;
  isReady: boolean;
  isExecuting: boolean;
  onExecute: (cmd: string) => void;
  onReset: () => void;
  lessonCompleted?: boolean;
  hasSolution?: boolean;
  onShowSolution?: () => void;
  hasTests?: boolean;
  isChecking?: boolean;
  onRunTests?: () => void;
  testResult?: TerminalTestResult | null;
  onCloseTests?: () => void;
  nextAfterPass?: ReactNode;
  testsError?: string | null;
  onAskTutor?: () => void;
  // Last on the right of the bar, after the ⋯ menu (dev mode's bell)
  trailing?: ReactNode;
  // A Git lesson's repository, drawn above the terminal
  repo?: GitRepoView;
  // The bar's name (Terminal) and where the repository's fold is kept, for a
  // playground in the lesson's text
  label?: string;
  repoFoldKey?: string;
  // Sized by what it holds, up to 90% of the window, and only then scrolled
  // (a playground without files), instead of filling its parent
  fit?: boolean;
  // The file panel's name to the leave guard, so the one who closes it can
  // ask about its unsaved changes (a playground); its own one when not given
  guard?: string;
  // The file panel's files and how to open and save one, when the session
  // has a file panel (#700)
  filePanel?: {
    files: TerminalFilesView | undefined;
    sessionId: string | null;
    onRead: ReadFile;
    onSave: SaveFile;
    // Called as the student types, to keep the session alive
    onEdit?: () => void;
    // Told which file is open in the panel, for the tutor
    onOpenChange?: (open: OpenFileState | null) => void;
  };
}

export function TerminalPanel({
  lines,
  cwd,
  isReady,
  isExecuting,
  onExecute,
  onReset,
  lessonCompleted,
  hasSolution,
  onShowSolution,
  hasTests,
  isChecking,
  onRunTests,
  testResult,
  onCloseTests,
  nextAfterPass,
  testsError,
  onAskTutor,
  trailing,
  repo,
  label,
  repoFoldKey,
  fit = false,
  guard,
  filePanel,
}: Props) {
  const { t } = useTranslation();
  const ownGuard = useId();
  const guardKey = guard ?? ownGuard;
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // The file panel and the terminal share what the repository leaves, split
  // by a divider, the height kept on the device
  const splitRef = useRef<HTMLDivElement>(null);
  const filesSplit = useResizeSplit({
    axis: 'y',
    initial: 45,
    min: 15,
    max: 80,
    containerRef: splitRef,
    storageKey: 'cyberstars.terminalFiles.split',
  });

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

  // Whether the student is reading the end of the output: a terminal that was
  // there stays there when the window, or the column it sits in, changes size
  const atEndRef = useRef(true);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      atEndRef.current = true;
    }
  }, [lines]);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const onScroll = () => {
      atEndRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 4;
    };
    const keepEnd = () => {
      if (atEndRef.current) el.scrollTop = el.scrollHeight;
    };
    // Its own size, and its lines' height as they wrap again on a new width.
    // The browser doesn't move the scroll for the lines (no scroll anchoring),
    // so a scroll is the student's, or the end coming closer
    const observer = new ResizeObserver(keepEnd);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', onScroll);
    };
  }, [lines]);

  useEffect(() => {
    if (isReady && !isExecuting && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isReady, isExecuting, lines]);

  const handleSubmitCmd = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const cmd = input.trim();
      if (!cmd || isExecuting) return;
      setHistory((h) => [...h, cmd]);
      setHistoryIdx(-1);
      setInput('');
      onExecute(cmd);
    },
    [input, isExecuting, onExecute],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const newIdx = historyIdx < history.length - 1 ? historyIdx + 1 : historyIdx;
        setHistoryIdx(newIdx);
        setInput(history[history.length - 1 - newIdx] ?? '');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const newIdx = historyIdx > 0 ? historyIdx - 1 : -1;
        setHistoryIdx(newIdx);
        setInput(newIdx === -1 ? '' : (history[history.length - 1 - newIdx] ?? ''));
      }
    },
    [history, historyIdx],
  );

  // One list of files, not two: the file panel's, when it is there and the
  // repository is in the folder it lists
  const repoInFiles =
    filePanel?.files?.kind === 'files' && repo?.kind === 'repo' && repo.root !== undefined
      ? repo
      : undefined;

  const prompt = `student@sandbox:${cwd.replace('/home/student', '~')}$`;

  return (
    <div className={`flex flex-col ${fit ? 'max-h-[90vh]' : 'h-full'}`}>
      <div className="flex items-center justify-between px-4 py-2.5 bg-[rgba(30,30,40,0.3)] border-b border-[var(--border)]">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text2)]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#FCC624]" />
          {label ?? t('terminal.label')}
        </div>
        <div className="flex items-center gap-2">
          {lessonCompleted && (
            <span className="text-[12px] font-semibold text-[var(--success)]">
              {t('lesson.completed')}
            </span>
          )}
          {testsError && (
            <span className="text-[var(--error)] text-[12px] font-semibold">{testsError}</span>
          )}
          {hasTests && onRunTests && (
            <button
              onClick={onRunTests}
              disabled={isChecking || !isReady}
              className="px-3 py-1.5 rounded-full bg-[var(--btn-bg)] text-[var(--text)] font-semibold text-[12px] flex items-center gap-1.5 hover:bg-[var(--btn-bg-hover)] disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {isChecking ? (
                <>
                  <span className="inline-block w-3 h-3 border-2 border-[var(--text)] border-t-transparent rounded-full animate-spin" />
                  {t('tests.running')}
                </>
              ) : (
                t('tests.run')
              )}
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
                className="absolute right-0 mt-2 w-52 bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius)] shadow-[0_8px_32px_#0008] overflow-hidden z-50 fade-in-up"
              >
                {onAskTutor && (
                  <button
                    role="menuitem"
                    data-track="ask-tutor"
                    onClick={() => {
                      setMenuOpen(false);
                      onAskTutor();
                    }}
                    className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
                  >
                    <TutorFace size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                    {t('lesson.askTutor')}
                  </button>
                )}
                {hasSolution && onShowSolution && (
                  <button
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onShowSolution();
                    }}
                    className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
                  >
                    <Eye size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                    {t('lesson.showSolution')}
                  </button>
                )}
                <button
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    // A new session: this file panel's unsaved changes go
                    if (!confirmLeave(guardKey)) return;
                    onReset();
                  }}
                  className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none"
                >
                  <RotateCcw size={16} strokeWidth={1.75} className="text-[var(--text3)]" />
                  {t('lesson.reset')}
                </button>
              </div>
            )}
          </div>
          {trailing}
        </div>
      </div>

      {repo && !repoInFiles && <RepoPanel repo={repo} foldKey={repoFoldKey} fit={fit} />}
      <div
        ref={splitRef}
        className={`${fit ? 'flex-auto min-h-[10rem]' : 'flex-1 min-h-0'} flex flex-col`}
      >
        {filePanel?.files && (
          <FilePanel
            key={filePanel.sessionId}
            files={filePanel.files}
            repo={repoInFiles}
            onRead={filePanel.onRead}
            onSave={filePanel.onSave}
            onEdit={filePanel.onEdit}
            onOpenChange={filePanel.onOpenChange}
            split={filesSplit}
            guard={guardKey}
          />
        )}

        <div
          ref={scrollRef}
          // Beside the files the terminal keeps room for its prompt
          className={`${fit ? 'flex-auto' : 'flex-1'} ${filePanel?.files ? 'min-h-[6rem]' : 'min-h-0'} overflow-y-auto [overflow-anchor:none] p-4 font-mono text-[13px] leading-[1.6] bg-[rgba(13,17,23,0.3)]`}
          // A click that ends a mouse selection keeps it, so Ctrl+C can copy it
          onClick={() => {
            if (window.getSelection()?.toString()) return;
            inputRef.current?.focus();
          }}
        >
          {lines.map((line, i) => (
            <div key={i} className={lineClass(line.type)}>
              {line.type === 'input' && (
                <span className="text-[#7EE787]">{line.prompt ?? prompt} </span>
              )}
              <span className="whitespace-pre-wrap">{line.text}</span>
            </div>
          ))}

          {/* As in a real shell, the next prompt comes after the command's output */}
          {isReady && !isExecuting && (
            // In a narrow column the input wraps under a long prompt instead of
            // shrinking to nothing
            <form onSubmit={handleSubmitCmd} className="flex flex-wrap items-center">
              <span className="text-[#7EE787] shrink-0">{prompt}&nbsp;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                data-plain
                className="flex-1 min-w-[12ch] bg-transparent border-none outline-none text-[var(--text)] font-mono text-[13px] caret-[var(--accent)]"
                spellCheck={false}
                autoComplete="off"
              />
              <button
                type="submit"
                title={t('terminal.enterToRun')}
                className="shrink-0 ml-2 px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--success)] text-black font-semibold text-[11px] hover:brightness-110 transition cursor-pointer"
              >
                ↵
              </button>
            </form>
          )}

          {isReady && isExecuting && (
            <div role="status" aria-label={t('terminal.running')} className="terminal-wait">
              <span className="inline-block w-3 h-3 border-2 border-[var(--text3)] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {!isReady && (
            <div className="text-[var(--text3)] animate-pulse">{t('terminal.starting')}</div>
          )}
        </div>
      </div>

      {testResult && onCloseTests && (
        <TerminalTestResults results={testResult} onClose={onCloseTests} next={nextAfterPass} />
      )}
    </div>
  );
}

function lineClass(type: TerminalLine['type']): string {
  switch (type) {
    case 'system':
      return 'text-[var(--accent)] mb-2';
    case 'output':
      return 'text-[var(--text)] mb-0.5';
    case 'input':
      return 'text-[var(--text)] mb-0.5';
  }
}
