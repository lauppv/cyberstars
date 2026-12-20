import { createContext } from 'react';

// What a link of a book's text leads to, given to whoever draws the text: a
// handler that takes the link's address as the chapter wrote it (a `#id`, or
// `/books/<book>/<chapter>#id`) and answers whether it took the click, so
// the link doesn't navigate. Without one, or when it answers false, a link
// navigates as any other.
export type BookLinkHandler = (href: string) => boolean;

export const BookLinkContext = createContext<BookLinkHandler | null>(null);

// A chapter and section a reader's address names: `/books/<book>/<chapter>`
// with its `?lang=en` and its `#id`, null for any other address
export function chapterTarget(href: string, book: string): { chapter: string; id?: string } | null {
  const prefix = `/books/${book}/`;
  if (!href.startsWith(prefix)) return null;
  const rest = href.slice(prefix.length);
  const cut = rest.indexOf('#');
  const path = cut === -1 ? rest : rest.slice(0, cut);
  const query = path.indexOf('?');
  const chapter = query === -1 ? path : path.slice(0, query);
  if (!chapter || chapter.includes('/')) return null;
  return cut === -1 ? { chapter } : { chapter, id: decodeId(rest.slice(cut + 1)) };
}

// The section a link to the same chapter names (`#id`, or `?lang=en#id`),
// null for any other link
export function sameChapterId(href: string): string | null {
  const match = /^(?:\?[^#]*)?#(.*)$/.exec(href);
  return match ? decodeId(match[1]) : null;
}

// A section's id as the address carries it, percent-encoded or not
export function decodeId(hash: string): string {
  try {
    return decodeURIComponent(hash);
  } catch {
    return hash;
  }
}
