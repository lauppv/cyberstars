import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BOOK_LANGUAGES, type BookIndex, type BookLanguage } from '@cyberstars/shared/books';

type Book = BookIndex[number];

// The English text of a translated book, read in the site's language: the
// query that every address in the book then carries
export const ENGLISH_QUERY = '?lang=en';

// The translation a book opens in on a site read in that language, null for
// its English (a book translated only once every chapter is)
export function siteTranslation(book: Book, siteLang: string): BookLanguage | null {
  const lang = BOOK_LANGUAGES.find((l) => l === siteLang);
  return lang && book.translations?.[lang] ? lang : null;
}

// The book as a language shows it: its title, its chapters' titles and its
// parts' names; the English one for null
export function localizeBook(book: Book, lang: BookLanguage | null): Book {
  const translation = lang ? book.translations?.[lang] : undefined;
  if (!translation) return book;
  return {
    ...book,
    title: translation.title,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      title: translation.chapters[chapter.name] ?? chapter.title,
      ...(chapter.part ? { part: translation.parts?.[chapter.part] ?? chapter.part } : {}),
    })),
  };
}

// The language a book's text is read in: the site's when the book is
// translated into it, unless the reader asked for the English (?lang=en).
// `site` is the translation the site offers, `shown` the book in `lang`
export function useBookLanguage(book: Book) {
  const { i18n } = useTranslation();
  const { search } = useLocation();
  const site = siteTranslation(book, i18n.language);
  const english = site !== null && new URLSearchParams(search).get('lang') === 'en';
  const lang = english ? null : site;
  return { lang, site, query: english ? ENGLISH_QUERY : '', shown: localizeBook(book, lang) };
}
