import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WiringPicture } from './WiringPicture';
import { parseWiring, type WiringLine } from './parseWiring';

function wires(source: string): WiringLine[] {
  const read = parseWiring(source);
  if (!('wires' in read)) throw new Error(read.problem);
  return read.wires;
}

describe('WiringPicture', () => {
  it('draws each pin, its wire and its part once, with the wires in words', () => {
    const { container } = render(<WiringPicture wires={wires('9 -> TRIG\n13 -> +\n10 <- ECHO')} />);
    expect(screen.getByText('The wiring')).toBeInTheDocument();
    expect(
      [...container.querySelectorAll('[data-pin]')].map((p) => p.getAttribute('data-pin')),
    ).toEqual(['9', '10', '13']);
    expect([...container.querySelectorAll('[data-part]')].map((p) => p.textContent)).toEqual([
      'TRIGECHODistance sensor',
      '+LED',
    ]);
    expect(screen.getByText('Pin 10 ← ECHO (Distance sensor)')).toBeInTheDocument();
  });

  it('points each wire the way its signal goes', () => {
    const { container } = render(
      <WiringPicture wires={wires('A4 <-> SDA\nA5 -> SCL\nA0 <- OUT')} />,
    );
    const heads = (direction: string) =>
      container.querySelector(`[data-wire="${direction}"]`)!.querySelectorAll('svg').length;
    expect(heads('both')).toBe(2);
    expect(heads('out')).toBe(1);
    expect(heads('in')).toBe(1);
  });
});
