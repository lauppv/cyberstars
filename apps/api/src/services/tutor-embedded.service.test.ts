import { describe, it, expect } from 'vitest';
import { lessons } from '@cyberstars/content/curriculum';
import type { TutorEmbeddedRun } from '@cyberstars/shared/tutor';
import { describeRun, embeddedLesson, embeddedRules, fixRule } from './tutor-embedded.service.js';

const circles = embeddedLesson('embedded', 'round-in-circles')!;
const blink = embeddedLesson('embedded', 'blink')!;

// The starter of round-in-circles at its end, as the simulation plays it
const spun: TutorEmbeddedRun = {
  status: 'done',
  changed: false,
  at: {
    seconds: 6,
    rover: {
      x: 0,
      z: 0,
      heading: 234,
      left: 0,
      right: 0,
      crashed: false,
      tipped: false,
      bumping: false,
    },
  },
};
const withRover = (rover: Partial<NonNullable<TutorEmbeddedRun['at']>['rover']>) => ({
  ...spun,
  at: { ...spun.at!, rover: { ...spun.at!.rover, ...rover } },
});

describe('embeddedLesson', () => {
  it('reads the world of every lesson of the course, and which are to be fixed', () => {
    const read = lessons
      .filter((l) => l.courseKey === 'embedded')
      .map((l) => embeddedLesson('embedded', l.slug));
    expect(read).not.toContain(null);
    expect(read.filter((l) => l!.fix)).toHaveLength(21);
    expect(circles.fix).toBe(true);
    expect(blink.fix).toBe(false);
  });

  it('answers null for a lesson that has no world', () => {
    expect(embeddedLesson('embedded', 'no-such-lesson')).toBeNull();
  });
});

describe('embeddedRules', () => {
  it('names the wires of the lesson and no other, in both languages', () => {
    const en = embeddedRules(blink, 'en').join('\n');
    expect(en).toContain('pin 13: the LED, + (the sketch writes it)');
    expect(en).not.toContain('motor');
    expect(embeddedRules(circles, 'en').join('\n')).toContain(
      "pin 7: the right side's motor, DIR (the sketch writes it)",
    );
    expect(embeddedRules(circles, 'ro').join('\n')).toContain(
      'pinul 7: motorul din dreapta, DIR (programul îl scrie)',
    );
  });

  it('keeps the bug of a "fix it" lesson from the student, and only there', () => {
    expect(fixRule(circles, 'en').join('\n')).toContain('never say which lines to compare');
    expect(fixRule(circles, 'ro').join('\n')).toContain('nu spune ce linii să compare');
    expect(fixRule(blink, 'en')).toEqual([]);
    expect(fixRule(undefined, 'en')).toEqual([]);
  });

  it('gives nothing of the judge: no scenario, check or label', () => {
    const all = (['en', 'ro'] as const)
      .flatMap((lang) => [...embeddedRules(circles, lang), ...fixRule(circles, lang)])
      .join('\n');
    expect(all).not.toContain('Dusty looks straight ahead');
    expect(all).not.toContain('1.8');
  });

  it('keeps the rules of the course when the lesson does not read', () => {
    expect(embeddedRules(null, 'en')).toHaveLength(1);
  });
});

describe('describeRun', () => {
  const said = (run?: TutorEmbeddedRun, output: string | null = null, lesson = circles) =>
    describeRun(run, output, lesson, 'en').join('\n');

  it('tells where the rover ended, how it turned and that it printed nothing', () => {
    expect(said(spun)).toBe(
      [
        'Their last Run went to its end, 6 s.',
        'It printed nothing over serial.',
        'The rover is at x 0 m, z 0 m, facing 234° (it started at x 0 m, z 0 m, facing 0°; 0° faces +z, 90° faces +x).',
        'On the whole it turned 234° to the right since the start.',
        'Both its sides stand still now.',
      ].join('\n'),
    );
  });

  it('tells each side apart while the run goes, and counts the turns past a full one', () => {
    const run = { ...withRover({ heading: -800, left: -0.6, right: 0.6 }), status: 'running' };
    const text = said(run as TutorEmbeddedRun);
    expect(text).toContain('Their Run is going, at 6 s of 6 s.');
    expect(text).toContain('facing 280°');
    expect(text).toContain('turned 800° to the left');
    expect(text).toContain(
      'Now its left side goes backward at 0.6 m/s, its right side goes forward at 0.6 m/s.',
    );
  });

  it('says a crash, a fall and a pressed bumper', () => {
    expect(said(withRover({ crashed: true }))).toContain('It hit a rock there');
    expect(said(withRover({ crashed: true }))).not.toContain('stand still');
    expect(said(withRover({ tipped: true }))).toContain('It tipped over there');
    expect(said(withRover({ bumping: true }))).toContain('Its bumper is pressed against a rock.');
  });

  it('leaves the rover out of a lesson with no motors', () => {
    const text = said(spun, '```\nhi\n```', blink);
    expect(text).toContain('The end of what it printed over serial:\n```\nhi\n```');
    expect(text).not.toContain('The rover is at');
  });

  it('says when the battery ended the run, and what is left when it did not', () => {
    const at = { ...spun.at!, seconds: 4.23 };
    expect(said({ ...spun, at: { ...at, battery: 0 } })).toContain(
      'Their last Run ended at 4.2 s, when the battery ran empty.',
    );
    expect(said({ ...spun, at: { ...at, battery: 0.439 } })).toContain('The battery has 43% left.');
  });

  it('says a run that never was, that did not compile and that is still building', () => {
    expect(said()).toBe('They have not pressed Run since opening the lesson.');
    expect(said({ status: 'failed', changed: true }, '```\nline 3: x\n```')).toBe(
      'Their last Run did not compile:\n```\nline 3: x\n```\nThe code has changed since that Run, so it may do something else now.',
    );
    expect(said({ status: 'building', changed: false })).toContain('still compiling');
  });

  it('says a run stopped while it compiled, not that it still compiles', () => {
    const run: TutorEmbeddedRun = { status: 'stopped', changed: false };
    expect(said(run)).toBe('They stopped their last Run before the sketch started.');
    expect(describeRun(run, null, circles, 'ro')).toEqual([
      'Și-a oprit ultima rulare înainte să pornească programul.',
    ]);
    expect(said({ ...run, changed: true })).toContain('The code has changed since that Run');
    expect(said({ ...spun, status: 'stopped' })).toContain(
      'They stopped their last Run at 6 s of 6 s.',
    );
  });

  it('writes it all in Romanian too', () => {
    const text = describeRun(
      withRover({ heading: -90, left: 0.6, right: 0, x: 1.5 }),
      null,
      circles,
      'ro',
    ).join('\n');
    expect(text).toContain('Ultima lui rulare a mers până la capăt, 6 s.');
    expect(text).toContain('Roverul e la x 1.5 m, z 0 m, orientat spre 270°');
    expect(text).toContain('Per total s-a rotit 90° la stânga de la start.');
    expect(text).toContain(
      'Acum partea stângă merge înainte cu 0.6 m/s, iar partea dreaptă stă pe loc.',
    );
  });
});
