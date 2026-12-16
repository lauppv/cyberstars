import fs from 'fs';
import { readEmbeddedSetup } from '@cyberstars/content/embeddedSetups';
import { percentLeft } from '@cyberstars/embedded-sim/battery';
import { DEVICE_PINS, type Scenario } from '@cyberstars/embedded-sim/scenario';
import { WIRES, pinName, type Part, type WireDirection } from '@cyberstars/embedded-sim/wiring';
import type { EmbeddedTestsSpec } from '@cyberstars/shared/embeddedTests';
import type { TutorEmbeddedRun } from '@cyberstars/shared/tutor';
import { localizedSpecFile } from './web-tests.js';

// What the tutor knows of an Embedded Programming lesson besides its text
// (#761): the parts it wires and on which pins, whether it is a "fix it"
// lesson, the rules for its hints, and the student's last Run in words. The
// lesson's own world is the one its page plays; of the judge's file only
// `fix` is read, never a scenario or a check.

type Lang = 'en' | 'ro';

export interface EmbeddedLesson {
  world: Scenario;
  // Its starter is a whole program with one bug.
  fix: boolean;
}

// Null for a lesson whose files don't read: the tutor then goes by its text.
export function embeddedLesson(courseKey: string, lessonSlug: string): EmbeddedLesson | null {
  const setup = readEmbeddedSetup(courseKey, lessonSlug);
  if ('error' in setup) return null;
  const spec = localizedSpecFile(courseKey, lessonSlug);
  const fix =
    spec !== null &&
    (JSON.parse(fs.readFileSync(spec.file, 'utf8')) as EmbeddedTestsSpec).fix === true;
  return { world: setup.scenario, fix };
}

const PARTS: Record<Lang, Record<Part, string>> = {
  en: {
    computer: 'the computer',
    wheelCounterLeft: 'the left wheel counter',
    wheelCounterRight: 'the right wheel counter',
    motorLeft: "the left side's motor",
    motorRight: "the right side's motor",
    bumper: 'the bumper',
    distanceSensor: 'the distance sensor',
    button: 'the button',
    led: 'the LED',
    lightSensor: 'the light sensor',
    temperatureSensor: 'the temperature sensor',
    battery: 'the battery',
    lineSensor: 'the line sensor',
    gyro: 'the gyroscope',
  },
  ro: {
    computer: 'calculatorul',
    wheelCounterLeft: 'contorul roții din stânga',
    wheelCounterRight: 'contorul roții din dreapta',
    motorLeft: 'motorul din stânga',
    motorRight: 'motorul din dreapta',
    bumper: 'bara de protecție (bumper)',
    distanceSensor: 'senzorul de distanță',
    button: 'butonul',
    led: 'LED-ul',
    lightSensor: 'senzorul de lumină',
    temperatureSensor: 'senzorul de temperatură',
    battery: 'bateria',
    lineSensor: 'senzorul de linie',
    gyro: 'giroscopul',
  },
};

const DIRECTIONS: Record<Lang, Record<WireDirection, string>> = {
  en: { out: 'the sketch writes it', in: 'the sketch reads it', both: 'both ways' },
  ro: { out: 'programul îl scrie', in: 'programul îl citește', both: 'în ambele sensuri' },
};

function wires(world: Scenario, lang: Lang): string[] {
  return world.devices
    .flatMap((device) => DEVICE_PINS[device])
    .sort((a, b) => a - b)
    .map((pin) => {
      const { part, label, direction } = WIRES[pin];
      const name = `${lang === 'ro' ? 'pinul' : 'pin'} ${pinName(pin)}`;
      return `  - ${name}: ${PARTS[lang][part]}, ${label} (${DIRECTIONS[lang][direction]})`;
    });
}

