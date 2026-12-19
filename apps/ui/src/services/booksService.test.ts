import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { clearBooksCache, fetchBooks, fetchChapter } from './booksService';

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
