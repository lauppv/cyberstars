import { readPin } from './parseWiring';

// An embedded lesson's ```signal fence: signals over time, a line each, the
// pin's name and its levels, each with how long it lasts. A length in
// brackets is written on the picture; a group in brackets with xN is played
// N times (its lengths written on the first time only); the last level of a
// line may have no length, and lasts until the longest line ends:
//
//   ```signal
//   caption: The sensor answers with a pulse as long as the sound's trip.
//   TRIG: LOW 100us, HIGH [10us], LOW
//   ECHO: LOW 460us, HIGH [1.2ms], LOW 340us
//   ```
//
// With steps, played with Previous and Next, every step has a line `step:`
// with its caption, then the same signals:
//
//   ```signal
//   step: A quarter of the time on: the motor turns slowly.
//   SPEED: (HIGH [0.5ms], LOW 1.5ms) x4
//   step: Half the time on: faster.
//   SPEED: (HIGH [1ms], LOW 1ms) x4
//   ```
//
// Lengths are in us, ms or s; a name stays as the code writes it, so a
// Romanian lesson changes only the captions. A fence that doesn't read gets
// a reason, which the content check prints and the lesson shows the fence
// as plain text for.

type Level = 0 | 1;

/** A level from start to end, in microseconds from the left of the picture */
interface SignalSegment {
  level: Level;
  start: number;
  end: number;
  /** Its length as written, when the picture shows it: "10 µs" */
  label?: string;
}

interface SignalLine {
  name: string;
  segments: SignalSegment[];
  /** The line in words, for a screen reader and the static page: "LOW 100 µs, HIGH 10 µs, LOW" */
  words: string;
}

export interface SignalFrame {
  caption?: string;
  lines: SignalLine[];
  /** Microseconds the frame's lines last */
  length: number;
}

export interface Signal {
  caption?: string;
  frames: SignalFrame[];
  /** The longest frame, which sets the time a picture's width stands for */
  length: number;
}

export type SignalReading = { signal: Signal } | { problem: string };

const NAME = /^[A-Z0-9][A-Z0-9_]{0,7}$/;
const LEVEL = /^(HIGH|LOW)(?:\s+(\[?)(\d+(?:\.\d+)?)(us|ms|s)(\]?))?$/;
const GROUP = /^\(([^()]*)\)\s*x(\d+)$/;
const UNIT = { us: 1, ms: 1_000, s: 1_000_000 } as const;
const SHOWN_UNIT = { us: 'µs', ms: 'ms', s: 's' } as const;

const LINES_MAX = 4;
const STEPS_MAX = 12;
const REPEAT_MAX = 50;
const SEGMENTS_MAX = 200;
const CAPTION_MAX = 280;
const STEP_MAX = 140;

interface Piece {
  level: Level;
  /** Null for the open level at a line's end */
  length: number | null;
  label?: string;
  words: string;
}

// The items of a line, split on the commas outside brackets
function items(body: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '(') depth++;
    else if (body[i] === ')') depth--;
    else if (body[i] === ',' && depth === 0) {
      out.push(body.slice(from, i).trim());
      from = i + 1;
    }
  }
  out.push(body.slice(from).trim());
  return out;
}

function readLevel(text: string): Piece | string {
  const match = LEVEL.exec(text);
  if (!match || !!match[2] !== !!match[5]) {
    return `"${text}" must read as "HIGH 10us", "LOW [2ms]" or a last "LOW"`;
  }
  const [, word, , amount, unit] = match;
  const level: Level = word === 'HIGH' ? 1 : 0;
  if (amount === undefined) return { level, length: null, words: word };
  const length = Number(amount) * UNIT[unit as keyof typeof UNIT];
  if (!(length > 0)) return `"${text}" lasts no time`;
  const shown = `${amount} ${SHOWN_UNIT[unit as keyof typeof SHOWN_UNIT]}`;
  return { level, length, words: `${word} ${shown}`, ...(match[2] ? { label: shown } : {}) };
}

// A line's levels in order, each group played out, and the line in words
function readLine(body: string): { pieces: Piece[]; words: string } | string {
  const pieces: Piece[] = [];
  const words: string[] = [];
  const written = items(body);
  for (const [i, item] of written.entries()) {
    const group = GROUP.exec(item);
    if (group) {
      const times = Number(group[2]);
      if (times < 2 || times > REPEAT_MAX) return `a group plays 2 to ${REPEAT_MAX} times`;
      const inner: Piece[] = [];
      for (const text of items(group[1])) {
        const piece = readLevel(text);
        if (typeof piece === 'string') return piece;
        if (piece.length === null) return 'every level of a group needs a length';
        inner.push(piece);
      }
      for (let n = 0; n < times; n++) {
        pieces.push(...inner.map((piece) => (n ? { ...piece, label: undefined } : piece)));
      }
      words.push(`(${inner.map((p) => p.words).join(', ')}) × ${times}`);
      continue;
    }
    if (item.includes('(') || item.includes(')')) {
      return `"${item}" must read as "(HIGH 1ms, LOW 1ms) x4"`;
    }
    const piece = readLevel(item);
    if (typeof piece === 'string') return piece;
    if (piece.length === null && i < written.length - 1) {
      return `only the last level of a line may go without a length`;
    }
    pieces.push(piece);
    words.push(piece.words);
  }
  if (pieces.length > SEGMENTS_MAX) return `a line has more than ${SEGMENTS_MAX} levels`;
  return { pieces, words: words.join(', ') };
}

