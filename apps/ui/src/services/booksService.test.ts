import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  clearBooksCache,
  fetchBooks,
  fetchChapter,
  getBookmark,
  saveBookmark,
} from './booksService';

const api = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn() }));
vi.mock('./apiClient', () => ({ api }));

const fetchMock = vi.fn();

beforeEach(() => {
  clearBooksCache();
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function answer(body: string, ok = true) {
  return Promise.resolve({
    ok,
    status: ok ? 200 : 404,
    json: () => Promise.resolve(JSON.parse(body)),
    text: () => Promise.resolve(body),
  });
}

describe('booksService', () => {
  it('reads the books once for the visit', async () => {
    fetchMock.mockReturnValue(answer('[{"name":"a"}]'));
    expect(await fetchBooks()).toEqual([{ name: 'a' }]);
    expect(await fetchBooks()).toEqual([{ name: 'a' }]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith('/books/index.json');
  });

  it("reads a chapter's file", async () => {
    fetchMock.mockReturnValue(answer('# One'));
    expect(await fetchChapter('a', 'one')).toBe('# One');
    expect(fetchMock).toHaveBeenCalledWith('/books/a/one.md');
  });

  it('forgets a failure, so the next try fetches again', async () => {
    fetchMock.mockReturnValueOnce(answer('', false)).mockReturnValueOnce(answer('# Two'));
    await expect(fetchChapter('a', 'two')).rejects.toThrow('/books/a/two.md: 404');
    expect(await fetchChapter('a', 'two')).toBe('# Two');
  });
});

describe('bookmarks', () => {
  beforeEach(() => {
    localStorage.clear();
    api.get.mockReset();
    api.put.mockReset();
  });

  it("keeps a guest's place in this browser, one per book", async () => {
    expect(await getBookmark('a', false)).toBeNull();
    saveBookmark('a', { chapter: 'two', block: 3 }, false);
    saveBookmark('b', { chapter: 'one', block: 0 }, false);
    expect(await getBookmark('a', false)).toEqual({ chapter: 'two', block: 3 });
    expect(await getBookmark('b', false)).toEqual({ chapter: 'one', block: 0 });
    expect(api.get).not.toHaveBeenCalled();
    expect(api.put).not.toHaveBeenCalled();
  });

  it("reads nothing from a guest's place that is not one", async () => {
    localStorage.setItem('cyberstars.bookmark.a', '{"chapter":"two","block":-1}');
    localStorage.setItem('cyberstars.bookmark.b', 'not json');
    expect(await getBookmark('a', false)).toBeNull();
    expect(await getBookmark('b', false)).toBeNull();
  });

  it("keeps a signed-in reader's place on the account", async () => {
    api.put.mockResolvedValue({});
    api.get.mockResolvedValue({ bookmark: { chapter: 'two', block: 3 } });
    saveBookmark('a', { chapter: 'two', block: 3 }, true);
    expect(api.put).toHaveBeenCalledWith(
      '/api/books/a/bookmark',
      expect.objectContaining({ chapter: 'two', block: 3 }),
      undefined,
    );
    expect(await getBookmark('a', true)).toEqual({ chapter: 'two', block: 3 });
    expect(api.get).toHaveBeenCalledWith('/api/books/a/bookmark');
    expect(localStorage.length).toBe(0);
  });

  it('sends a save that outlives the page when the page goes away', () => {
    api.put.mockResolvedValue({});
    saveBookmark('a', { chapter: 'two', block: 3 }, true, true);
    expect(api.put).toHaveBeenCalledWith(
      '/api/books/a/bookmark',
      expect.objectContaining({ chapter: 'two', block: 3 }),
      { keepalive: true },
    );
  });

  it('numbers each save of this tab, so a late one is dropped', () => {
    api.put.mockResolvedValue({});
    saveBookmark('a', { chapter: 'two', block: 3 }, true);
    saveBookmark('b', { chapter: 'one', block: 0 }, true, true);
    const [first, second] = api.put.mock.calls.map(([, body]) => body);
    expect(first.writer).toMatch(/^[0-9a-f-]{36}$/);
    expect(second.writer).toBe(first.writer);
    expect(second.seq).toBeGreaterThan(first.seq);
  });

  it('reads the place only once the save on its way is done, even a failed one', async () => {
    let finish!: () => void;
    api.put.mockReturnValue(new Promise<void>((_, reject) => (finish = () => reject(new Error()))));
    api.get.mockResolvedValue({ bookmark: null });
    saveBookmark('a', { chapter: 'two', block: 3 }, true);
    const reading = getBookmark('a', true);
    await Promise.resolve();
    expect(api.get).not.toHaveBeenCalled();
    finish();
    expect(await reading).toBeNull();
    expect(api.get).toHaveBeenCalledTimes(1);
  });
});
