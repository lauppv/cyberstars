import { describe, it, expect } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import type { BuildResult } from '@cyberstars/shared/embeddedBuild';
import { LiveRunner } from './liveRun';
import { EmbeddedOutput } from './EmbeddedOutput';

const scenario = parseScenario({ seconds: 1 });
const runnerOf = (build: () => Promise<BuildResult>) =>
  new LiveRunner({
    build,
    createWorker: () => ({ postMessage: () => {}, onmessage: null, terminate: () => {} }),
  });

describe('EmbeddedOutput', () => {
  it('is the serial monitor until a build fails, then the compiler’s errors', async () => {
    const runner = runnerOf(async () => ({ errors: [{ line: 1, message: 'oops' }] }));
    render(<EmbeddedOutput runner={runner} />);
    expect(screen.getByText('Serial monitor')).toBeInTheDocument();
    await act(() => runner.run('x', scenario));
    expect(screen.getByText('Line 1: oops')).toBeInTheDocument();
  });

  it('says why a run didn’t start', async () => {
    const runner = runnerOf(async () => {
      throw new Error('Too many runs, wait a minute');
    });
    render(<EmbeddedOutput runner={runner} />);
    await act(() => runner.run('x', scenario));
    expect(screen.getByRole('alert')).toHaveTextContent('Too many runs, wait a minute');
  });
});
