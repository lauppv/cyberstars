import { StrictMode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import { useRunWait } from '../../hooks/useRunWait';
import { ApiClientError } from '../../services/apiClient';
import { useLiveRunner } from './useLiveRun';

const build = vi.hoisted(() => vi.fn());
vi.mock('../../services/embeddedService', () => ({ buildSketch: build }));
vi.mock('../../services/runsService', () => ({ isRunWaiting: async () => ({ waiting: true }) }));

const busy = new ApiClientError(503, 'The server is busy right now, please try again in a moment');
const scenario = parseScenario({ seconds: 10 });

afterEach(() => build.mockReset());

it('leaves Try again when the server turns the build away', async () => {
  build.mockRejectedValue(busy);
  const notice = renderHook(() => useRunWait());
  // StrictMode mounts it twice, as the app does in development
  const { result, unmount } = renderHook(() => useLiveRunner(), { wrapper: StrictMode });
  await act(() => result.current.run('', scenario));
  expect(notice.result.current).toMatchObject({ kind: 'busy' });
  unmount();
  expect(notice.result.current).toBeNull();
});

it('leaves no notice for a build turned away after its page was left', async () => {
  let turnAway: () => void = () => {};
  build.mockReturnValue(new Promise((_, reject) => (turnAway = () => reject(busy))));
  const notice = renderHook(() => useRunWait());
  const { result, unmount } = renderHook(() => useLiveRunner(), { wrapper: StrictMode });
  const run = result.current.run('', scenario);
  unmount();
  await act(async () => {
    turnAway();
    await run;
  });
  expect(notice.result.current).toBeNull();
});
