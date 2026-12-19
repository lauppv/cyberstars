import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { ProjectLang } from '@cyberstars/shared/projects-ro';
import { CodeOutput } from '../code/CodeOutput';
import { useCodeExecution } from '../../hooks/useCodeExecution';
import * as projectsService from '../../services/projectsService';
import { FIRST_PAUSE_MS, TYPE_PAUSE_MS, demoLines } from './demoTyping';

// A code project's demo: the finished program, our solution, run on the
// server (its code never reaches the page). It opens playing the example, the
// input of a visible test typed in a line at a time once the program has gone
// quiet, so a menu's prompts and its answers come in turn; then End input.
// Try it yourself runs it again for the student to type into.
export function ProjectDemo({
  language,
  slug,
  lang,
  onClose,
}: {
  language: string;
  slug: string;
  lang: ProjectLang;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const titleId = useId();
  const run = useCodeExecution();
  const { output, isRunning, started, inputEnded, runDemo, stop, sendInput, endInput } = run;
  // 'example' while the demo types the example, 'free' while the student does
  const [mode, setMode] = useState<'example' | 'free'>('example');
  const [inputFailed, setInputFailed] = useState(false);
  // The example's lines still to type, null when none is being typed
  const queue = useRef<string[] | null>(null);
  const example = useRef<Promise<string> | null>(null);
  // Counts every start, so only the latest one's example, once in, runs: a
  // click on another button, or the window closing, leaves an earlier one be
  const attempt = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Runs the example once its input is in, unless something else started
  // meanwhile or what it returns, the cancel, was called (the window closed)
  const startExample = useCallback(() => {
    const mine = ++attempt.current;
    let cancelled = false;
    queue.current = null;
    example.current ??= projectsService
      .getDemoInput(language, slug, lang)
      .then(({ input }) => input);
    example.current.then(
      (input) => {
        if (cancelled || mine !== attempt.current) return;
        queue.current = demoLines(input);
        runDemo(language, slug, lang);
      },
      () => {
        example.current = null;
        if (!cancelled && mine === attempt.current) setInputFailed(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [language, slug, lang, runDemo]);

  const playExample = () => {
    setMode('example');
    setInputFailed(false);
    startExample();
  };

  const tryIt = () => {
    attempt.current++;
    setMode('free');
    setInputFailed(false);
    queue.current = null;
    runDemo(language, slug, lang);
  };

  const stopDemo = () => {
    attempt.current++;
    queue.current = null;
    stop();
  };

  // It opens playing the example
  useEffect(() => startExample(), [startExample]);

  // Types the next line once the output has been still for a moment: each line
  // typed shows in the output, so the next waits for what it brings
  useEffect(() => {
    if (mode !== 'example' || !started || !isRunning || inputEnded || !queue.current) return;
    const timer = setTimeout(
      () => {
        const lines = queue.current;
        if (!lines) return;
        const line = lines.shift();
        if (line === undefined) {
          queue.current = null;
          endInput();
        } else sendInput(`${line}\n`);
      },
      output === '' ? FIRST_PAUSE_MS : TYPE_PAUSE_MS,
    );
    return () => clearTimeout(timer);
  }, [mode, started, isRunning, inputEnded, output, sendInput, endInput]);

  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const typing = mode === 'example' && isRunning;

  return (
    <div
      className="fixed inset-0 overlay z-[100] flex items-center justify-center p-4"
      onMouseDown={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="w-full max-w-[760px] h-[min(640px,85vh)] flex flex-col bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius-lg)] outline-none"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[var(--border)]">
          <h2 id={titleId} className="m-0 text-base font-bold">
            {t('projects.demo.title')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="w-8 h-8 rounded-full border border-[var(--border)] bg-transparent text-[var(--text3)] flex items-center justify-center cursor-pointer hover:text-[var(--text)] hover:border-[var(--text3)] transition"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col gap-3 px-6 py-4">
          <p className="m-0 text-[13px] text-[var(--text2)]">
            {mode === 'example' ? t('projects.demo.example') : t('projects.demo.yourTurn')}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-track="project-demo-example"
              onClick={playExample}
              className="btn btn-secondary btn-sm"
            >
              {t('projects.demo.playExample')}
            </button>
            <button
              type="button"
              data-track="project-demo-try"
              onClick={tryIt}
              className="btn btn-secondary btn-sm"
            >
              {t('projects.demo.tryIt')}
            </button>
            {isRunning && (
              <button
                type="button"
                onClick={stopDemo}
                className="ml-auto text-[12px] font-semibold text-[var(--text2)] hover:text-[var(--error)] bg-transparent border-none cursor-pointer"
              >
                {t('code.stop')}
              </button>
            )}
          </div>
          {inputFailed && (
            <p role="alert" className="m-0 text-[12px] font-semibold text-[var(--error)]">
              {t('projects.demo.failed')}
            </p>
          )}
          <div className="flex-1 min-h-0 flex flex-col">
            {/* While the demo types, the box takes no typing of the student's */}
            <CodeOutput
              output={output}
              isRunning={isRunning}
              onInput={typing ? undefined : sendInput}
              onEndInput={typing ? undefined : endInput}
              inputEnded={inputEnded}
              fillHeight
            />
          </div>
        </div>
      </div>
    </div>
  );
}