// "1.2 ms" for a problem's words
function shownLength(us: number): string {
  if (us < 1_000) return `${Number(us.toFixed(3))} µs`;
  if (us < 1_000_000) return `${Number((us / 1_000).toFixed(3))} ms`;
  return `${Number((us / 1_000_000).toFixed(3))} s`;
}

// A frame's lines laid out in time: the closed ones as long as each other,
// the open ones filled to that length
function layFrame(
  lines: { name: string; pieces: Piece[]; words: string }[],
  caption: string | undefined,
): SignalFrame | string {
  const fixed = lines.map(({ pieces }) => pieces.reduce((sum, p) => sum + (p.length ?? 0), 0));
  const length = Math.max(...fixed);
  const close = (a: number, b: number) => Math.abs(a - b) <= length * 1e-9;
  const laid: SignalLine[] = [];
  for (const [i, { name, pieces, words }] of lines.entries()) {
    const open = pieces[pieces.length - 1].length === null;
    if (open && close(fixed[i], length)) return `${name}'s last level has no time left to last`;
    if (!open && !close(fixed[i], length)) {
      const longest = lines[fixed.indexOf(length)].name;
      return `${name} lasts ${shownLength(fixed[i])} but ${longest} ${shownLength(length)}: make them as long, or leave ${name}'s last level without a length`;
    }
    const segments: SignalSegment[] = [];
    let at = 0;
    for (const [j, piece] of pieces.entries()) {
      // A closed line's sum can be a hair off the frame's (0.1 + 0.2), so
      // its last level ends exactly where the frame does
      const last = j === pieces.length - 1;
      const end = piece.length === null || last ? length : at + piece.length;
      segments.push({
        level: piece.level,
        start: at,
        end,
        ...(piece.label ? { label: piece.label } : {}),
      });
      at = end;
    }
    laid.push({ name, segments, words });
  }
  return { ...(caption ? { caption } : {}), lines: laid, length };
}

export function parseSignal(source: string): SignalReading {
  let caption: string | undefined;
  const steps: { caption?: string; lines: { name: string; pieces: Piece[]; words: string }[] }[] =
    [];
  let stepped = false;
  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const colon = line.indexOf(':');
    if (colon < 0) return { problem: `"${line}" must start with a name and a colon` };
    const key = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    if (key === 'caption') {
      if (caption !== undefined || steps.length) {
        return { problem: 'its caption comes once, on the first line' };
      }
      if (!value) return { problem: 'its caption has no words' };
      if (value.length > CAPTION_MAX) {
        return { problem: `its caption is longer than ${CAPTION_MAX} characters` };
      }
      caption = value;
    } else if (key === 'step') {
      if (!stepped && steps.length) return { problem: 'with steps, every step starts with step:' };
      if (!value) return { problem: `step ${steps.length + 1} has no caption` };
      if (value.length > STEP_MAX) {
        return {
          problem: `step ${steps.length + 1}'s caption is longer than ${STEP_MAX} characters`,
        };
      }
      stepped = true;
      steps.push({ caption: value, lines: [] });
    } else {
      if (!NAME.test(key)) {
        return { problem: `${key} must be a name in capitals of at most 8, as TRIG or A0` };
      }
      if (/^(\d+|A\d)$/.test(key)) {
        const pin = readPin(key);
        if (typeof pin === 'string') return { problem: pin };
      }
      if (!steps.length) steps.push({ lines: [] });
      const step = steps[steps.length - 1];
      const which = stepped ? `step ${steps.length}: ` : '';
      if (step.lines.some((l) => l.name === key))
        return { problem: `${which}${key} is there twice` };
      const read = readLine(value);
      if (typeof read === 'string') return { problem: `${which}${key}: ${read}` };
      step.lines.push({ name: key, ...read });
    }
  }
  if (!steps.length) return { problem: 'it has no signal' };
  if (stepped && (steps.length < 2 || steps.length > STEPS_MAX)) {
    return { problem: `it needs 2 to ${STEPS_MAX} steps` };
  }
  const names = steps[0].lines.map((l) => l.name).join(', ');
  const frames: SignalFrame[] = [];
  for (const [i, step] of steps.entries()) {
    const which = stepped ? `step ${i + 1}` : 'it';
    if (!step.lines.length) return { problem: `${which} has no signal` };
    if (step.lines.length > LINES_MAX)
      return { problem: `${which} has more than ${LINES_MAX} signals` };
    if (step.lines.map((l) => l.name).join(', ') !== names) {
      return { problem: `${which} must draw the same signals as step 1: ${names}` };
    }
    const frame = layFrame(step.lines, step.caption);
    if (typeof frame === 'string') return { problem: stepped ? `${which}: ${frame}` : frame };
    frames.push(frame);
  }
  return {
    signal: {
      ...(caption ? { caption } : {}),
      frames,
      length: Math.max(...frames.map((f) => f.length)),
    },
  };
}
