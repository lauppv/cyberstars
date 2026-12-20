import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { WEB_PREVIEW_PATH } from '@cyberstars/shared/webFiles';
import { CodeEditor } from '../code/CodeEditor';
import { CodeZoom } from '../code/CodeZoom';
import { CODE_FONT_DEFAULT } from '../code/codeZoom';
import { parsePreviewCell, PreviewCourseContext, shownPart, wholePage } from './previewCell';
import { assetUrl } from './useWebPreview';
import { usePreviewFrame } from './usePreviewFrame';

// A preview cell of a web lesson's text (```html preview, ```css preview): the
// part of a page the lesson is about, in an editor, and under it the page it
// makes, drawn again a moment after the student stops typing. View shows the
// whole page the part sits in, editable too (previewCell.ts). The page runs
// in the same sandboxed frame as the lesson's site (web-preview.html), on its
// own, with nothing of the student's site but the course's pictures.

interface WebPreviewCellProps {
  source: string;
  // The language of the part shown: html or css
  language: string;
  // ```html preview scroll: the frame keeps a short height and the page
  // scrolls inside it, for a lesson about moving around a page (jump links)
  scroll?: boolean;
}

// A short frame for a page that scrolls inside it
const SCROLL_HEIGHT = 160;

export function WebPreviewCell({ source, language, scroll = false }: WebPreviewCellProps) {
  const { t } = useTranslation();
  const course = useContext(PreviewCourseContext);
  const cell = useMemo(() => parsePreviewCell(source), [source]);
  // The whole page, which both views edit
  const [page, setPage] = useState(() => wholePage(cell, cell.shown));
  const [whole, setWhole] = useState(false);
  // The part shown, as the page has it now; null once an edit in the whole
  // page reached outside it, and the cell keeps to the whole page from then
  const shown = useMemo(() => (cell.hasRest ? shownPart(cell, page) : page), [cell, page]);
  const canSplit = cell.hasRest && shown !== null;
  const showingWhole = whole || !canSplit;

  const fileUrl = useMemo(
    () => (course ? (path: string) => assetUrl(course, path) : null),
    [course],
  );
  const { frame, height, note, frameRef } = usePreviewFrame(page, fileUrl);

  const editShown = (next: string) => setPage(wholePage(cell, next));
  // A size of its own, as every code cell has
  const [fontSize, setFontSize] = useState(CODE_FONT_DEFAULT);

  return (
    <div className="my-4 panel rounded p-3" data-testid="web-preview-cell">
      <CodeEditor
        value={showingWhole ? page : (shown ?? '')}
        onChange={showingWhole ? setPage : editShown}
        language={showingWhole ? 'html' : language}
        minHeight="40px"
        fontSize={`${fontSize}px`}
      />
      <div className="mt-2 flex items-center justify-between gap-2">
        {canSplit && (
          <button
            type="button"
            onClick={() => setWhole((on) => !on)}
            aria-expanded={whole}
            className="btn btn-secondary btn-sm"
          >
            {whole ? t('web.cell.hideRest') : t('web.cell.viewAll')}
          </button>
        )}
        <div className="ml-auto">
          <CodeZoom size={fontSize} onSize={setFontSize} />
        </div>
      </div>
      <div className="mt-2 rounded-[var(--radius-sm)] overflow-hidden border border-[var(--border)] bg-white">
        {frame && (
          <iframe
            key={frame.id}
            ref={frameRef}
            src={WEB_PREVIEW_PATH}
            // No allow-same-origin, as the lesson's own preview
            sandbox="allow-scripts allow-forms allow-modals"
            title={t('web.cell.previewTitle')}
            style={{ height: scroll ? SCROLL_HEIGHT : height }}
            className="w-full border-none block"
          />
        )}
      </div>
      {note && (
        <p role="status" className="mt-2 mb-0 text-[12px] text-[var(--text3)]">
          {note}
        </p>
      )}
    </div>
  );
}
