import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { ProjectLang } from '@cyberstars/shared/projects-ro';
import { CodeOutput } from '../code/CodeOutput';
import { useCodeExecution } from '../../hooks/useCodeExecution';
import * as projectsService from '../../services/projectsService';

// A code project's demo, as freeCodeCamp gives its example projects: the
// finished program, our solution, running on the server (its code never
// reaches the page), for the student to use as its user would. It starts as
// the window opens. Paste the example puts in the input of a visible test at
// once, as a paste would; End input is still the student's to press.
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
  const { output, isRunning, inputEnded, runDemo, sendInput, endInput } = useCodeExecution();
  const [pasteFailed, setPasteFailed] = useState(false);
  const [pasting, setPasting] = useState(false);
  const example = useRef<Promise<string> | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // It runs as soon as the window opens
  useEffect(() => {
    runDemo(language, slug, lang);
  }, [runDemo, language, slug, lang]);

  const startOver = () => {
    setPasteFailed(false);
    runDemo(language, slug, lang);
  };

  const pasteExample = () => {
    setPasteFailed(false);
    setPasting(true);
    example.current ??= projectsService
      .getDemoInput(language, slug, lang)
      .then(({ input }) => input);
    example.current
      .then(
        (input) => sendInput(input.endsWith('\n') ? input : `${input}\n`),
        () => {
          example.current = null;
          setPasteFailed(true);
        },
      )
      .finally(() => setPasting(false));
  };

  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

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
          <p className="m-0 text-[13px] text-[var(--text2)]">{t('projects.demo.intro')}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-track="project-demo-paste"
              onClick={pasteExample}
              disabled={!isRunning || inputEnded || pasting}
              className="btn btn-secondary btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('projects.demo.pasteExample')}
            </button>
            <button
              type="button"
              data-track="project-demo-again"
              onClick={startOver}
              className="btn btn-secondary btn-sm"
            >
              {t('projects.demo.startOver')}
            </button>
          </div>
          {pasteFailed && (
            <p role="alert" className="m-0 text-[12px] font-semibold text-[var(--error)]">
              {t('projects.demo.failed')}
            </p>
          )}
          <div className="flex-1 min-h-0 flex flex-col">
            <CodeOutput
              output={output}
              isRunning={isRunning}
              onInput={sendInput}
              onEndInput={endInput}
              inputEnded={inputEnded}
              fillHeight
            />
          </div>
        </div>
      </div>
    </div>
  );
}
