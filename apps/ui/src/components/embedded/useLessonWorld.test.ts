import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import { useLessonWorld } from './useLessonWorld';
import * as embeddedService from '../../services/embeddedService';

vi.mock('../../services/embeddedService', () => ({ fetchLessonWorld: vi.fn() }));
const fetchWorld = vi.mocked(embeddedService.fetchLessonWorld);

beforeEach(() => fetchWorld.mockReset());

describe('useLessonWorld', () => {
  it('reads nothing for a lesson of another kind', () => {
    const { result } = renderHook(() => useLessonWorld('', 'print'));
    expect(result.current).toMatchObject({ world: null, failed: false });
    expect(fetchWorld).not.toHaveBeenCalled();
  });

  it('reads the lesson’s world, and again on a retry after it failed', async () => {
    const world = parseScenario({ seconds: 3, devices: ['led'] });
    fetchWorld.mockRejectedValueOnce(new Error('404')).mockResolvedValueOnce(world);
    const { result } = renderHook(() => useLessonWorld('embedded', 'blink'));
    await waitFor(() => expect(result.current.failed).toBe(true));
    act(() => result.current.retry());
    await waitFor(() => expect(result.current.world).toBe(world));
    expect(result.current.failed).toBe(false);
  });

  it('never shows one lesson’s world on another', async () => {
    const first = parseScenario({ seconds: 1 });
    fetchWorld.mockResolvedValueOnce(first).mockReturnValueOnce(new Promise(() => {}));
    const { result, rerender } = renderHook(({ slug }) => useLessonWorld('embedded', slug), {
      initialProps: { slug: 'one' },
    });
    await waitFor(() => expect(result.current.world).toBe(first));
    rerender({ slug: 'two' });
    expect(result.current.world).toBeNull();
  });
});
