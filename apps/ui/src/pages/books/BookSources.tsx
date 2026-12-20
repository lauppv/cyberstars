import { useTranslation } from 'react-i18next';
import type { Book, BookChapter, BookTranslation } from '@cyberstars/shared/books';

// Where a book comes from and under what licence, at the bottom of every
// chapter and on the book's page: the title, the edition, the authors, the
// publisher when the book has one, the licence (the text's and the code's,
// when the code has its own), a link to the original (the same chapter in it,
// under a chapter of a book with a page per chapter; a book whose chapters all
// lead to one address is that address, the original book) and what we changed.
// Read in a translation, they name the translators and the day it was
// finished, and the translation's licence, the original's; what we changed
// is said in the translation's language when it says it
export function BookSources({
  book,
  chapter,
  translation,
}: {
  book: Book;
  chapter?: BookChapter;
  translation?: BookTranslation;
}) {
  const { t, i18n } = useTranslation();
  const onePage = new Set(book.chapters.map((c) => c.original)).size === 1;
  const outside = { target: '_blank', rel: 'noreferrer' };
  return (
    <section className="book-sources" aria-label={t('books.sources')}>
      <h2 className="book-sources-heading">{t('books.sources')}</h2>
      <dl>
        <dt>{t('books.source.book')}</dt>
        <dd>
          <cite>{book.title}</cite>
          {book.edition && <>, {t('books.source.edition', { edition: book.edition })}</>}
        </dd>
        <dt>{t('books.source.authors', { count: book.authors.length })}</dt>
        <dd>{book.authors.join(', ')}</dd>
        {book.publisher && (
          <>
            <dt>{t('books.source.publisher')}</dt>
            <dd>{book.publisher}</dd>
          </>
        )}
        {book.illustrators && book.illustrators.length > 0 && (
          <>
            <dt>{t('books.source.illustrators', { count: book.illustrators.length })}</dt>
            <dd>{book.illustrators.join(', ')}</dd>
          </>
        )}
        <dt>{book.codeLicence ? t('books.source.textLicence') : t('books.source.licence')}</dt>
        <dd>
          <a href={book.licence.url} {...outside}>
            {book.licence.name}
          </a>
        </dd>
        {book.codeLicence && (
          <>
            <dt>{t('books.source.codeLicence')}</dt>
            <dd>
              <a href={book.codeLicence.url} {...outside}>
                {book.codeLicence.name}
              </a>
            </dd>
          </>
        )}
        <dt>{t('books.source.original')}</dt>
        <dd>
          <a href={chapter ? chapter.original : book.source.url} {...outside}>
            {chapter && !onePage
              ? t('books.source.originalChapter')
              : t('books.source.originalBook')}
          </a>{' '}
          ({book.source.version})
        </dd>
        {translation && (
          <>
            <dt>{t('books.source.translation')}</dt>
            <dd>
              {t('books.source.translatedBy', {
                translators: translation.translators.join(', '),
                date: new Date(`${translation.date}T00:00:00Z`).toLocaleDateString(i18n.language, {
                  timeZone: 'UTC',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                }),
              })}
            </dd>
            <dt>{t('books.source.translationLicence')}</dt>
            <dd>
              <a href={book.licence.url} {...outside}>
                {book.licence.name}
              </a>
            </dd>
          </>
        )}
        <dt>{t('books.source.changes')}</dt>
        <dd>{translation?.changes ?? book.changes}</dd>
      </dl>
    </section>
  );
}