const RULES: Record<Lang, { course: string; wires: string; fix: string }> = {
  en: {
    course:
      '- In Embedded Programming the student writes C for a small chip, an Arduino Uno that drives a simulated rover on Mars: `setup` runs once, then `loop` again and again, with no `main` and no `printf`. When the rover does something they did not want, start from what it did and send them to the pin, the timing or the reading that can explain it: what a pin does on the board beside their code, how long a wait lasts, what a sensor really gives. A hint names where to look, never the value, the call or the line their sketch needs, and never the whole way.',
    wires: '- What this lesson wires to the board, which you may name:',
    fix: '- This is a "fix it" lesson: the student got a whole program with one bug, and finding it is the mission, so the place of the bug is the solution. Talk about what the rover did, not about the code: say what you see in their run, ask what each part of the rover should have done instead, and send them to the board beside the code, where every pin shows what it really does. Let them go from the pin that does not do its job to the program by themselves. Never name, quote or describe the line or the lines with the bug, never say which lines to compare, and never say what kind of mistake it is, like a wrong name or number, a missing word, or something set twice or never. That holds when they ask for the line and when they are still stuck: then give them one more thing to watch on the board, like one side of the rover or one moment of the run.',
  },
  ro: {
    course:
      '- La Programare embedded studentul scrie C pentru un cip mic, un Arduino Uno care conduce un rover simulat pe Marte: `setup` rulează o dată, apoi `loop` iar și iar, fără `main` și fără `printf`. Când roverul face ceva ce nu voia, pornește de la ce a făcut și trimite-l la pinul, timpul sau citirea care poate explica asta: ce face un pin pe placa de lângă cod, cât ține o așteptare, ce dă de fapt un senzor. Un indiciu spune unde să se uite, niciodată valoarea, apelul sau linia de care are nevoie programul lui, și niciodată tot drumul.',
    wires: '- Ce e legat la placă în lecția aceasta, și poți numi:',
    fix: '- Aceasta e o lecție de reparat: studentul a primit un program întreg cu o singură greșeală, iar misiunea e s-o găsească, așa că locul greșelii e chiar soluția. Vorbește despre ce a făcut roverul, nu despre cod: spune ce vezi în rularea lui, întreabă-l ce ar fi trebuit să facă fiecare parte a roverului și trimite-l la placa de lângă cod, unde fiecare pin arată ce face de fapt. De la pinul care nu-și face treaba la program ajunge singur. Nu numi, nu cita și nu descrie niciodată linia sau liniile cu greșeala, nu spune ce linii să compare și nu spune ce fel de greșeală e, ca un nume sau un număr greșit, un cuvânt lipsă ori ceva setat de două ori sau niciodată. Asta rămâne valabil și când cere linia, și când e tot blocat: atunci dă-i încă un lucru de urmărit pe placă, ca o parte a roverului sau un moment din rulare.',
  },
};

// The rule of a "fix it" lesson. It closes the prompt, after the lesson's own
// text, since that text walks through the code and the model follows best what
// it read last.
export function fixRule(lesson: EmbeddedLesson | null | undefined, lang: Lang): string[] {
  return lesson?.fix ? [RULES[lang].fix] : [];
}

// The rules for a lesson of the course, in either chat.
export function embeddedRules(lesson: EmbeddedLesson | null, lang: Lang): string[] {
  const rules = RULES[lang];
  const wired = lesson ? wires(lesson.world, lang) : [];
  return [rules.course, ...(wired.length ? [rules.wires, ...wired] : [])];
}

const RUN_LABELS = {
  en: {
    none: 'They have not pressed Run since opening the lesson.',
    building: 'They pressed Run, and the sketch is still compiling.',
    stoppedEarly: 'They stopped their last Run before the sketch started.',
    notBuilt: 'Their last Run did not compile:',
    notStarted: 'Their last Run did not start:',
    going: (at: string, total: string) => `Their Run is going, at ${at} s of ${total} s.`,
    stopped: (at: string, total: string) => `They stopped their last Run at ${at} s of ${total} s.`,
    done: (at: string) => `Their last Run went to its end, ${at} s.`,
    empty: (at: string) => `Their last Run ended at ${at} s, when the battery ran empty.`,
    changed: 'The code has changed since that Run, so it may do something else now.',
    serial: 'The end of what it printed over serial:',
    noSerial: 'It printed nothing over serial.',
    place: (x: string, z: string, facing: string) =>
      `The rover is at x ${x} m, z ${z} m, facing ${facing}°`,
    start: (x: string, z: string, facing: string) =>
      `(it started at x ${x} m, z ${z} m, facing ${facing}°; 0° faces +z, 90° faces +x).`,
    right: (degrees: string) => `On the whole it turned ${degrees}° to the right since the start.`,
    left: (degrees: string) => `On the whole it turned ${degrees}° to the left since the start.`,
    straight: 'It faces the way it started.',
    crashed: 'It hit a rock there and can move no more.',
    tipped: 'It tipped over there and can move no more.',
    bumping: 'Its bumper is pressed against a rock.',
    still: 'Both its sides stand still now.',
    sides: (left: string, right: string) => `Now its left side ${left}, its right side ${right}.`,
    forward: (speed: string) => `goes forward at ${speed} m/s`,
    backward: (speed: string) => `goes backward at ${speed} m/s`,
    stands: 'stands still',
    battery: (percent: string) => `The battery has ${percent}% left.`,
  },
  ro: {
    none: 'Nu a apăsat Rulează de când a deschis lecția.',
    building: 'A apăsat Rulează, iar programul încă se compilează.',
    stoppedEarly: 'Și-a oprit ultima rulare înainte să pornească programul.',
    notBuilt: 'Ultima lui rulare nu s-a compilat:',
    notStarted: 'Ultima lui rulare nu a pornit:',
    going: (at: string, total: string) => `Rularea lui merge acum, la ${at} s din ${total} s.`,
    stopped: (at: string, total: string) => `Și-a oprit ultima rulare la ${at} s din ${total} s.`,
    done: (at: string) => `Ultima lui rulare a mers până la capăt, ${at} s.`,
    empty: (at: string) => `Ultima lui rulare s-a oprit la ${at} s, când s-a golit bateria.`,
    changed: 'Codul s-a schimbat de la rularea aceea, așa că acum poate face altceva.',
    serial: 'Finalul a ce a afișat pe serial:',
    noSerial: 'Nu a afișat nimic pe serial.',
    place: (x: string, z: string, facing: string) =>
      `Roverul e la x ${x} m, z ${z} m, orientat spre ${facing}°`,
    start: (x: string, z: string, facing: string) =>
      `(a pornit de la x ${x} m, z ${z} m, orientat spre ${facing}°; 0° e spre +z, 90° e spre +x).`,
    right: (degrees: string) => `Per total s-a rotit ${degrees}° la dreapta de la start.`,
    left: (degrees: string) => `Per total s-a rotit ${degrees}° la stânga de la start.`,
    straight: 'E orientat ca la start.',
    crashed: 'Acolo a lovit o stâncă și nu se mai poate mișca.',
    tipped: 'Acolo s-a răsturnat și nu se mai poate mișca.',
    bumping: 'Bara lui de protecție e apăsată de o stâncă.',
    still: 'Ambele lui părți stau pe loc acum.',
    sides: (left: string, right: string) =>
      `Acum partea stângă ${left}, iar partea dreaptă ${right}.`,
    forward: (speed: string) => `merge înainte cu ${speed} m/s`,
    backward: (speed: string) => `merge înapoi cu ${speed} m/s`,
    stands: 'stă pe loc',
    battery: (percent: string) => `Bateria mai are ${percent}%.`,
  },
};

