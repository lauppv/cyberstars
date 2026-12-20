import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BookMarked } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { canReadBooks, useBooks } from '../../pages/books/useBooks';
import { localizeBook, siteTranslation } from '../../pages/books/bookLanguage';

// "Read more in <book>" under a lesson a book.json links to (#828): the
// chapter, or the page of it where the section starts. Nothing for a lesson
// no book links to, or while the Books are closed to this account, which
// then doesn't fetch the list either
export function LessonBookLink({ course, lesson }: { course: string; lesson: string }) {
  const { user, isLoading } = useAuth();
  if (isLoading || !canReadBooks(user?.role)) return null;
  return <BookLink course={course} lesson={lesson} />;
}

function BookLink({ course, lesson }: { course: string; lesson: string }) {
  const { t, i18n } = useTranslation();
  const state = useBooks();
  if (state.status !== 'ready') return null;
  for (const book of state.books) {
    if (book.course !== course) continue;
    const link = book.lessons.find((l) => l.lesson === lesson);
    if (!link) continue;
    const section = link.section ? `#${encodeURIComponent(link.section)}` : '';
    return (
      <Link
        to={`/books/${book.name}/${link.chapter}${section}`}
        data-track="lesson-book"
        className="mt-8 inline-flex items-center gap-2 text-[14px] text-[var(--accent)] no-underline hover:underline"
      >
        <BookMarked size={16} aria-hidden="true" />
        <span>
          {t('books.readMoreIn', {
            book: localizeBook(book, siteTranslation(book, i18n.language)).title,
          })}
        </span>
      </Link>
    );
  }
  return null;
}
