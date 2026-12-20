import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { BOOK_LANGUAGES, type Book } from '@cyberstars/shared/books';

// Why a book has no translation into the language the site is read in, when
// its book.json says (notTranslated): above each chapter and on the book's
// page, never inside the text, whose blocks the bookmarks count
export function NotTranslatedNote({ book }: { book: Pick<Book, 'notTranslated'> }) {
  const { t, i18n } = useTranslation();
  const lang = BOOK_LANGUAGES.find((l) => l === i18n.language);
  const why = lang ? book.notTranslated?.[lang] : undefined;
  if (!why) return null;
  return (
    <p className="book-untranslated">
      <Languages size={16} aria-hidden="true" />
      <span>
        {why.note}{' '}
        <a href={why.url} target="_blank" rel="noreferrer">
          {t('books.notTranslatedRules')}
        </a>
      </span>
    </p>
  );
}
