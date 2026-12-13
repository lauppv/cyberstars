import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SkipTourButton } from './SkipTourButton';

describe('SkipTourButton', () => {
  it('skips once, then waits for the server', () => {
    const onSkip = vi.fn(() => new Promise<void>(() => {}));
    render(<SkipTourButton onSkip={onSkip} />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip intro' }));
    expect(onSkip).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Skip intro' })).toBeDisabled();
  });

  it('says so when skipping fails and lets the student try again', async () => {
    const onSkip = vi.fn().mockRejectedValue(new Error('offline'));
    render(<SkipTourButton onSkip={onSkip} />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip intro' }));
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't skip the intro.");
    expect(screen.getByRole('button', { name: 'Skip intro' })).toBeEnabled();
  });
});
