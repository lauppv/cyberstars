import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { assetPaths } from '@cyberstars/shared/webFiles';
import { buildPreviewPage, type PreviewPage } from './previewDocument';
import { PREVIEW_SOURCE } from './previewPrelude';
import { loadImage } from './useWebPreview';

// A small page drawn on its own in the preview frame (web-preview.html), as a
// lesson's preview cell and a book's live example draw theirs: drawn again a
// moment after its code stops changing, its pictures, videos and sounds loaded
// from where `fileUrl` says, and told how tall it is and what a click on a
// link or a sent form would have done, since it has nowhere to go.

// How long the code stays still before the page follows it, in ms
const SETTLE_MS = 300;
// The frame's height before its page says how tall it is, and its bounds
const START_HEIGHT = 80;
const MIN_HEIGHT = 32;
// A page as tall as its frame (min-height: 100vh) would grow it for ever
const MAX_HEIGHT = 600;
const LOOP_LIMIT_MS = 2000;
const DOCTYPE = /^\s*<!doctype\s/i;

export interface PreviewFrame {
  // Changes with each drawing, as the iframe's key, so each one starts fresh
  id: number;
  page: PreviewPage;
}

export function usePreviewFrame(
  page: string,
  // Where a file the page names is fetched from, or null to show none; keep
  // it the same function from render to render, or the page is drawn again
  fileUrl: ((path: string) => string) | null,
) {
  const { t } = useTranslation();
  const [frame, setFrame] = useState<PreviewFrame | null>(null);
  const [height, setHeight] = useState(START_HEIGHT);
  const [note, setNote] = useState<string | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const draw = async () => {
      const images: Record<string, string> = {};
      if (fileUrl) {
        await Promise.all(
          assetPaths(page).map(async (path) => {
            const data = await loadImage(fileUrl(path));
            if (data) images[path] = data;
          }),
        );
      }
      if (cancelled) return;
      setNote(null);
      setFrame({
        id: nextId.current++,
        page: buildPreviewPage({
          // A page without a doctype would draw in quirks mode, unlike the
          // student's own, and its <html> would never be shorter than the frame
          files: [
            { path: 'index.html', content: DOCTYPE.test(page) ? page : `<!DOCTYPE html>\n${page}` },
          ],
          page: 'index.html',
          images,
          prelude: {
            parentOrigin: window.location.origin,
            storage: {},
            loopMessage: t('web.console.loopStopped', { line: '{line}', file: '{file}' }),
            loopLimitMs: LOOP_LIMIT_MS,
            evalMessage: t('web.console.evalBlocked'),
          },
        }),
      });
    };
    // The first drawing doesn't wait
    const timer = setTimeout(() => void draw(), nextId.current === 0 ? 0 : SETTLE_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [page, t, fileUrl]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const win = frameRef.current?.contentWindow;
      if (!win || event.source !== win) return;
      const data = event.data as {
        source?: unknown;
        type?: unknown;
        height?: unknown;
        path?: unknown;
        href?: unknown;
        fields?: unknown;
      } | null;
      if (!data || data.source !== PREVIEW_SOURCE) return;
      if (data.type === 'runtime' && frame) {
        win.postMessage(
          { type: 'cyberstars-render', html: frame.page.html, scripts: frame.page.scripts },
          '*',
        );
      } else if (data.type === 'height' && typeof data.height === 'number') {
        setHeight(Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, data.height)));
      } else if (data.type === 'navigate' && typeof data.path === 'string') {
        setNote(t('web.cell.otherPage', { page: data.path }));
      } else if (data.type === 'outsideLink' && typeof data.href === 'string') {
        setNote(t('web.console.outsideLink', { href: data.href }));
      } else if (data.type === 'formSent' && typeof data.fields === 'string') {
        setNote(t('web.console.formSent', { fields: data.fields }));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [frame, t]);

  return { frame, height, note, frameRef };
}
