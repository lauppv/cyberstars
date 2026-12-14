import { describe, it, expect } from 'vitest';
import { byPart, parseWiring } from './parseWiring';

describe('parseWiring', () => {
  it('reads each pin, the part it leads to and the way its signal goes', () => {
    expect(parseWiring('9 -> TRIG\n10 <- ECHO\n')).toEqual({
      wires: [
        { pin: 9, name: '9', part: 'distanceSensor', label: 'TRIG', direction: 'out' },
        { pin: 10, name: '10', part: 'distanceSensor', label: 'ECHO', direction: 'in' },
      ],
    });
  });

  it('reads the analog pins and the wire that goes both ways', () => {
    expect(parseWiring('  A4<->SDA\n\nA5 -> SCL  ')).toEqual({
      wires: [
        { pin: 18, name: 'A4', part: 'gyro', label: 'SDA', direction: 'both' },
        { pin: 19, name: 'A5', part: 'gyro', label: 'SCL', direction: 'out' },
      ],
    });
  });

  it.each([
    ['', 'it has no wire'],
    ['9 TRIG', '"9 TRIG" must read as "9 -> TRIG"'],
    ['D9 -> TRIG', "D9 isn't a pin"],
    ['20 -> TRIG', "there's no pin 20 on the board"],
    ['A6 -> OUT', "there's no pin A6 on the board"],
    ['14 <- OUT', 'write pin 14 as A0'],
    ['11 -> OUT', "pin 11 isn't wired on the rover"],
    ['9 -> ECHO', 'pin 9 goes to TRIG, not ECHO'],
    ['10 -> ECHO', 'write 10 <- ECHO'],
    ['13 -> +\n13 -> +', 'pin 13 is there twice'],
    [
      [
        '0 <- TX',
        '1 -> RX',
        '2 <- OUT',
        '3 <- OUT',
        '4 -> DIR',
        '5 -> SPEED',
        '6 -> SPEED',
        '7 -> DIR',
        '8 <- OUT',
      ].join('\n'),
      'it has more than 8 wires',
    ],
  ])('names what is wrong with %j', (source, problem) => {
    expect(parseWiring(source)).toEqual({ problem });
  });

  it('groups the wires by part, in the order each part first comes', () => {
    const read = parseWiring('9 -> TRIG\n13 -> +\n10 <- ECHO');
    if (!('wires' in read)) throw new Error(read.problem);
    expect(byPart(read.wires).map((g) => [g.part, g.wires.map((w) => w.label)])).toEqual([
      ['distanceSensor', ['TRIG', 'ECHO']],
      ['led', ['+']],
    ]);
  });
});
