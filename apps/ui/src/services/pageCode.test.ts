import { describe, it, expect, vi, beforeAll, beforeEach, afterEach } from 'vitest';
import { loadInPlace, startOver, startOverOnMissingCode } from './pageCode';

const reload = vi.fn();

// As Vite's own wrapper around import() fails: the event, then the same error
function missingFile(): Promise<never> {
  const err = new Error('Failed to fetch dynamically imported module');
  return Promise.reject(err).catch((reason: Error) => {
    window.dispatchEvent(Object.assign(new Event('vite:preloadError'), { payload: reason }));
    throw reason;
  });
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 5));

beforeAll(() => startOverOnMissingCode());

beforeEach(() => {
  sessionStorage.clear();
  reload.mockClear();
  vi.stubGlobal('location', { ...window.location, reload });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('a file of the app that cannot be fetched', () => {
  it("starts the page over, as for another page's code", async () => {
    await missingFile().catch(() => {});
    await settle();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('leaves the page alone when whoever asked shows the failure in place', async () => {
    await expect(loadInPlace(missingFile)).rejects.toThrow('Failed to fetch');
    await settle();
    expect(reload).not.toHaveBeenCalled();
  });

  it('still starts over for another file that fails at the same time', async () => {
    await Promise.allSettled([loadInPlace(missingFile), missingFile()]);
    await settle();
    expect(reload).toHaveBeenCalledTimes(1);
  });
});

describe('startOver', () => {
  it('reloads once a minute at most and says whether it did', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1_000_000);
    expect(startOver()).toBe(true);
    now.mockReturnValue(1_030_000);
    expect(startOver()).toBe(false);
    now.mockReturnValue(1_061_000);
    expect(startOver()).toBe(true);
    expect(reload).toHaveBeenCalledTimes(2);
  });

  it('does not reload where it could not remember it did', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(startOver()).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });
});
