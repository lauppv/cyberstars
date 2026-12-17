import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { RunLesson } from '@cyberstars/shared/lesson';
import { extensionOf, parseWebFiles } from '@cyberstars/shared/webFiles';
import { MarkdownRenderer } from '../markdown/MarkdownRenderer';
import { EDITABLE_LANGS } from './editableLangs';
import { solutionParts } from './solutionParts';
import { CodeCell } from './CodeCell';
import { CodeEditor } from './CodeEditor';
import { CopyButton } from './CopyButton';
import { RunLessonContext } from './runLesson';

// A block of the solution with a copy button: code in a language the lessons
// run is a cell with Run, any other is coloured and read-only. The button
// copies the cell as the student has changed it, not the solution it started as.
function SolutionCode({ code, lang, name }: { code: string; lang: string; name: string }) {
  // The cell's code, and the solution it started from: a new solution gives a
  // new cell, so an edit of the old one no longer counts
  const edited = useRef({ from: code, text: code });
  return (
    <section>
      {name && (
        <h3 className="m-0 mb-2 text-[13px] font-mono font-semibold text-[var(--text2)]">{name}</h3>
      )}
      <div className="code-copy-host [&>*]:my-0">
        {EDITABLE_LANGS.includes(lang) ? (
          <CodeCell
            key={code}
            initialCode={code}
            language={lang}
            onChange={(next) => (edited.current = { from: code, text: next })}
          />
        ) : (
          // As tall as the copy button needs, so a one-line block holds it
          <div className="border border-[var(--border)] rounded-[var(--radius-sm)] overflow-hidden bg-[rgba(13,17,23,0.3)]">
            <CodeEditor value={code} language={lang} fontSize="13px" minHeight="38px" readOnly />
          </div>
        )}
        <CopyButton text={() => (edited.current.from === code ? edited.current.text : code)} />
      </div>
    </section>
  );
}

export function SolutionModal({
  solution,
  currentCode,
  language,
  runLesson = null,
  web = false,
  onClose,
}: {
  solution: string;
  currentCode?: string;
  language?: string;
  /** The lesson the solution's Run belongs to. */
  runLesson?: RunLesson | null;
  /** A web lesson's solution: the files of a site, each shown read-only */
  web?: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [compare, setCompare] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const canCompare = typeof currentCode === 'string';
  const parts = solutionParts(solution);
  const firstCode = parts.find((part) => 'code' in part);
  const solutionCode = firstCode && 'code' in firstCode ? firstCode.code : solution;
  const userCode = currentCode ?? '';
  const editorLang = language ?? '';

  return (
    <div
      className="fixed inset-0 overlay z-[100] flex items-center justify-center p-4"
      onMouseDown={onClose}
    >
      <div
        className={`w-full ${compare ? 'max-w-[1100px]' : 'max-w-[680px]'} max-h-[85vh] overflow-y-auto bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius-lg)] transition-[max-width] duration-200`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] sticky top-0 bg-[var(--bg2)] z-[1]">
          <div className="text-base font-bold flex items-center gap-2">
            {t('lesson.solutionTitle')}
          </div>
          <div className="flex items-center gap-3">
            {canCompare && (
              <button
                onClick={() => setCompare((v) => !v)}
                aria-pressed={compare}
                className={`text-[12px] px-3 py-1 rounded-[var(--radius-sm)] font-semibold cursor-pointer border transition ${
                  compare
                    ? 'bg-[var(--accent)]/20 border-[var(--border)] text-[var(--accent)]'
                    : 'bg-transparent border-[var(--border)] text-[var(--text3)] hover:text-[var(--text)] hover:border-[var(--text3)]'
                }`}
              >
                {t('lesson.compare')}
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-[var(--border)] bg-transparent text-[var(--text3)] text-base flex items-center justify-center cursor-pointer hover:text-[var(--text)] hover:border-[var(--text3)] transition"
            >
              ×
            </button>
          </div>
        </div>
        {compare && canCompare ? (
          <div className="grid grid-cols-2 gap-0 border-t border-[var(--border)]">
            <div className="border-r border-[var(--border)]">
              <div className="px-4 py-2 section-label border-b border-[var(--border)] bg-[rgba(30,30,40,0.3)]">
                {t('lesson.yourCode')}
              </div>
              <div className="bg-[rgba(13,17,23,0.3)]">
                {userCode.trim().length === 0 ? (
                  <div className="px-4 py-3 text-[13px] italic text-[var(--text3)] font-mono">
                    {t('lesson.yourCodeEmpty')}
                  </div>
                ) : (
                  <CodeEditor value={userCode} language={editorLang} fontSize="13px" readOnly />
                )}
              </div>
            </div>
            <div>
              <div className="px-4 py-2 section-label border-b border-[var(--border)] bg-[rgba(30,30,40,0.3)]">
                {t('lesson.solutionTitle')}
              </div>
              <div className="code-copy-host bg-[rgba(13,17,23,0.3)]">
                <CodeEditor value={solutionCode} language={editorLang} fontSize="13px" readOnly />
                <CopyButton text={() => solutionCode} />
              </div>
            </div>
          </div>
        ) : web ? (
          <div className="px-6 py-4 flex flex-col gap-4">
            {parseWebFiles(solution)
              .filter((file) => !file.image)
              .map((file) => (
                <section key={file.path}>
                  <h3 className="m-0 mb-2 text-[13px] font-mono font-semibold text-[var(--text2)]">
                    {file.path}
                  </h3>
                  <div className="code-copy-host border border-[var(--border)] rounded-[var(--radius-sm)] overflow-hidden bg-[rgba(13,17,23,0.3)]">
                    <CodeEditor
                      value={file.content}
                      language={extensionOf(file.path)}
                      fontSize="13px"
                      readOnly
                    />
                    <CopyButton text={() => file.content} />
                  </div>
                </section>
              ))}
          </div>
        ) : (
          <div className="px-6 py-4 flex flex-col gap-4">
            <RunLessonContext.Provider value={runLesson}>
              {parts.map((part, i) =>
                'code' in part ? (
                  <SolutionCode key={i} {...part} />
                ) : (
                  <div key={i} className="lesson-body">
                    <MarkdownRenderer content={part.text} />
                  </div>
                ),
              )}
            </RunLessonContext.Provider>
          </div>
        )}
      </div>
    </div>
  );
}
