import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BookMarked } from 'lucide-react';
import type { BookIndex } from '@cyberstars/shared/books';
import {
  EMBEDDED_COURSE_KEYS,
  MAIN_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
} from '@cyberstars/shared/constants';
import { Topbar } from '../../components/layout/Topbar';
import { PageContainer, PageLoading } from '../../components/layout/PageContainer';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { NotFoundPage } from '../NotFoundPage';
import { BookCover } from './BookCover';
import { localizeBook, siteTranslation } from './bookLanguage';
import { canReadBooks, useBooks } from './useBooks';
import './BooksPage.css';

// The courses in the order Courses shows them
const COURSE_ORDER: readonly string[] = [
  ...MAIN_COURSE_KEYS,
  ...TERMINAL_COURSE_KEYS,
  ...WEB_COURSE_KEYS,
  ...EMBEDDED_COURSE_KEYS,
];

// The books in the order of their courses, a course's own staying as they come
function inCourseOrder(books: BookIndex): BookIndex {
  const rank = (course: string) => {
    const i = COURSE_ORDER.indexOf(course);
    return i === -1 ? COURSE_ORDER.length : i;
  };
  return [...books].sort((a, b) => rank(a.course) - rank(b.course));
}

// /books: a cover per book, all in one grid
export function BooksPage() {
  const { t, i18n } = useTranslation();
  const { user, isLoading } = useAuth();
  const state = useBooks();
  // Until the account is known, who may read the Books is not either
  if (isLoading) return <PageLoading />;
  if (!canReadBooks(user?.role)) return <NotFoundPage />;
  if (state.status === 'loading') return <PageLoading />;

  return (
    <>
      <Topbar />
      <PageContainer>
        {state.status === 'failed' ? (
          <EmptyState
            icon={BookMarked}
            title={t('books.loadFailed')}
            action={
              <button type="button" className="btn btn-secondary btn-sm" onClick={state.retry}>
                {t('books.retry')}
              </button>
            }
          />
        ) : state.books.length === 0 ? (
          <EmptyState icon={BookMarked} title={t('books.none')} />
        ) : (
          <ul className="books-grid">
            {inCourseOrder(state.books).map((book) => (
              <li key={book.name}>
                <Link to={`/books/${book.name}`} className="books-item">
                  <BookCover book={localizeBook(book, siteTranslation(book, i18n.language))} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageContainer>
    </>
  );
}
