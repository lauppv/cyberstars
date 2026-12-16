import { DEVICES, parseScenario, type Scenario } from '@cyberstars/embedded-sim/scenario';

// The words after ```cpp run in an embedded lesson: an example the student
// can run right in the text, on a small board of its own. They name the parts
// wired to it and, when the example needs them, its world:
//
//   ```cpp run led
//   ```cpp run led button 20s
//   ```cpp run motors distanceSensor rock=1.5
//   ```cpp run lightSensor light=800
//
// A part is one of DEVICES; `20s` is how long the run lasts (10 s unless
// said), `rock` puts a rock that many metres ahead of the rover's middle, and
// `light`, `temperature` and `battery` are what their sensors meet. A line
// that doesn't read gets a reason, which the content check prints, and the
// example then shows as plain code, without a Run.

/** How long an example runs unless it says, in seconds */
const SECONDS = 10;
/** The radius of the rock an example puts ahead, in metres */
const ROCK_RADIUS = 0.4;

const SENSORS = ['light', 'temperature', 'battery'];

export type SketchRunReading = { scenario: Scenario } | { problem: string };

/** Whether a cpp fence's words ask for a Run: their first one is `run` */
export function isSketchRun(words: readonly string[]): boolean {
  return words[0] === 'run';
}

export function parseSketchRun(words: readonly string[]): SketchRunReading {
  const world: Record<string, unknown> = { seconds: SECONDS };
  const devices: string[] = [];
  for (const word of words.slice(1)) {
    const seconds = /^(\d+)s$/.exec(word);
    const setting = /^([a-z]+)=(-?\d+(?:\.\d+)?)$/.exec(word);
    if ((DEVICES as readonly string[]).includes(word)) {
      devices.push(word);
    } else if (seconds) {
      world.seconds = Number(seconds[1]);
    } else if (setting && setting[1] === 'rock') {
      world.rocks = [{ x: 0, z: Number(setting[2]), r: ROCK_RADIUS }];
    } else if (setting && SENSORS.includes(setting[1])) {
      world[setting[1]] = Number(setting[2]);
    } else {
      return { problem: `"${word}" isn't a part, a length or a setting it knows` };
    }
  }
  try {
    return { scenario: parseScenario({ ...world, devices }) };
  } catch (err) {
    return { problem: (err as Error).message };
  }
}
