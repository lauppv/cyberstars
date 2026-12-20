import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { BookIndex, BookLanguage } from '@cyberstars/shared/books';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { BookText, type BookMath } from '../../components/books/BookText';
import { BookLinkContext, chapterTarget, sameChapterId } from '../../components/books/bookLinks';
import { sectionOf } from '../../components/books/pagination';
import { fetchChapter } from '../../services/booksService';

type Book = BookIndex[number];

export interface AsideTarget {
  chapter: string;
  id?: string;
}

type Loaded = { chapter: string; text: string; math?: BookMath } | 'failed' | null;

// Another chapter's section, beside the page that links to it, so the reader
// looks it up without leaving their page: a column on the right on a wide
// screen, a sheet from the bottom on a narrow one. Its own links to a section
// show that section here; one to the chapter being read goes there and closes it.
// It is in the language the page is read in (`lang`, null for the English),
// the book named in it, and its links carry the page's `query`.
export function ChapterAside({
  book,
  lang,
  query,
  reading,
  target,
  onTarget,
  onClose,
}: {
  book: Book;
  lang: BookLanguage | null;
  query: string;
  // The chapter on the page
  reading: string;
  target: AsideTarget;
  onTarget: (target: AsideTarget) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const chapter = book.chapters.find((c) => c.name === target.chapter);
  const [loaded, setLoaded] = useState<Loaded>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    Promise.all([
      fetchChapter(book.name, target.chapter, lang ?? undefined),
      book.math
        ? import('../../components/books/bookMath').then((m) => m.bookMath)
        : Promise.resolve(undefined),
    ])
      .then(([text, math]) => current && setLoaded({ chapter: target.chapter, text, math }))
      .catch(() => current && setLoaded('failed'));
    return () => {
      current = false;
    };
  }, [book.name, book.math, target.chapter, lang, attempt]);

  // Only the section shows, from its top
  const textRef = useRef<HTMLDivElement>(null);
  const shown = loaded !== null && loaded !== 'failed' ? loaded.chapter : null;
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || shown !== target.chapter) return;
    const blocks = Array.from(text.children) as HTMLElement[];
    const { start, end } = sectionOf(blocks, target.id);
    blocks.forEach((block, i) => (block.hidden = i < start || i >= end));
    text.scrollTop = 0;
  }, [shown, target.chapter, target.id]);

  // The focus moves into the panel while it is open, and back to the link
  // that opened it when it closes
  // (the opener is read before the panel takes the focus)
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const opener = document.activeElement;
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);
  useEffect(() => {
    panelRef.current?.focus();
  }, [target.chapter, target.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A live example's editor takes Escape (then Tab leaves it)
      if (e.target instanceof Element && e.target.closest('.book-demo')) return;
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const onLink = useCallback(
    (href: string) => {
      const id = sameChapterId(href);
      if (id !== null) {
        onTarget({ chapter: target.chapter, id });
        return true;
      }
      const to = chapterTarget(href, book.name);
      if (!to) return false;
      // The chapter being read: the link takes the page there
      if (to.chapter === reading) {
        onClose();
        return false;
      }
      onTarget(to);
      return true;
    },
    [book.name, reading, target.chapter, onTarget, onClose],
  );

  if (!chapter) return null;
  const address = `/books/${book.name}/${chapter.name}${query}${target.id ? `#${encodeURIComponent(target.id)}` : ''}`;

  return (
    <>
      <div className="chapter-aside-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        ref={panelRef}
        className="chapter-aside"
        aria-label={t('books.aside', { chapter: chapter.title })}
        tabIndex={-1}
      >
        <div className="chapter-aside-head">
          <span className="chapter-aside-title">{chapter.title}</span>
          <Link to={address} className="btn btn-secondary btn-sm" onClick={onClose}>
            {t('books.openChapter')}
          </Link>
          <button
            type="button"
            className="chapter-aside-close"
            onClick={onClose}
            aria-label={t('books.closeAside')}
            title={t('books.closeAside')}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {loaded === 'failed' ? (
          <div className="chapter-aside-note">
            <p>{t('books.chapterFailed')}</p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setLoaded(null);
                setAttempt((n) => n + 1);
              }}
            >
              {t('books.retry')}
            </button>
          </div>
        ) : shown !== target.chapter || loaded === null ? (
          <div className="chapter-aside-note">
            <LoadingSpinner />
          </div>
        ) : (
          <BookLinkContext value={onLink}>
            <div ref={textRef} className="chapter-aside-text book-text">
              <BookText
                text={loaded.text}
                book={book.name}
                math={loaded.math}
                translated={lang !== null}
                query={query}
              />
            </div>
          </BookLinkContext>
        )}
      </aside>
    </>
  );
}
