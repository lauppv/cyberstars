import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { firstLines, useCodePreview } from './useCodePreview';
import { fetchLessonCode } from '../services/lessonService';
import { getSavedCode } from '../services/progressService';

vi.mock('../services/lessonService', () => ({
  fetchLessonCode: vi.fn(() => Promise.resolve('# starter\nprint("hi")')),
}));
vi.mock('../services/progressService', () => ({
  getSavedCode: vi.fn(() => Promise.resolve({ code: null })),
}));
vi.mock('./useCodeLanguage', () => ({
  useCodeLanguage: () => ['java', vi.fn()],
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('firstLines', () => {
  it('starts at the first line with something on it and stops after the count', () => {
    expect(firstLines('\n\n  a = 1  \nb\nc\nd', 3)).toBe('  a = 1\nb\nc');
  });

  it('leaves no empty lines at the end', () => {
    expect(firstLines('a\r\n\r\n\r\nb', 3)).toBe('a');
  });

  it('gives nothing for code with only empty lines', () => {
    expect(firstLines(' \n\t\n', 6)).toBe('');
  });
});

describe('useCodePreview', () => {
  it("shows the student's saved code, at most six lines of it", async () => {
    vi.mocked(getSavedCode).mockResolvedValueOnce({ code: '1\n2\n3\n4\n5\n6\n7\n8' });
    const { result } = renderHook(() => useCodePreview('python', 'loops'));
    expect(result.current).toBeNull();
    await waitFor(() => expect(result.current).toBe('1\n2\n3\n4\n5\n6'));
    expect(getSavedCode).toHaveBeenCalledWith('python', 'loops', undefined);
    expect(fetchLessonCode).not.toHaveBeenCalled();
  });

  it("falls back to the lesson's starter when nothing is saved or the read fails", async () => {
    const first = renderHook(() => useCodePreview('python', 'loops'));
    await waitFor(() => expect(first.result.current).toBe('# starter\nprint("hi")'));
    expect(fetchLessonCode).toHaveBeenCalledWith('python', 'loops', 'en', undefined);

    vi.mocked(getSavedCode).mockRejectedValueOnce(new Error('offline'));
    const second = renderHook(() => useCodePreview('c', 'pointers'));
    await waitFor(() => expect(second.result.current).toBe('# starter\nprint("hi")'));
  });

  it('asks for the picked language on a course taught in several', async () => {
    const { result } = renderHook(() => useCodePreview('trees-graphs', 'bfs'));
    await waitFor(() => expect(result.current).not.toBeNull());
    expect(getSavedCode).toHaveBeenCalledWith('trees-graphs', 'bfs', 'java');
    expect(fetchLessonCode).toHaveBeenCalledWith('trees-graphs', 'bfs', 'en', 'java');
  });

  it('shows nothing for a terminal or a web lesson, and asks for nothing', async () => {
    const linux = renderHook(() => useCodePreview('linux', 'ls'));
    const web = renderHook(() => useCodePreview('web-dev', 'first-page'));
    await Promise.resolve();
    expect(linux.result.current).toBeNull();
    expect(web.result.current).toBeNull();
    expect(getSavedCode).not.toHaveBeenCalled();
  });

  it('shows nothing when neither the saved code nor the starter can be read', async () => {
    vi.mocked(fetchLessonCode).mockRejectedValueOnce(new Error('404'));
    const { result } = renderHook(() => useCodePreview('python', 'loops'));
    await waitFor(() => expect(fetchLessonCode).toHaveBeenCalled());
    await Promise.resolve();
    expect(result.current).toBeNull();
  });

  it("never shows one lesson's code for another", async () => {
    const { result, rerender } = renderHook(({ slug }) => useCodePreview('python', slug), {
      initialProps: { slug: 'loops' },
    });
    await waitFor(() => expect(result.current).not.toBeNull());
    vi.mocked(getSavedCode).mockReturnValueOnce(new Promise(() => {}));
    rerender({ slug: 'lists' });
    expect(result.current).toBeNull();
  });
});
