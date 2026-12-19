import type { BookIndex } from '@cyberstars/shared/books';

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

export function fetchChapter(book: string, chapter: string): Promise<string> {
  return cached(`chapter:${book}/${chapter}`, async () =>
    (await get(`/books/${book}/${chapter}.md`)).text(),
  );
}

// Only for the tests: forget every file fetched
export function clearBooksCache() {
  cache.clear();
}
