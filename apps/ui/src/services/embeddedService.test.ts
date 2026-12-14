import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchLessonWorld } from './embeddedService';

const json = (body: unknown, ok = true, type = 'application/json') =>
  Promise.resolve({
    ok,
    status: ok ? 200 : 404,
    headers: { get: (name: string) => (name === 'content-type' ? type : null) },
    json: () => Promise.resolve(body),
  });

afterEach(() => vi.unstubAllGlobals());

describe('fetchLessonWorld', () => {
  it("reads a lesson's world once a visit, filled as the simulation reads it", async () => {
    const fetchMock = vi.fn(() => json({ seconds: 5, devices: ['led'] }));
    vi.stubGlobal('fetch', fetchMock);
    const world = await fetchLessonWorld('embedded', 'blink');
    expect(world).toMatchObject({ seconds: 5, devices: ['led'], start: { x: 0, z: 0 } });
    expect(await fetchLessonWorld('embedded', 'blink')).toBe(world);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith('/lessons/embedded/blink-setup.json');
  });

  it('asks again after a failure: a missing file, the app page in its place or a broken world', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json(null, false)),
    );
    await expect(fetchLessonWorld('embedded', 'one')).rejects.toThrow(/404/);
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json(null, true, 'text/html')),
    );
    await expect(fetchLessonWorld('embedded', 'one')).rejects.toThrow(/Failed to load/);
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json({ seconds: 500 })),
    );
    await expect(fetchLessonWorld('embedded', 'one')).rejects.toThrow(/seconds/);
    vi.stubGlobal(
      'fetch',
      vi.fn(() => json({ seconds: 1 })),
    );
    await expect(fetchLessonWorld('embedded', 'one')).resolves.toMatchObject({ seconds: 1 });
  });
});
