import {
  PIN_COUNT,
  WIRES,
  pinName,
  type Part,
  type WireDirection,
} from '@cyberstars/embedded-sim/wiring';

// An embedded lesson's ```wiring fence: the pins the lesson talks about, a
// line each, with the way the signal goes and the name of the part's pin it
// meets:
//
//   ```wiring
//   9 -> TRIG
//   10 <- ECHO
//   ```
//
// `->` goes out of the board, `<-` comes into it, `<->` goes both ways. A pin
// is 0-13 or A0-A5, and it is wired as the rover is in every lesson
// (WIRES), so the fence only says what the picture shows; the part comes
// from the pin. A fence that doesn't read gets a reason, which the content
// check prints and the lesson shows the fence as plain text for.

export interface WiringLine {
  pin: number;
  /** As the Uno prints it, 9 or A0 */
  name: string;
  part: Part;
  label: string;
  direction: WireDirection;
}

export type WiringReading = { wires: WiringLine[] } | { problem: string };

const LINE = /^(\w+)\s*(<->|->|<-)\s*(\S+)$/;
const ARROWS: Record<string, WireDirection> = { '->': 'out', '<-': 'in', '<->': 'both' };
const ARROW_OF: Record<WireDirection, string> = { out: '->', in: '<-', both: '<->' };
const WIRES_MAX = 8;

// A pin as a sketch may write it, or why it isn't one
export function readPin(written: string): number | string {
  const analog = /^A(\d)$/.exec(written);
  if (analog) {
    const pin = 14 + Number(analog[1]);
    return pin < PIN_COUNT ? pin : `there's no pin ${written} on the board`;
  }
  if (!/^\d{1,2}$/.test(written)) return `${written} isn't a pin`;
  const pin = Number(written);
  if (pin >= PIN_COUNT) return `there's no pin ${written} on the board`;
  if (pin >= 14) return `write pin ${written} as ${pinName(pin)}`;
  return pin;
}

export function parseWiring(source: string): WiringReading {
  const wires: WiringLine[] = [];
  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const match = LINE.exec(line);
    if (!match) return { problem: `"${line}" must read as "9 -> TRIG"` };
    const [, written, arrow, label] = match;
    const pin = readPin(written);
    if (typeof pin === 'string') return { problem: pin };
    const wire = WIRES[pin];
    if (!wire) return { problem: `pin ${written} isn't wired on the rover` };
    if (label !== wire.label) {
      return { problem: `pin ${written} goes to ${wire.label}, not ${label}` };
    }
    if (ARROWS[arrow] !== wire.direction) {
      return { problem: `write ${written} ${ARROW_OF[wire.direction]} ${wire.label}` };
    }
    if (wires.some((w) => w.pin === pin)) return { problem: `pin ${written} is there twice` };
    wires.push({ pin, name: pinName(pin), ...wire });
  }
  if (!wires.length) return { problem: 'it has no wire' };
  if (wires.length > WIRES_MAX) return { problem: `it has more than ${WIRES_MAX} wires` };
  return { wires };
}

// The wires a part gets, in the order its first one comes, so each part is
// drawn once with its wires together
export function byPart(wires: WiringLine[]): { part: Part; wires: WiringLine[] }[] {
  const groups: { part: Part; wires: WiringLine[] }[] = [];
  for (const wire of wires) {
    const group = groups.find((g) => g.part === wire.part);
    if (group) group.wires.push(wire);
    else groups.push({ part: wire.part, wires: [wire] });
  }
  return groups;
}
