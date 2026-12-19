import { lazy, Suspense, useContext, useMemo, type CSSProperties } from 'react';
import { parseBookDemo } from '@cyberstars/shared/books';
import { BookDemoContext } from './bookDemoContext';

// A book's live example (```demo, #833): its code in tabs the reader may edit
// and the page it makes. Its size comes from its code alone, the editor as
// tall as the longer tab (within bounds) and the page's frame a fixed height,
// so the pages of a chapter are shared out the same before and after the
// editor and the frame load, and the page counter (PageCounter) can draw it
// still, without either.

// The editor shows at least this many lines and at most this many, then scrolls
const MIN_LINES = 3;
const MAX_LINES = 12;

const BookDemo = lazy(() => import('./BookDemo').then((m) => ({ default: m.BookDemo })));

const linesOf = (code: string) => code.replace(/\n+$/, '').split('\n').length;

export function BookDemoBlock({ source }: { source: string }) {
  const { book, live } = useContext(BookDemoContext);
  const read = useMemo(() => parseBookDemo(source), [source]);
  // The check refuses a demo it can't read, so this is only a safety net
  if ('error' in read) return null;
  const { demo } = read;
  const lines = Math.min(MAX_LINES, Math.max(MIN_LINES, linesOf(demo.html), linesOf(demo.css)));
  return (
    <figure className="book-demo" style={{ '--demo-lines': lines } as CSSProperties}>
      {live && (
        <Suspense fallback={null}>
          <BookDemo demo={demo} book={book} />
        </Suspense>
      )}
    </figure>
  );
}
