import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockApi = { get: vi.fn(), put: vi.fn() };
vi.mock('./apiClient', () => ({ api: mockApi }));

const { getChecks, setCheck, getProjectText, getCode, saveCode, getWorkLangs } =
  await import('./projectsService');

function answer(body: string, init: { status?: number; type?: string } = {}) {
  return {
    ok: (init.status ?? 200) < 400,
    status: init.status ?? 200,
    headers: new Headers({ 'content-type': init.type ?? 'text/markdown' }),
    text: () => Promise.resolve(body),
  } as Response;
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

describe('projectsService', () => {
  it('reads the ticks', async () => {
    mockApi.get.mockResolvedValue([{ stepId: 'catalog' }]);
    expect(await getChecks()).toEqual([{ stepId: 'catalog' }]);
    expect(mockApi.get).toHaveBeenCalledWith('/api/projects/checks');
  });

  it('ticks and unticks a step', async () => {
    await setCheck('python', 'library-desk', 'list', false);
    expect(mockApi.put).toHaveBeenCalledWith('/api/projects/python/library-desk/steps/list', {
      checked: false,
    });
  });

  it('reads the student’s code for a project', async () => {
    mockApi.get.mockResolvedValue({ code: 'print(1)' });
    expect(await getCode('python', 'library-desk', 'ro')).toEqual({ code: 'print(1)' });
    expect(mockApi.get).toHaveBeenCalledWith('/api/projects/python/library-desk/code?lang=ro');
  });

  it('asks the languages the student has work kept in', async () => {
    mockApi.get.mockResolvedValue({ langs: ['en'] });
    expect(await getWorkLangs('python', 'library-desk')).toEqual({ langs: ['en'] });
    expect(mockApi.get).toHaveBeenCalledWith('/api/projects/python/library-desk/langs');
  });

  it('saves it, with a keepalive when the page is going', async () => {
    await saveCode('python', 'library-desk', 'ro', 'print(2)', { writer: 'tab', seq: 1 });
    expect(mockApi.put).toHaveBeenLastCalledWith(
      '/api/projects/python/library-desk/code',
      { code: 'print(2)', writer: 'tab', seq: 1, lang: 'ro' },
      undefined,
    );
    await saveCode('python', 'library-desk', 'en', 'print(3)', { writer: 'tab', seq: 2 }, true);
    expect(mockApi.put).toHaveBeenLastCalledWith(
      '/api/projects/python/library-desk/code',
      { code: 'print(3)', writer: 'tab', seq: 2, lang: 'en' },
      { keepalive: true },
    );
  });

  it('sends a save too big for keepalive as a plain request', async () => {
    const code = 'ă'.repeat(30_000);
    await saveCode('python', 'library-desk', 'en', code, { writer: 'tab', seq: 1 }, true);
    expect(mockApi.put).toHaveBeenLastCalledWith(
      '/api/projects/python/library-desk/code',
      { code, writer: 'tab', seq: 1, lang: 'en' },
      undefined,
    );
  });

  it('fetches a project’s text once a visit', async () => {
    const fetch = vi.fn().mockResolvedValue(answer('# text'));
    vi.stubGlobal('fetch', fetch);
    expect(await getProjectText('python', 'once')).toBe('# text');
    expect(await getProjectText('python', 'once')).toBe('# text');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith('/projects/python/once.md');
  });

  it('fetches the Romanian text from ro/', async () => {
    const fetch = vi.fn().mockResolvedValue(answer('# text'));
    vi.stubGlobal('fetch', fetch);
    expect(await getProjectText('python', 'once-ro', 'ro')).toBe('# text');
    expect(fetch).toHaveBeenCalledWith('/projects/python/ro/once-ro.md');
  });

  it('fails on a missing file, or the app page answered in its place, and tries again next time', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(answer('', { status: 404 }))
      .mockResolvedValueOnce(answer('<html>', { type: 'text/html' }))
      .mockResolvedValueOnce(answer('# text'));
    vi.stubGlobal('fetch', fetch);
    await expect(getProjectText('python', 'retry')).rejects.toThrow('404');
    await expect(getProjectText('python', 'retry')).rejects.toThrow();
    expect(await getProjectText('python', 'retry')).toBe('# text');
  });
});
