import type { SignalFrame } from './parseSignal';

// Where a moment of a signal goes across the picture. Time runs to scale,
// but a stretch too short to see (a 10 µs trigger beside a 2 ms echo) gets
// at least `minWidth` pixels, the others giving up the room; every line of
// the frame is stretched the same way, so their edges stay level.
export function timeScale(
  frame: SignalFrame,
  length: number,
  width: number,
  minWidth: number,
): (time: number) => number {
  const times = new Set([0, length]);
  for (const line of frame.lines) {
    for (const segment of line.segments) times.add(segment.start).add(segment.end);
  }
  const marks = [...times].sort((a, b) => a - b);
  const widths = marks
    .slice(1)
    .map((end, i) => Math.max(((end - marks[i]) / length) * width, minWidth));
  const fit = width / widths.reduce((sum, w) => sum + w, 0);
  const xs = [0];
  for (const w of widths) xs.push(xs[xs.length - 1] + w * fit);
  return (time) => {
    let i = 0;
    while (i < marks.length - 2 && time > marks[i + 1]) i++;
    return xs[i] + ((time - marks[i]) / (marks[i + 1] - marks[i])) * (xs[i + 1] - xs[i]);
  };
}

// The moments where any line of the frame changes level, for the guides drawn across the lines
export function edges(frame: SignalFrame): number[] {
  const times = new Set<number>();
  for (const line of frame.lines) {
    line.segments.forEach((segment, i) => {
      const next = line.segments[i + 1];
      if (next && next.level !== segment.level) times.add(segment.end);
    });
  }
  return [...times].sort((a, b) => a - b);
}
