import { useTranslation } from 'react-i18next';
import type { Book } from '@cyberstars/shared/books';
import { courseMeta, courseTitle } from '../../constants/courses';
import { CourseMark } from '../../components/ui/CourseMark';
import './BookCover.css';

// A book's cover, drawn from its book.json in its course's colour: the course's
// mark, the title and the authors. The small one, on the Books page, names the
// course beside its mark; the large one, on the book's page, holds the page's
// heading, with the course named next to the cover.
export function BookCover({
  book,
  size = 'small',
}: {
  book: Pick<Book, 'title' | 'authors' | 'course'>;
  size?: 'small' | 'large';
}) {
  const { t } = useTranslation();
  const { color } = courseMeta(book.course);
  return (
    <div className={`book-cover book-cover-${size}`} style={{ ['--book-colour' as string]: color }}>
      <span className="book-cover-course">
        <CourseMark courseKey={book.course} size={size === 'large' ? 40 : 28} />
        {size === 'small' && (
          <span className="book-cover-course-name">{courseTitle(book.course, t)}</span>
        )}
      </span>
      {size === 'large' ? (
        <h1 className="book-cover-title">{book.title}</h1>
      ) : (
        <span className="book-cover-title">{book.title}</span>
      )}
      <span className="book-cover-authors">{book.authors.join(', ')}</span>
    </div>
  );
}
