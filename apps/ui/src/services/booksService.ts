import type { BookIndex, BookLanguage } from '@cyberstars/shared/books';
import { api } from './apiClient';

// The books are static files gen:content publishes to /books/ (see
// packages/shared/books.ts): index.json lists them, each chapter is its own
// Markdown file. Each is fetched once and kept for the visit, a failure
// forgotten so the next try fetches again.
const cache = new Map<string, Promise<unknown>>();

function cached<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const hit = cache.get(key) as Promise<T> | undefined;
  if (hit) return hit;
  const pending = fetcher().catch((err: unknown) => {
    cache.delete(key);
    throw err;
  });
  cache.set(key, pending);
  return pending;
}

async function get(path: string): Promise<Response> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res;
}

export function fetchBooks(): Promise<BookIndex> {
  return cached('books', async () => (await get('/books/index.json')).json() as Promise<BookIndex>);
}

// A chapter in English, or in a translation the book has (its ro/ folder)
export function fetchChapter(book: string, chapter: string, lang?: BookLanguage): Promise<string> {
  const file = lang ? `${book}/${lang}/${chapter}` : `${book}/${chapter}`;
  return cached(`chapter:${file}`, async () => (await get(`/books/${file}.md`)).text());
}

// Only for the tests: forget every file fetched
export function clearBooksCache() {
  cache.clear();
}

// Where a reader stopped in a book (#828): the chapter, and the block at the
// top of the page they saw last. Never a page number: a page is not the same
// on a phone and on a laptop. A signed-in reader's is kept on the account, a
// guest's in this browser.
export interface Bookmark {
  chapter: string;
  block: number;
}

const BOOKMARK_KEY = 'cyberstars.bookmark.';

function isBookmark(value: unknown): value is Bookmark {
  const mark = value as Bookmark | null;
  return typeof mark?.chapter === 'string' && Number.isInteger(mark.block) && mark.block >= 0;
}

function guestBookmark(book: string): Bookmark | null {
  try {
    const mark: unknown = JSON.parse(localStorage.getItem(BOOKMARK_KEY + book) ?? 'null');
    return isBookmark(mark) ? { chapter: mark.chapter, block: mark.block } : null;
  } catch {
    return null;
  }
}

// A save still on its way, by book: reading the bookmark waits for it, so
// the book's page, opened right after the chapter, sees the place just left
const saving = new Map<string, Promise<unknown>>();

export async function getBookmark(book: string, signedIn: boolean): Promise<Bookmark | null> {
  if (!signedIn) return guestBookmark(book);
  await saving.get(book);
  const { bookmark } = await api.get<{ bookmark: Bookmark | null }>(`/api/books/${book}/bookmark`);
  return bookmark;
}

// This tab, and the number of its last save: the server drops a save that
// arrives after a newer one of the same tab (the one a second after the pages
// stop, the one on close and the one as the page goes away are each a request
// of their own, and may overtake each other)
let writer: string | null = null;
let seq = 0;

// A bookmark that fails to save is dropped: the next page turn saves again.
// `leaving`: the page is going away (a reload, the tab closed), so the save
// must outlive it
export function saveBookmark(
  book: string,
  mark: Bookmark,
  signedIn: boolean,
  leaving = false,
): void {
  if (!signedIn) {
    try {
      localStorage.setItem(BOOKMARK_KEY + book, JSON.stringify(mark));
    } catch {
      // storage may be blocked; the place is then not kept
    }
    return;
  }
  writer ??= crypto.randomUUID();
  const body = { chapter: mark.chapter, block: mark.block, writer, seq: ++seq };
  const done = api
    .put(`/api/books/${book}/bookmark`, body, leaving ? { keepalive: true } : undefined)
    .catch(() => {})
    .finally(() => {
      if (saving.get(book) === done) saving.delete(book);
    });
  saving.set(book, done);
}
