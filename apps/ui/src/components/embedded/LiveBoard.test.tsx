import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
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
    line: null,
    gyro: null,
    battery: null,
    asleep: null,
    pressed: false,
    ping: null,
    serial: '',
    scope: null,
    rover: {
      x: 0,
      z: 0,
      heading: 0,
      left: 0,
      right: 0,
      crashed: false,
      crashedInto: null,
      bumping: false,
      tipped: false,
      y: 0,
      pitch: 0,
      roll: 0,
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

  it('says a wire that comes in floats instead of a level, and not one that goes out', () => {
    const floating = frame({});
    floating.floating[PIN.BUTTON] = true;
    floating.floating[PIN.LED] = true;
    const { container } = render(<LiveBoard devices={['button', 'led']} frame={floating} />);
    expect([...container.querySelectorAll('[data-reading]')].map((r) => r.textContent)).toEqual([
      'floats',
      'LOW',
    ]);
  });

  it('presses the button while the mouse or a key holds it, and shows it pressed', () => {
    const onPress = vi.fn();
    const { rerender } = render(
      <LiveBoard devices={['button']} frame={frame({})} onPress={onPress} />,
    );
    const button = screen.getByRole('button', { name: 'Press the button' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    fireEvent.pointerDown(button, { button: 0, pointerId: 1 });
    fireEvent.pointerUp(button, { pointerId: 1 });
    fireEvent.keyDown(button, { key: ' ' });
    fireEvent.keyDown(button, { key: ' ', repeat: true });
    fireEvent.keyUp(button, { key: ' ' });
    expect(onPress.mock.calls.map(([down]) => down)).toEqual([true, false, true, false]);
    rerender(
      <LiveBoard
        devices={['button']}
        frame={{ ...frame({ [PIN.BUTTON]: { level: 0 } }), pressed: true }}
        onPress={onPress}
      />,
    );
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });

  it('leaves the button off while no run goes', () => {
    render(<LiveBoard devices={['button']} frame={null} />);
    expect(screen.getByRole('button', { name: 'Press the button' })).toBeDisabled();
  });

  it('draws the gyroscope and the line sensor only when wired, with what they read', () => {
    const now = {
      ...frame({}),
      line: 4.6,
      gyro: { turn: 23.4, pitch: -0.2, roll: -15.6 },
    };
    const { container, rerender } = render(
      <LiveBoard devices={['gyro', 'lineSensor']} frame={now} />,
    );
    expect(container.querySelector('[data-analog="line"]')).toHaveTextContent('4.60 V · 942');
    expect(container.querySelector('[data-gyro]')).toHaveTextContent('23°/s · nose 0° · side -16°');
    expect(container.querySelector('[data-pin="A4"]')).not.toBeNull();
    rerender(<LiveBoard devices={['led']} frame={now} />);
    expect(container.querySelector('[data-gyro]')).toBeNull();
    expect(container.querySelector('[data-analog="line"]')).toBeNull();
  });

  it('says what the bumper, the distance sensor and the analog sensors read', () => {
    const now = {
      ...frame({}),
      analog: { light: 3, battery: 4.1 },
      ping: {
        seconds: 0.9,
        from: { x: 0, z: 0.47 },
        heading: 0,
        hit: { x: 0, z: 1.6 },
        distance: 1.13,
      },
      rover: { ...frame({}).rover, bumping: true },
    };
    const { container, rerender } = render(
      <LiveBoard devices={['bumper', 'distanceSensor', 'lightSensor', 'battery']} frame={now} />,
    );
    expect(container.querySelector('[data-bumper]')).toHaveTextContent('Touching a rock');
    expect(container.querySelector('[data-distance]')).toHaveTextContent('113 cm away');
    expect(container.querySelector('[data-analog="light"]')).toHaveTextContent('3.00 V · 614');
    expect(container.querySelector('[data-analog="battery"]')).toHaveTextContent('4.10 V · 839');
    rerender(
      <LiveBoard
        devices={['bumper', 'distanceSensor']}
        frame={{ ...now, ping: { ...now.ping, hit: null, distance: null }, rover: frame({}).rover }}
      />,
    );
    expect(container.querySelector('[data-bumper]')).toHaveTextContent('Free');
    expect(container.querySelector('[data-distance]')).toHaveTextContent('Nothing within 4 m');
    rerender(<LiveBoard devices={['distanceSensor']} frame={null} />);
    expect(container.querySelector('[data-distance]')).toHaveTextContent('No ping yet');
  });
});
