import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BookMarked, ChevronLeft, ChevronRight, Languages } from 'lucide-react';
import type { BookIndex } from '@cyberstars/shared/books';
import { Topbar } from '../../components/layout/Topbar';
import { PageContainer, PageLoading } from '../../components/layout/PageContainer';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { BookText, type BookMath } from '../../components/books/BookText';
import { BookLinkContext, chapterTarget, decodeId } from '../../components/books/bookLinks';
import {
  blockOfId,
  blocksOf,
  keepsWithNext,
  measure,
  pageOf,
  paginate,
  showPage,
  type Page,
} from '../../components/books/pagination';
import { useAuth } from '../../context/AuthContext';
import { fetchChapter, saveBookmark, type Bookmark } from '../../services/booksService';
import { NotFoundPage } from '../NotFoundPage';
import { BookSources } from './BookSources';
import { partsOf } from './bookParts';
import { PageCounter } from './PageCounter';
import { pagesOf, rememberPages, type PageBox } from './bookPages';
import { ChapterAside, type AsideTarget } from './ChapterAside';
import { ENGLISH_QUERY, useBookLanguage } from './bookLanguage';
import { NotTranslatedNote } from './NotTranslatedNote';
import { canReadBooks, useBooks } from './useBooks';
import './BooksPage.css';

type Book = BookIndex[number];

// How far a finger must travel sideways for a swipe to turn the page
const SWIPE_PX = 50;

// Coming from the next chapter's first page, a chapter opens on its last;
// from "Continue reading", on the page holding the bookmark's block
export interface ChapterState {
  page?: 'last';
  block?: number;
}

// How long the text's box must keep its size before the book's pages are
// counted again (a window dragged wider goes through many)
const BOX_DELAY_MS = 300;

// How long the pages must stay still before the place is saved
const BOOKMARK_DELAY_MS = 1000;

// The chapter a page turn is leaving for, until it opens: a chapter opened by
// turning into it is read, so its place is saved at once. Kept out of the
// history, so going back or forward into it later saves nothing
let turningTo: string | null = null;

function startAnchor(state: ChapterState | null): number | 'last' {
  if (state?.page === 'last') return 'last';
  const block = state?.block;
  return typeof block === 'number' && Number.isInteger(block) && block >= 0 ? block : 0;
}

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

// A page taller than the screen (one long block) scrolls with PageDown and
// PageUp first, and turns only at its end; true when it scrolled
function scrollPage(text: HTMLElement, by: 1 | -1): boolean {
  const room = text.scrollHeight - text.clientHeight;
  const to = Math.min(room, Math.max(0, text.scrollTop + by * text.clientHeight * 0.9));
  if (Math.abs(to - text.scrollTop) < 1) return false;
  text.scrollTop = to;
  return true;
}

