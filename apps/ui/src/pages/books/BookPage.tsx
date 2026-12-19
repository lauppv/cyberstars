import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BookMarked } from 'lucide-react';
import { Topbar } from '../../components/layout/Topbar';
import { PageContainer, PageLoading } from '../../components/layout/PageContainer';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { courseTitle } from '../../constants/courses';
import { NotFoundPage } from '../NotFoundPage';
import { BookCover } from './BookCover';
import { BookSources } from './BookSources';
import { partsOf } from './bookParts';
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

  return (
    <>
      <Topbar breadcrumb={{ course: t('nav.books'), courseHref: '/books', lesson: book.title }} />
      <PageContainer width="narrow">
        <div className="book-head">
          <BookCover book={book} size="large" />
          <div className="book-head-text">
            <p className="book-head-course">{courseTitle(book.course, t)}</p>
            <Link to={`/books/${book.name}/${book.chapters[0].name}`} className="btn btn-primary">
              {t('books.start')}
            </Link>
          </div>
        </div>

        <nav className="book-contents" aria-label={t('books.contents')}>
          <h2 className="section-label">{t('books.contents')}</h2>
          {partsOf(book.chapters).map(({ part, chapters }, i) => (
            <div key={`${part ?? ''}-${i}`} className="book-part">
              {part && <h3 className="book-part-name">{part}</h3>}
              <ol>
                {chapters.map((chapter) => (
                  <li key={chapter.name}>
                    <Link to={`/books/${book.name}/${chapter.name}`}>
                      <span className="book-contents-number">
                        {book.chapters.indexOf(chapter) + 1}
                      </span>
                      {chapter.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>

        <BookSources book={book} />
      </PageContainer>
    </>
  );
}
