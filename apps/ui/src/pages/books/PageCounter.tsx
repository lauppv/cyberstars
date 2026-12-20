import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { BookIndex, BookLanguage } from '@cyberstars/shared/books';
import { BookText, type BookMath } from '../../components/books/BookText';
import { fetchChapter } from '../../services/booksService';
import { BookSources } from './BookSources';
import { countPages, pagesOf, rememberPages, type PageBox } from './bookPages';

type Book = BookIndex[number];

// How long a chapter that didn't load waits before it is tried again
const RETRY_MS = 5000;

// A picture still loading changes the height of what holds it
function picturesLoaded(text: HTMLElement): Promise<unknown> {
  const waiting = Array.from(text.querySelectorAll('img')).filter((img) => !img.complete);
  return Promise.all(
    waiting.map(
      (img) =>
        new Promise((done) => {
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 3000);
        }),
    ),
  );
}

type Loaded = { chapter: string; text: string; math?: BookMath };

// Counts, one chapter after another, the pages of every chapter not yet
// counted at this size: each is drawn out of sight in a box the size of the
// page, with its Sources, and shared out as the reader would, in the
// language the reader reads them in (null for the English)
export function PageCounter({
  book,
  lang,
  box,
  onCounted,
}: {
  book: Book;
  lang: BookLanguage | null;
  box: PageBox;
  onCounted: () => void;
}) {
  const pagesKey = lang ? `${book.name}/${lang}` : book.name;
  const translation = lang ? book.translations?.[lang] : undefined;
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  // A chapter that didn't load is skipped for a while, then tried again
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    if (!failed.size) return;
    const timer = setTimeout(() => setFailed(new Set()), RETRY_MS);
    return () => clearTimeout(timer);
  }, [failed]);
  const todo = book.chapters.find(
    (c) => !failed.has(c.name) && pagesOf(pagesKey, c.name, box) === undefined,
  );

  useEffect(() => {
    if (!todo) return;
    let current = true;
    Promise.all([
      fetchChapter(book.name, todo.name, lang ?? undefined),
      book.math
        ? import('../../components/books/bookMath').then((m) => m.bookMath)
        : Promise.resolve(undefined),
    ])
      .then(([text, math]) => current && setLoaded({ chapter: todo.name, text, math }))
      .catch(() => current && setFailed((done) => new Set(done).add(todo.name)));
    return () => {
      current = false;
    };
  }, [book.name, book.math, todo, failed, lang]);

  const textRef = useRef<HTMLElement>(null);
  const shown = loaded && todo && loaded.chapter === todo.name ? loaded : null;
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!shown || !text) return;
    let current = true;
    void Promise.all([document.fonts?.ready, picturesLoaded(text)]).then(() => {
      if (!current) return;
      rememberPages(pagesKey, shown.chapter, box, countPages(text));
      onCounted();
    });
    return () => {
      current = false;
    };
  }, [shown, pagesKey, box, onCounted]);

  if (!shown || !todo) return null;
  return (
    <article
      ref={textRef}
      aria-hidden="true"
      className="chapter-text book-text chapter-counter"
      style={{ width: box.width, height: box.height }}
    >
      <BookText
        text={shown.text}
        book={book.name}
        math={shown.math}
        still
        translated={lang !== null}
      />
      <BookSources book={book} chapter={todo} translation={translation} />
    </article>
  );
}