// A swipe over a listing, a table or a formula that scrolls sideways scrolls
// it instead; from an SVG in it too (KaTeX draws roots and arrows in SVG)
function scrollsSideways(target: EventTarget | null, stop: HTMLElement): boolean {
  for (let el = target instanceof Element ? target : null; el && el !== stop; ) {
    if (el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX !== 'visible') {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

// /books/:book/:chapter: the book's chapters on the left, the chapter on the
// right in pages the size of the screen
export function ChapterPage() {
  const { t } = useTranslation();
  const { user, isLoading } = useAuth();
  const { book: bookName = '', chapter: chapterName = '' } = useParams();
  const { search } = useLocation();
  // The English text and the translation of a chapter are two readers
  const textLang = new URLSearchParams(search).get('lang') ?? '';
  const state = useBooks();
  // Until the account is known, who may read the Books is not either
  if (isLoading) return <PageLoading />;
  if (!canReadBooks(user?.role)) return <NotFoundPage />;
  if (state.status === 'loading') return <PageLoading />;
  if (state.status === 'failed') {
    return (
      <>
        <Topbar />
        <PageContainer width="narrow">
          <EmptyState
            icon={BookMarked}
            title={t('books.loadFailed')}
            action={
              <button type="button" className="btn btn-secondary btn-sm" onClick={state.retry}>
                {t('books.retry')}
              </button>
            }
          />
        </PageContainer>
      </>
    );
  }
  const book = state.books.find((b) => b.name === bookName);
  const index = book ? book.chapters.findIndex((c) => c.name === chapterName) : -1;
  if (!book || index === -1) return <NotFoundPage />;
  return (
    <ChapterReader
      key={`${book.name}/${chapterName}/${textLang}`}
      book={book}
      index={index}
      signedIn={Boolean(user)}
    />
  );
}

type Loaded = { text: string; math?: BookMath } | 'failed' | null;

function ChapterReader({
  book,
  index,
  signedIn,
}: {
  book: Book;
  index: number;
  signedIn: boolean;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  // The text in the site's language when the book is translated into it:
  // `shown` names the book and its chapters in it; the Sources name the
  // original, which `book` and `chapter` stay
  const { lang, site, query, shown } = useBookLanguage(book);
  const translation = lang ? book.translations?.[lang] : undefined;
  const chapter = book.chapters[index];
  const shownChapter = shown.chapters[index];
  const previous = book.chapters[index - 1];
  const next = book.chapters[index + 1];
  // The pages a chapter takes are counted for each language
  const pagesKey = lang ? `${book.name}/${lang}` : book.name;

  const [loaded, setLoaded] = useState<Loaded>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let current = true;
    Promise.all([
      fetchChapter(book.name, chapter.name, lang ?? undefined),
      book.math
        ? import('../../components/books/bookMath').then((m) => m.bookMath)
        : Promise.resolve(undefined),
    ])
      .then(([text, math]) => current && setLoaded({ text, math }))
      .catch(() => current && setLoaded('failed'));
    return () => {
      current = false;
    };
  }, [book.name, book.math, chapter.name, lang, attempt]);

  const textRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLElement[]>([]);
  const [pages, setPages] = useState<Page[]>([]);
  const [page, setPage] = useState(0);
  // The block the reader is at, kept when the pages are made again (another
  // size, a picture, the fonts): the top of the page turned to, the section a
  // link names, or 'last' for a chapter opened from the next one
  const anchorRef = useRef<number | 'last'>(startAnchor(location.state as ChapterState | null));
  // How many times the reader moved here: turned a page, followed a link in
  // the chapter or turned into it. Only a reader who moved has a place to
  // save: one who only opened the chapter (a lesson's link, the section
  // beside the page, Continue reading again, a reload, Back) would otherwise
  // put the bookmark back where the link or the history said
  const at = `${book.name}/${chapter.name}`;
  const [moves, setMoves] = useState(() => (turningTo === at ? 1 : 0));
  const moved = useCallback(() => setMoves((n) => n + 1), []);
  useEffect(() => {
    if (turningTo === at) turningTo = null;
  }, [at]);

  // The page's size, for the pages of the whole book (see PageCounter): its
  // box with the scrollbar's room, as the counter draws the other chapters
  const [box, setBox] = useState<PageBox | null>(null);
  const boxRef = useRef<PageBox | null>(null);
  const boxTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(boxTimer.current), []);
  const [, counted] = useReducer((n: number) => n + 1, 0);

  const layout = useCallback(() => {
    const text = textRef.current;
    if (!text) return;
    const blocks = blocksOf(text);
    blocksRef.current = blocks;
    const style = getComputedStyle(text);
    const height =
      text.clientHeight -
      parseFloat(style.paddingTop || '0') -
      parseFloat(style.paddingBottom || '0');
    const made = paginate(
      measure(text, blocks),
      height > 0 ? height : Infinity,
      blocks.map(keepsWithNext),
    );
    const anchor = anchorRef.current;
    const at = anchor === 'last' ? made.length - 1 : pageOf(made, anchor);
    showPage(blocks, made[at]);
    setPages(made);
    setPage(at);
    const size = { width: text.offsetWidth, height: text.offsetHeight };
    rememberPages(pagesKey, chapter.name, size, made.length);
    // The first size at once, a new one once it stays
    clearTimeout(boxTimer.current);
    const was = boxRef.current;
    if (was && was.width === size.width && was.height === size.height) return;
    const keep = () => {
      boxRef.current = size;
      setBox(size);
    };
    if (was) boxTimer.current = setTimeout(keep, BOX_DELAY_MS);
    else keep();
  }, [pagesKey, chapter.name]);

  const ready = loaded !== null && loaded !== 'failed';

  // Pages are made once the text is drawn, and again when its room changes,
  // a picture arrives or the fonts load
  useLayoutEffect(() => {
    if (!ready) return;
    const text = textRef.current;
    if (!text) return;
    layout();
    let width = text.clientWidth;
    let height = text.clientHeight;
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            if (text.clientWidth === width && text.clientHeight === height) return;
            width = text.clientWidth;
            height = text.clientHeight;
            layout();
          });
    observer?.observe(text);
    const onLoad = () => layout();
    text.addEventListener('load', onLoad, true);
    let current = true;
    void document.fonts?.ready.then(() => current && layout());
    return () => {
      current = false;
      observer?.disconnect();
      text.removeEventListener('load', onLoad, true);
    };
  }, [ready, layout]);

  const show = useCallback(
    (at: number) => {
      const target = pages[at];
      if (!target) return;
      anchorRef.current = target.start;
      showPage(blocksRef.current, target);
      setPage(at);
      if (textRef.current) textRef.current.scrollTop = 0;
    },
    [pages],
  );

  // A link to a section opens the page where it starts, once each time it is
  // followed, not again when the pages are made for another size
  const hash = location.hash;
  const key = location.key;
  const openedKey = useRef(key);
  const followedRef = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (!pages.length || !hash || followedRef.current === key) return;
    followedRef.current = key;
    const id = decodeId(hash.slice(1));
    const block = blockOfId(blocksRef.current, id);
    if (block === -1) return;
    show(pageOf(pages, block));
    anchorRef.current = block;
    // The link the chapter opened with is not a move; one followed in it is
    if (key !== openedKey.current) moved();
    textRef.current
      ?.querySelector(`[id="${id.replace(/["\\]/g, '\\$&')}"]`)
      ?.scrollIntoView?.({ block: 'nearest' });
  }, [key, hash, pages, show, moved]);

  // The reader's place, saved once they moved (see `moves`) and the pages
  // stay still a moment, and at once when the chapter closes or the page goes
  // away (a reload, the tab closed): the block the reader is at (the top of
  // the page turned to, the section followed), not the top of the page that
  // holds it, so a place opened on another screen size doesn't creep back.
  // While the chapter is open the place is written into its history entry
  // too, so a reload, or Back and Forward to it, opens where the reader was,
  // not at the section or the block the chapter was opened with. Not once it
  // closes: the entry shown then is another page's
  const top = ready ? pages[page]?.start : undefined;
  const unsavedRef = useRef<Bookmark | null>(null);
  const flush = useCallback(
    (leaving = false, keep = true) => {
      const mark = unsavedRef.current;
      unsavedRef.current = null;
      if (!mark) return;
      saveBookmark(book.name, mark, signedIn, leaving);
      if (keep) {
        const state: ChapterState = { block: mark.block };
        navigate(`/books/${book.name}/${mark.chapter}${query}`, { replace: true, state });
      }
    },
    [book.name, signedIn, navigate, query],
  );
  useEffect(() => {
    if (top === undefined || moves === 0) return;
    const anchor = anchorRef.current;
    unsavedRef.current = {
      chapter: chapter.name,
      block: typeof anchor === 'number' ? anchor : top,
    };
    const timer = setTimeout(() => flush(), BOOKMARK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [top, moves, chapter.name, flush]);
  useEffect(() => {
    const onLeave = () => flush(true);
    window.addEventListener('pagehide', onLeave);
    return () => {
      window.removeEventListener('pagehide', onLeave);
      flush(false, false);
    };
  }, [flush]);

  // A link to another chapter shows its section beside the page, which stays
  // where it is; one to this chapter is the page's own (above)
  const [aside, setAside] = useState<AsideTarget | null>(null);
  const closeAside = useCallback(() => setAside(null), []);
  const onLink = useCallback(
    (href: string) => {
      const to = chapterTarget(href, book.name);
      if (!to || to.chapter === chapter.name) return false;
      setAside(to);
      return true;
    },
    [book.name, chapter.name],
  );

  // Nothing turns before the chapter is there: a key pressed while it loads,
  // or after it failed, would skip it unread
  const goNext = useCallback(() => {
    if (!ready) return;
    if (page < pages.length - 1) {
      show(page + 1);
      moved();
    } else if (next) {
      turningTo = `${book.name}/${next.name}`;
      navigate(`/books/${book.name}/${next.name}${query}`);
    }
  }, [ready, page, pages.length, show, moved, next, navigate, book.name, query]);

  const goPrevious = useCallback(() => {
    if (!ready) return;
    if (page > 0) {
      show(page - 1);
      moved();
    } else if (previous) {
      turningTo = `${book.name}/${previous.name}`;
      navigate(`/books/${book.name}/${previous.name}${query}`, { state: { page: 'last' } });
    }
  }, [ready, page, show, moved, previous, navigate, book.name, query]);

  // The same chapter in the other language, at the same place: the blocks
  // of a translated chapter are the English one's. Not a move, so it saves
  // no place
  const otherLanguage = () => {
    const anchor = anchorRef.current;
    const block = typeof anchor === 'number' ? anchor : (pages[page]?.start ?? 0);
    const state: ChapterState = { block };
    navigate(`/books/${book.name}/${chapter.name}${lang ? ENGLISH_QUERY : ''}`, { state });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      // In a field the keys move the caret; in the section beside the page,
      // a live example's tabs and editor, or under a dialog, they belong there
      if (isTyping(e.target)) return;
      if (e.target instanceof Element && e.target.closest('.chapter-aside, .book-demo')) return;
      if (document.querySelector('[role="dialog"]')) return;
      const text = textRef.current;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (e.key === 'PageDown' && text && scrollPage(text, 1)) return;
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (e.key === 'PageUp' && text && scrollPage(text, -1)) return;
        goPrevious();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrevious]);

  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse' || !textRef.current) return;
    // A drag in a live example selects code or moves the caret
    if (e.target instanceof Element && e.target.closest('.book-demo')) return;
    if (scrollsSideways(e.target, textRef.current)) return;
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = (e: ReactPointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) goNext();
    else goPrevious();
  };

  // The page's number in the whole book, once every chapter is counted at
  // this size; until then, or while a chapter fails to load, in the chapter
  const counts = box ? book.chapters.map((c) => pagesOf(pagesKey, c.name, box)) : [];
  // While a new size waits, this chapter's pages at the old one may not be
  // the ones shown
  const allCounted =
    box !== null && counts.every((n) => n !== undefined) && counts[index] === pages.length;
  const before = counts.slice(0, index).reduce<number>((sum, n) => sum + (n ?? 0), 0);
  const total = counts.reduce<number>((sum, n) => sum + (n ?? 0), 0);

  const atStart = page === 0 && !previous;
  const atEnd = page >= pages.length - 1 && !next;

  return (
    <>
      <Topbar
        breadcrumb={{
          course: shown.title,
          courseHref: `/books/${book.name}`,
          lesson: shownChapter.title,
        }}
      />
      <div className="chapter">
        <nav className="chapter-nav" aria-label={t('books.contents')}>
          <Link to={`/books/${book.name}`} className="chapter-nav-book">
            {shown.title}
          </Link>
          {partsOf(shown.chapters).map(({ part, chapters }, i) => (
            <div key={`${part ?? ''}-${i}`}>
              {part && <p className="chapter-nav-part">{part}</p>}
              <ol>
                {chapters.map((c) => (
                  <li key={c.name}>
                    <Link
                      to={`/books/${book.name}/${c.name}${query}`}
                      aria-current={c.name === chapter.name ? 'page' : undefined}
                    >
                      <span className="chapter-nav-number">{c.number}</span>
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>
        <div className="chapter-main">
          <NotTranslatedNote book={book} />
          {site && (
            <div className="chapter-language">
              <button type="button" className="btn btn-secondary btn-sm" onClick={otherLanguage}>
                <Languages size={14} aria-hidden="true" />
                {lang ? t('books.readInEnglish') : t('books.readInTranslation')}
              </button>
            </div>
          )}
          {loaded === 'failed' ? (
            <PageContainer width="narrow">
              <EmptyState
                icon={BookMarked}
                title={t('books.chapterFailed')}
                action={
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
                }
              />
            </PageContainer>
          ) : loaded === null ? (
            <div className="chapter-loading">
              <LoadingSpinner />
            </div>
          ) : (
            <>
              <article
                ref={textRef}
                className="chapter-text book-text"
                aria-label={shownChapter.title}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (swipe.current = null)}
              >
                <BookLinkContext value={onLink}>
                  <BookText
                    text={loaded.text}
                    book={book.name}
                    math={loaded.math}
                    translated={lang !== null}
                    query={query}
                  />
                </BookLinkContext>
                <BookSources book={book} chapter={chapter} translation={translation} />
              </article>
              <nav className="chapter-turns" aria-label={t('books.pages')}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={goPrevious}
                  disabled={atStart}
                  aria-label={page === 0 ? t('books.previousChapter') : t('books.previousPage')}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <span className="chapter-page" aria-live="polite">
                  {allCounted
                    ? t('books.pageOf', { page: before + page + 1, pages: total })
                    : pages.length
                      ? t('books.pageOf', { page: page + 1, pages: pages.length })
                      : t('books.pageOf', { page: '…', pages: '…' })}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={goNext}
                  disabled={atEnd}
                  aria-label={
                    page >= pages.length - 1 ? t('books.nextChapter') : t('books.nextPage')
                  }
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </nav>
            </>
          )}
        </div>
        {ready && box && !allCounted && (
          <PageCounter book={book} lang={lang} box={box} onCounted={counted} />
        )}
        {aside && (
          <ChapterAside
            book={shown}
            lang={lang}
            query={query}
            reading={chapter.name}
            target={aside}
            onTarget={setAside}
            onClose={closeAside}
          />
        )}
      </div>
    </>
  );
}
