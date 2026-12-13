import { describe, it, expect, vi, afterEach } from 'vitest';

async function load(base: string) {
  vi.resetModules();
  vi.stubEnv('BASE_URL', base);
  return import('./basePath');
}

afterEach(() => vi.unstubAllEnvs());

describe('basePath', () => {
  it('changes nothing on the site itself', async () => {
    const { withBase, appPath } = await load('/');
    expect(withBase('/lessons/python/print.md')).toBe('/lessons/python/print.md');
    expect(appPath('/ro/courses')).toBe('/ro/courses');
  });

  it('puts a preview’s folder in front and takes it off again', async () => {
    const { withBase, appPath } = await load('/cyberstars/pr-preview/pr-12/');
    expect(withBase('/curriculum.json')).toBe('/cyberstars/pr-preview/pr-12/curriculum.json');
    expect(appPath('/cyberstars/pr-preview/pr-12/ro/courses')).toBe('/ro/courses');
    expect(appPath('/cyberstars/pr-preview/pr-12/')).toBe('/');
    expect(appPath('/cyberstars/pr-preview/pr-12')).toBe('/');
    // Another preview's address is not this one's
    expect(appPath('/cyberstars/pr-preview/pr-123/courses')).toBe(
      '/cyberstars/pr-preview/pr-123/courses',
    );
  });
});
