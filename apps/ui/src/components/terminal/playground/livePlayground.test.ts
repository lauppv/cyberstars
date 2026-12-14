import { describe, it, expect, vi, afterEach } from 'vitest';
import { holdUnsaved } from '../files/leaveGuard';
import { startOnly, stopped } from './livePlayground';

afterEach(() => {
  for (const id of ['a', 'b']) {
    stopped(id);
    holdUnsaved(id, null);
  }
  vi.restoreAllMocks();
});

describe('startOnly', () => {
  it('stops the one running before without asking when it holds nothing unsaved', () => {
    const confirm = vi.spyOn(window, 'confirm');
    const stopA = vi.fn();
    expect(startOnly('a', stopA)).toBe(true);
    expect(startOnly('b', vi.fn())).toBe(true);
    expect(stopA).toHaveBeenCalledTimes(1);
    expect(confirm).not.toHaveBeenCalled();
  });

  it('asks before the one running drops unsaved changes, and keeps it when told to', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const stopA = vi.fn();
    startOnly('a', stopA);
    holdUnsaved('a', 'home.html');

    expect(startOnly('b', vi.fn())).toBe(false);
    expect(stopA).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    expect(startOnly('b', vi.fn())).toBe(true);
    expect(stopA).toHaveBeenCalledTimes(1);
  });
});
