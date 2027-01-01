import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { inLine, isWaiting, timeLines, waitKey } from './run-waits.js';

describe('waitKey', () => {
  it("keys a request by its owner and the page's id", () => {
    expect(waitKey('user:1', 'a1-b2')).toBe('user:1|a1-b2');
  });

  it('gives no key without an owner or a usable id', () => {
    expect(waitKey(null, 'a1')).toBeNull();
    expect(waitKey('user:1', undefined)).toBeNull();
    expect(waitKey('user:1', '')).toBeNull();
    expect(waitKey('user:1', 'a|b')).toBeNull();
    expect(waitKey('user:1', 'x'.repeat(65))).toBeNull();
  });
});

describe('inLine', () => {
  it('counts a request as waiting from joining the line until it gets its slot', async () => {
    let grant: (release: () => void) => void = () => {};
    const slot = inLine('user:1|r', (onWait) => {
      onWait();
      return new Promise<() => void>((resolve) => (grant = resolve));
    });
    expect(isWaiting('user:1|r')).toBe(true);
    // Another owner asking with the same id learns nothing
    expect(isWaiting('user:2|r')).toBe(false);

    grant(() => {});
    await slot;
    expect(isWaiting('user:1|r')).toBe(false);
  });

  it('stops counting it when it gives up', async () => {
    const slot = inLine('user:1|gone', (onWait) => {
      onWait();
      return Promise.reject(new Error('busy'));
    });
    await expect(slot).rejects.toThrow('busy');
    expect(isWaiting('user:1|gone')).toBe(false);
  });

  it('never counts a request that got its slot at once, or one with no key', async () => {
    await inLine('user:1|fast', async () => () => {});
    expect(isWaiting('user:1|fast')).toBe(false);

    let waitingMeanwhile = true;
    await inLine(null, async (onWait) => {
      onWait();
      waitingMeanwhile = isWaiting(null);
      return () => {};
    });
    expect(waitingMeanwhile).toBe(false);
  });
});

describe('timeLines', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  it('adds up the lines the work waited in, apart from the rest of it', async () => {
    const line = (ms: number) => inLine(null, () => sleep(ms));
    const timed = timeLines(async () => {
      await line(40);
      await sleep(60);
      await line(40);
      return 'verdict';
    });
    await vi.advanceTimersByTimeAsync(140);
    expect(await timed).toEqual({ result: 'verdict', waitMs: 80, totalMs: 140 });
  });

  it("never counts another request's line", async () => {
    const both = Promise.all([
      timeLines(() => sleep(30)),
      timeLines(() => inLine(null, () => sleep(30))),
    ]);
    await vi.advanceTimersByTimeAsync(30);
    expect((await both).map((timed) => timed.waitMs)).toEqual([0, 30]);
  });

  it('hands a failure on', async () => {
    await expect(timeLines(() => Promise.reject(new Error('busy')))).rejects.toThrow('busy');
  });
});
