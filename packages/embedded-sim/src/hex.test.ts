import { describe, it, expect } from 'vitest';
import { parseHex } from './hex.js';

/** A record with its checksum */
function record(type: number, address: number, data: number[]): string {
  const bytes = [data.length, address >> 8, address & 0xff, type, ...data];
  const sum = (0x100 - (bytes.reduce((a, b) => a + b, 0) & 0xff)) & 0xff;
  return ':' + [...bytes, sum].map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join('');
}
const END = ':00000001FF';

describe('parseHex', () => {
  it('puts the data at its address as little-endian words', () => {
    const program = parseHex([record(0, 2, [0x0c, 0x94, 0x34, 0x00]), END].join('\n'));
    expect(program[1]).toBe(0x940c);
    expect(program[2]).toBe(0x0034);
    expect(program[0]).toBe(0);
  });

  it('follows an extended segment address', () => {
    const program = parseHex(
      [record(2, 0, [0x01, 0x00]), record(0, 0, [0x01, 0x02]), END].join('\r\n'),
    );
    expect(program[0x1000 / 2]).toBe(0x0201);
  });

  it('refuses what is not a hex file', () => {
    expect(() => parseHex('hello\n' + END)).toThrow('line 1: not a hex record');
    expect(() => parseHex(record(0, 0, [1]))).toThrow('without an end record');
    expect(() => parseHex(':0100000001FF\n' + END)).toThrow('wrong checksum');
    expect(() => parseHex(':020000000101\n' + END)).toThrow('wrong length');
    expect(() => parseHex([END, record(0, 0, [1])].join('\n'))).toThrow('data after the end');
    expect(() => parseHex([record(4, 0, [0x00, 0x01]), record(0, 0, [1]), END].join('\n'))).toThrow(
      'past the flash',
    );
    expect(() => parseHex([':00000004FC', END].join('\n'))).toThrow('without its 2 bytes');
    expect(() => parseHex([record(2, 0, [0x01]), END].join('\n'))).toThrow('without its 2 bytes');
    expect(() => parseHex([record(6, 0, []), END].join('\n'))).toThrow('unknown record type');
  });

  it('ignores a start address record', () => {
    expect(parseHex([record(5, 0, [0, 0, 0, 0]), END].join('\n'))[0]).toBe(0);
  });
});
