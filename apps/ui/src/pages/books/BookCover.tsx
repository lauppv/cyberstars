import type { Book } from '@cyberstars/shared/books';
import { courseMeta } from '../../constants/courses';
import { CourseMark } from '../../components/ui/CourseMark';

// A book's cover, drawn from its book.json in its course's colour: the course's
// mark, the title and the authors. The large one, on the book's page, holds
// the page's heading.
export function BookCover({
  book,
  size = 'small',
}: {
  book: Pick<Book, 'title' | 'authors' | 'course'>;
  size?: 'small' | 'large';
}) {
  const { color } = courseMeta(book.course);
  return (
    <div className={`book-cover book-cover-${size}`} style={{ ['--book-colour' as string]: color }}>
      <CourseMark courseKey={book.course} size={size === 'large' ? 40 : 28} />
      {size === 'large' ? (
        <h1 className="book-cover-title">{book.title}</h1>
      ) : (
        <span className="book-cover-title">{book.title}</span>
      )}
      <span className="book-cover-authors">{book.authors.join(', ')}</span>
    </div>
  );
}