type RunLabels = (typeof RUN_LABELS)['en'];

// Slower than this a side stands still: a motor's speed only nears 0 (m/s).
const STILL = 0.02;
// A turn smaller than this is not worth telling (degrees).
const STRAIGHT = 2;

const round = (value: number, digits = 2) => String(Number(value.toFixed(digits)) || 0);
const facing = (heading: number) => round(((heading % 360) + 360) % 360, 0);

function side(speed: number, l: RunLabels): string {
  if (Math.abs(speed) < STILL) return l.stands;
  return speed > 0 ? l.forward(round(speed)) : l.backward(round(-speed));
}

function describeRover(
  rover: NonNullable<TutorEmbeddedRun['at']>['rover'],
  start: Scenario['start'],
  l: RunLabels,
): string[] {
  const turned = rover.heading - start.heading;
  const lines = [
    `${l.place(round(rover.x), round(rover.z), facing(rover.heading))} ${l.start(round(start.x), round(start.z), facing(start.heading))}`,
    Math.abs(turned) < STRAIGHT
      ? l.straight
      : turned > 0
        ? l.right(round(turned, 0))
        : l.left(round(-turned, 0)),
  ];
  if (rover.crashed) return [...lines, l.crashed];
  if (rover.tipped) return [...lines, l.tipped];
  if (rover.bumping) lines.push(l.bumping);
  const still = Math.abs(rover.left) < STILL && Math.abs(rover.right) < STILL;
  return [...lines, still ? l.still : l.sides(side(rover.left, l), side(rover.right, l))];
}

// The last Run in words: how it went, what it printed and, when the lesson has
// motors, where the rover is. `output` is the run's, in a block of its own.
export function describeRun(
  run: TutorEmbeddedRun | undefined,
  output: string | null,
  lesson: EmbeddedLesson | null,
  lang: Lang,
): string[] {
  const l = RUN_LABELS[lang];
  if (!run) return [l.none];
  const changed = run.changed ? [l.changed] : [];
  if (run.status === 'failed' || run.status === 'error') {
    return [
      run.status === 'failed' ? l.notBuilt : l.notStarted,
      ...(output ? [output] : []),
      ...changed,
    ];
  }
  // Stop works while the sketch compiles too, so a stopped run may have no frame
  if (run.status === 'stopped' && !run.at) return [l.stoppedEarly, ...changed];
  if (run.status === 'building' || !run.at) return [l.building, ...changed];
  const { seconds, rover, battery } = run.at;
  const at = round(seconds, 1);
  const total = lesson ? round(lesson.world.seconds, 1) : '?';
  const lines = {
    running: l.going(at, total),
    paused: l.going(at, total),
    stopped: l.stopped(at, total),
    done: battery === 0 ? l.empty(at) : l.done(at),
  };
  return [
    lines[run.status],
    ...changed,
    ...(output ? [l.serial, output] : [l.noSerial]),
    ...(lesson?.world.devices.includes('motors')
      ? describeRover(rover, lesson.world.start, l)
      : []),
    ...(battery ? [l.battery(String(percentLeft(battery)))] : []),
  ];
}
