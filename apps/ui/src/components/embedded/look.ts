import type { Part } from '@cyberstars/embedded-sim/wiring';

// How the rover's board and parts look wherever the course draws them: the
// lesson's wiring pictures here, and the workspace's live board (#753) with
// the same colours, so a part is the same colour from the text to the board.

export const BOARD = { fill: '#0b3b40', stroke: '#14B8A6', pin: '#cbd5e1', text: '#d5f5f0' };

// A colour a part's wires and box have; the two sides of a pair share it
export const PART_COLOR: Record<Part, string> = {
  computer: '#94a3b8',
  wheelCounterLeft: '#a78bfa',
  wheelCounterRight: '#a78bfa',
  motorLeft: '#f59e0b',
  motorRight: '#f59e0b',
  bumper: '#f472b6',
  distanceSensor: '#38bdf8',
  button: '#f87171',
  led: '#4ade80',
  lightSensor: '#facc15',
  temperatureSensor: '#fb923c',
  battery: '#a3e635',
  lineSensor: '#e2e8f0',
  gyro: '#c084fc',
};

// The lines of a ```signal fence, by their place
export const SIGNAL_COLORS = ['#14B8A6', '#f59e0b', '#38bdf8', '#f472b6'];
