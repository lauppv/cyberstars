import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { BookIndex } from '@cyberstars/shared/books';
import { BookMarked } from 'lucide-react';
import { Topbar } from '../../components/layout/Topbar';
import { PageContainer, PageLoading } from '../../components/layout/PageContainer';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { courseTitle } from '../../constants/courses';
import { getBookmark, type Bookmark } from '../../services/booksService';
import { NotFoundPage } from '../NotFoundPage';
import { BookCover } from './BookCover';
import { BookSources } from './BookSources';
import type { ChapterState } from './ChapterPage';
import { partsOf } from './bookParts';
import { localizeBook, siteTranslation } from './bookLanguage';
import { NotTranslatedNote } from './NotTranslatedNote';
import { canReadBooks, useBooks } from './useBooks';
import './BooksPage.css';

// /books/:book: the cover, where the book comes from and its contents
export function BookPage() {
  const { t } = useTranslation();
  const { user, isLoading } = useAuth();
  const { book: name = '' } = useParams();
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
  const book = state.books.find((b) => b.name === name);
  if (!book) return <NotFoundPage />;
  return <BookHome key={book.name} book={book} signedIn={Boolean(user)} />;
}

type Book = BookIndex[number];

// Where the reader stopped in this book, once known; null when they never
// opened it, or when that chapter is no longer in the book
function useBookmark(book: Book, signedIn: boolean): Bookmark | null {
  const [mark, setMark] = useState<Bookmark | null>(null);
  useEffect(() => {
    let current = true;
    getBookmark(book.name, signedIn)
      .then((found) => current && setMark(found))
      .catch(() => {});
    return () => {
      current = false;
    };
  }, [book.name, signedIn]);
  return mark && book.chapters.some((c) => c.name === mark.chapter) ? mark : null;
}

function BookHome({ book, signedIn }: { book: Book; signedIn: boolean }) {
  const { t, i18n } = useTranslation();
  const mark = useBookmark(book, signedIn);
  // In the site's language when the book is translated into it
  const lang = siteTranslation(book, i18n.language);
  const shown = localizeBook(book, lang);
  const resume: ChapterState | undefined = mark ? { block: mark.block } : undefined;

  return (
    <>
      <Topbar breadcrumb={{ course: t('nav.books'), courseHref: '/books', lesson: shown.title }} />
      <PageContainer width="narrow">
        <div className="book-head">
          <BookCover book={shown} size="large" />
          <div className="book-head-text">
            <p className="book-head-course">{courseTitle(book.course, t)}</p>
            <div className="book-head-actions">
              {mark && (
                <Link
                  to={`/books/${book.name}/${mark.chapter}`}
                  state={resume}
                  className="btn btn-primary"
                >
                  {t('books.continue')}
                </Link>
              )}
              <Link
                to={`/books/${book.name}/${book.chapters[0].name}`}
                className={mark ? 'btn btn-secondary' : 'btn btn-primary'}
              >
                {mark ? t('books.startOver') : t('books.start')}
              </Link>
            </div>
          </div>
        </div>

        <nav className="book-contents" aria-label={t('books.contents')}>
          <h2 className="section-label">{t('books.contents')}</h2>
          {partsOf(shown.chapters).map(({ part, chapters }, i) => (
            <div key={`${part ?? ''}-${i}`} className="book-part">
              {part && <h3 className="book-part-name">{part}</h3>}
              <ol>
                {chapters.map((chapter) => (
                  <li key={chapter.name}>
                    <Link to={`/books/${book.name}/${chapter.name}`}>
                      <span className="book-contents-number">{chapter.number}</span>
                      {chapter.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>

        <NotTranslatedNote book={book} />
        <BookSources book={book} translation={lang ? book.translations?.[lang] : undefined} />
      </PageContainer>
    </>
  );
}
