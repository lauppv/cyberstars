import { useCallback, useMemo, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { RotateCcw } from 'lucide-react';
import type { BookDemo as Demo } from '@cyberstars/shared/books';
import { WEB_PREVIEW_PATH } from '@cyberstars/shared/webFiles';
import { CodeEditor } from '../code/CodeEditor';
import { usePreviewFrame } from '../web/usePreviewFrame';

// A live example as the book's site has it: the HTML and the CSS in tabs, which
// the reader may change and put back with Reset, and the page they make,
// drawn again as they type in the same sandboxed frame as a lesson's preview
// cell, with the book's pictures. The frame is as wide as the text and may be
// made narrower by its corner, as the book asks the reader to try.

type Tab = 'html' | 'css';
const TABS: readonly Tab[] = ['html', 'css'];

// The page the site's demo draws: its CSS in a <style>, then its HTML
const pageOf = (html: string, css: string) => `<style>${css}</style>\n${html}`;

export function BookDemo({ demo, book }: { demo: Demo; book: string }) {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>(demo.tab ?? 'html');
  const [code, setCode] = useState({ html: demo.html, css: demo.css });
  const changed = code.html !== demo.html || code.css !== demo.css;
  const page = useMemo(() => pageOf(code.html, code.css), [code]);
  const fileUrl = useCallback((path: string) => `/books/${book}/${path}`, [book]);
  const { frame, note, frameRef } = usePreviewFrame(page, fileUrl);

  // The arrow keys move between the tabs, as a tab list's do
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : TABS.length - 1;
    const next = TABS[(TABS.indexOf(tab) + step) % TABS.length];
    setTab(next);
    e.currentTarget.querySelector<HTMLElement>(`[data-tab="${next}"]`)?.focus();
  };

  return (
    <>
      <div className="book-demo-bar">
        <div
          role="tablist"
          aria-label={t('books.demo.code')}
          onKeyDown={onTabKey}
          className="book-demo-tabs"
        >
          {TABS.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              tabIndex={tab === name ? 0 : -1}
              data-tab={name}
              onClick={() => setTab(name)}
              className="book-demo-tab"
            >
              {t(`books.demo.${name}`)}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setCode({ html: demo.html, css: demo.css })}
          disabled={!changed}
          aria-label={t('books.demo.reset')}
          title={t('books.demo.reset')}
          className="book-demo-reset"
        >
          <RotateCcw size={14} aria-hidden="true" />
        </button>
      </div>
      <div role="tabpanel" aria-label={t(`books.demo.${tab}`)} className="book-demo-code">
        <CodeEditor
          key={tab}
          value={code[tab]}
          onChange={(next) => setCode((was) => ({ ...was, [tab]: next }))}
          language={tab}
          minHeight="0"
          fontSize="13px"
        />
      </div>
      <div className="book-demo-page">
        {frame && (
          <iframe
            key={frame.id}
            ref={frameRef}
            src={WEB_PREVIEW_PATH}
            // No allow-same-origin, as a lesson's preview
            sandbox="allow-scripts allow-forms allow-modals"
            title={t('books.demo.page')}
            className="book-demo-frame"
          />
        )}
        {note && (
          <p role="status" className="book-demo-note">
            {note}
          </p>
        )}
      </div>
    </>
  );
}
