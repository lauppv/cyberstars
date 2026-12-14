// Intel hex, as avr-objcopy writes it for the build endpoint (#750), into the
// chip's program memory.

/** The ATmega328P's flash, 32 KB */
export const FLASH_BYTES = 0x8000;

/** The program a hex file holds, as the 16-bit words the CPU reads. Throws on a line that isn't hex */
export function parseHex(hex: string): Uint16Array {
  const bytes = new Uint8Array(FLASH_BYTES);
  let base = 0;
  let ended = false;
  for (const [index, raw] of hex.split('\n').entries()) {
    const line = raw.trim();
    if (!line) continue;
    if (ended) throw new Error(`Hex line ${index + 1}: data after the end`);
    if (!/^:([0-9A-Fa-f]{2})+$/.test(line))
      throw new Error(`Hex line ${index + 1}: not a hex record`);
    const record = Uint8Array.from(line.slice(1).match(/../g)!, (pair) => parseInt(pair, 16));
    const length = record[0];
    if (record.length !== length + 5) throw new Error(`Hex line ${index + 1}: wrong length`);
    if (record.reduce((sum, b) => (sum + b) & 0xff, 0) !== 0) {
      throw new Error(`Hex line ${index + 1}: wrong checksum`);
    }
    const address = (record[1] << 8) | record[2];
    const type = record[3];
    const data = record.subarray(4, 4 + length);
    if (type > 0x05) throw new Error(`Hex line ${index + 1}: unknown record type`);
    if ((type === 0x02 || type === 0x04) && length !== 2) {
      throw new Error(`Hex line ${index + 1}: an address record without its 2 bytes`);
    }
    if (type === 0x00) {
      if (base + address + length > FLASH_BYTES)
        throw new Error(`Hex line ${index + 1}: past the flash`);
      bytes.set(data, base + address);
    } else if (type === 0x01) {
      ended = true;
    } else if (type === 0x02) {
      base = ((data[0] << 8) | data[1]) * 16;
    } else if (type === 0x04) {
      base = ((data[0] << 8) | data[1]) * 0x10000;
    }
    // 0x03 and 0x05 name a start address, which the AVR doesn't use: it starts at 0
  }
  if (!ended) throw new Error('Hex file without an end record');
  return new Uint16Array(bytes.buffer);
}
