import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { PIN } from '@cyberstars/embedded-sim/wiring';
import { LiveBoard } from './LiveBoard';

function frame(pins: Record<number, { level?: 0 | 1; duty?: number }>): Frame {
  const levels = new Array<0 | 1>(20).fill(0);
  const duty = new Array<number>(20).fill(0);
  for (const [pin, { level = 0, duty: share = level }] of Object.entries(pins)) {
    levels[Number(pin)] = level;
    duty[Number(pin)] = share;
  }
  return {
    seconds: 1,
    levels,
    duty,
    outputs: new Array(20).fill(true),
    floating: new Array(20).fill(false),
    analog: {},
    pressed: false,
    ping: null,
    serial: '',
    rover: {
      x: 0,
      z: 0,
      heading: 0,
      left: 0,
      right: 0,
      crashed: false,
      crashedInto: null,
      bumping: false,
    },
    pace: 1,
    done: false,
  };
}

describe('LiveBoard', () => {
  it('draws only what the lesson’s world wires: one LED, off before a run', () => {
    const { container } = render(<LiveBoard devices={['led']} frame={null} />);
    expect(
      [...container.querySelectorAll('[data-pin]')].map((p) => p.getAttribute('data-pin')),
    ).toEqual(['13']);
    expect(
      [...container.querySelectorAll('[data-part]')].map((p) => p.getAttribute('data-part')),
    ).toEqual(['led']);
    expect(container.querySelector('[data-pin="13"]')).toHaveAttribute('data-level', '0');
    expect(container.querySelector('[data-glow]')).toHaveAttribute('data-glow', '0.00');
    expect(screen.getByText('LOW')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-reading]')).toHaveLength(1);
  });

  it('lights the LED with its pin, as brightly as its PWM says', () => {
    const { container, rerender } = render(
      <LiveBoard devices={['led']} frame={frame({ [PIN.LED]: { level: 1 } })} />,
    );
    expect(container.querySelector('[data-pin="13"]')).toHaveAttribute('data-level', '1');
    expect(container.querySelector('[data-glow]')).toHaveAttribute('data-glow', '1.00');
    expect(screen.getByText('HIGH')).toBeInTheDocument();

    rerender(
      <LiveBoard devices={['led']} frame={frame({ [PIN.LED]: { level: 0, duty: 0.25 } })} />,
    );
    expect(container.querySelector('[data-glow]')).toHaveAttribute('data-glow', '0.25');
    expect(screen.getByText('25%')).toBeInTheDocument();
  });

  it('says each motor’s way and speed from its direction pin and its PWM', () => {
    const { container } = render(
      <LiveBoard
        devices={['motors', 'led']}
        frame={frame({
          [PIN.MOTOR_DIR_LEFT]: { level: 1 },
          [PIN.MOTOR_SPEED_LEFT]: { level: 1, duty: 0.78 },
          [PIN.MOTOR_DIR_RIGHT]: { level: 0 },
          [PIN.MOTOR_SPEED_RIGHT]: { level: 0, duty: 0.4 },
        })}
      />,
    );
    expect(
      [...container.querySelectorAll('[data-pin]')].map((p) => p.getAttribute('data-pin')),
    ).toEqual(['4', '5', '6', '7', '13']);
    expect([...container.querySelectorAll('[data-motor]')].map((m) => m.textContent)).toEqual([
      'Forward 78%',
      'Backward 40%',
    ]);
    expect(screen.getByText('78%')).toBeInTheDocument();
  });

  it('stops a motor whose speed pin is low', () => {
    const { container } = render(
      <LiveBoard devices={['motors']} frame={frame({ [PIN.MOTOR_DIR_LEFT]: { level: 1 } })} />,
    );
    expect([...container.querySelectorAll('[data-motor]')].map((m) => m.textContent)).toEqual([
      'Stopped',
      'Stopped',
    ]);
  });

  it('says so when nothing is wired', () => {
    render(<LiveBoard devices={[]} frame={null} />);
    expect(screen.getByText('Nothing is wired to the board in this lesson.')).toBeInTheDocument();
  });
});
