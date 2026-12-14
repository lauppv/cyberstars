import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SignalFilm } from './SignalFilm';
import { parseSignal, type Signal } from './parseSignal';

function signal(source: string): Signal {
  const read = parseSignal(source);
  if (!('signal' in read)) throw new Error(read.problem);
  return read.signal;
}

describe('SignalFilm', () => {
  it('draws each signal with its name and the lengths it asks for, its levels in words', () => {
    const { container } = render(
      <SignalFilm
        signal={signal(
          'caption: Uses `pulseIn`.\nTRIG: LOW 100us, HIGH [10us], LOW\nECHO: LOW 460us, HIGH [1.2ms], LOW 340us',
        )}
      />,
    );
    expect(screen.getByText('Signals over time')).toBeInTheDocument();
    expect(screen.getByText('pulseIn').tagName).toBe('CODE');
    expect(
      [...container.querySelectorAll('[data-line]')].map((g) => g.getAttribute('data-line')),
    ).toEqual(['TRIG', 'ECHO']);
    expect([...container.querySelectorAll('[data-label]')].map((l) => l.textContent)).toEqual([
      '10 µs',
      '1.2 ms',
    ]);
    expect(screen.getByText('TRIG: LOW 100 µs, HIGH 10 µs, LOW')).toBeInTheDocument();
    // the guides across the lines at every edge, and no steps to turn
    expect(container.querySelectorAll('line')).toHaveLength(4);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('turns its steps with Previous and Next, saying each caption', () => {
    render(
      <SignalFilm
        signal={signal(
          'step: Slow.\nSPEED: (HIGH 0.5ms, LOW 1.5ms) x2\nstep: Fast.\nSPEED: (HIGH 1.5ms, LOW 0.5ms) x2',
        )}
      />,
    );
    expect(screen.getByText('Slow.')).toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('Fast.')).toBeInTheDocument();
    expect(screen.getByText('SPEED: (HIGH 1.5 ms, LOW 0.5 ms) × 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(screen.getByText('Slow.')).toBeInTheDocument();
  });
});
