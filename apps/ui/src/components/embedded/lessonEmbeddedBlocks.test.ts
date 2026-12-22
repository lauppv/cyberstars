import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { EMBEDDED_COURSE_KEY, isMultiLanguage } from '@cyberstars/shared/constants';
import { lessons } from '@cyberstars/content/curriculum';
import { courseDir } from '@cyberstars/content/paths';
import { parseWiring } from './parseWiring';
import { parseSignal } from './parseSignal';
import { parseFoundIn } from './parseFoundIn';
import { parseSketchRun } from './parseSketchRun';

// Every wiring picture, signal and found-in card in the curriculum, read the
// way the lesson page reads them: one the page can't read would show as
// plain text, so it fails here first. They draw the rover, so they belong in
// the Embedded course's lessons only, a lesson ends on one card at most, and
// a Romanian lesson draws the same pictures as its English one: the same
// wires, the same signals with the same levels, the same pictures on its
// card; only the captions and the card's words are translated. An example that
// runs in the text (```cpp run) must name parts and settings the page knows,
// and a Romanian lesson's runs on the same board as its English one.

const FENCE = /```(wiring|signal|found-in)\n([\s\S]*?)```/g;

const SKETCH_RUN = /^```cpp +(run\b.*)$/gm;

const sketchRunsOf = (text: string) =>
  [...text.matchAll(SKETCH_RUN)].map(([, line]) => line.trim());

interface Fence {
  kind: string;
  source: string;
}

function fencesOf(text: string): Fence[] {
  return [...text.matchAll(FENCE)].map(([, kind, body]) => ({ kind, source: body }));
}

function problemOf({ kind, source }: Fence): string | null {
  const read =
    kind === 'wiring'
      ? parseWiring(source)
      : kind === 'signal'
        ? parseSignal(source)
        : parseFoundIn(source);
  return 'problem' in read ? read.problem : null;
}

// A signal is named as the lesson's code names its pin, so a Romanian lesson,
// whose code has Romanian names, may name these so. The parts' own (LED,
// TRIG, ECHO) are the same in both.
const ROMANIAN_SIGNALS: Record<string, string> = {
  BUTON: 'BUTTON',
  GATA: 'DONE',
  ROATA: 'WHEEL',
  VITEZA: 'SPEED',
};

// What a fence draws without its words, which a Romanian copy must keep
function drawing({ kind, source }: Fence): string {
  const lines = source
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (kind === 'signal')
    return lines
      .map((line) => line.replace(/^(caption|step):.*/, '$1:'))
      .map((line) => line.replace(/^[A-Z]+(?=:)/, (name) => ROMANIAN_SIGNALS[name] ?? name))
      .join('\n');
  if (kind === 'found-in')
    return lines
      .filter((line) => line.startsWith('-'))
      .map((line) => line.split(':')[0])
      .join('\n');
  return lines.join('\n');
}

function fileProblems(file: string, text: string, embedded: boolean): string[] {
  const problems: string[] = [];
  const fences = fencesOf(text);
  for (const fence of fences) {
    const which = `${file}, a ${fence.kind} fence`;
    if (!embedded) problems.push(`${which}: it belongs in an Embedded lesson`);
    const problem = problemOf(fence);
    if (problem) problems.push(`${which}: ${problem}`);
  }
  for (const line of sketchRunsOf(text)) {
    const which = `${file}, a "cpp ${line}" fence`;
    if (!embedded) problems.push(`${which}: it belongs in an Embedded lesson`);
    const read = parseSketchRun(line.split(/ +/));
    if ('problem' in read) problems.push(`${which}: ${read.problem}`);
  }
  if (fences.filter((f) => f.kind === 'found-in').length > 1) {
    problems.push(`${file}: it has more than one found-in card`);
  }
  return problems;
}

function twinProblems(file: string, english: string, romanian: string): string[] {
  const en = fencesOf(english);
  const ro = fencesOf(romanian);
  if (sketchRunsOf(english).join('\n') !== sketchRunsOf(romanian).join('\n')) {
    return [`${file}: its examples run on other boards than the English ones`];
  }
  if (en.map((f) => f.kind).join() !== ro.map((f) => f.kind).join()) {
    return [
      `${file}: its fences are ${ro.map((f) => f.kind).join(', ') || 'none'}, the English ones ${en.map((f) => f.kind).join(', ') || 'none'}`,
    ];
  }
  return ro.flatMap((fence, i) =>
    drawing(fence) === drawing(en[i])
      ? []
      : [`${file}, ${fence.kind} fence ${i + 1}: it draws other than the English one`],
  );
}

describe('the Embedded lessons’ wiring, signals and cards', () => {
  it('read in every lesson, only in Embedded lessons, the Romanian ones drawing the same', () => {
    const problems: string[] = [];
    for (const { courseKey, slug } of lessons) {
      const dir = courseDir(courseKey, isMultiLanguage(courseKey) ? 'python' : undefined);
      const embedded = courseKey === EMBEDDED_COURSE_KEY;
      const englishFile = path.join(dir, `${slug}.md`);
      const romanianFile = path.join(dir, 'ro', `${slug}.md`);
      const english = fs.existsSync(englishFile) ? fs.readFileSync(englishFile, 'utf8') : null;
      const romanian = fs.existsSync(romanianFile) ? fs.readFileSync(romanianFile, 'utf8') : null;
      if (english) problems.push(...fileProblems(`${courseKey}/${slug}.md`, english, embedded));
      if (romanian) {
        const file = `${courseKey}/ro/${slug}.md`;
        problems.push(...fileProblems(file, romanian, embedded));
        if (english && embedded) problems.push(...twinProblems(file, english, romanian));
      }
    }
    expect(problems).toEqual([]);
  });

  it('name what is wrong, and the lesson', () => {
    expect(fileProblems('a.md', '```wiring\n9 -> TRIG\n```\n', false)).toEqual([
      'a.md, a wiring fence: it belongs in an Embedded lesson',
    ]);
    expect(fileProblems('a.md', '```wiring\n11 -> OUT\n```\n', true)).toEqual([
      "a.md, a wiring fence: pin 11 isn't wired on the rover",
    ]);
    expect(fileProblems('a.md', '```signal\nLED: HIGH\n```\n', true)).toEqual([
      "a.md, a signal fence: LED's last level has no time left to last",
    ]);
    expect(fileProblems('a.md', '```found-in\nWords.\n- ufo: x\n```\n', true)).toEqual([
      "a.md, a found-in fence: ufo isn't a picture it knows (see FOUND_IN_ICONS)",
    ]);
    expect(fileProblems('a.md', '```cpp run lamp\nvoid loop() {}\n```\n', true)).toEqual([
      'a.md, a "cpp run lamp" fence: "lamp" isn\'t a part, a length or a setting it knows',
    ]);
    expect(fileProblems('a.md', '```cpp run led\nvoid loop() {}\n```\n', false)).toEqual([
      'a.md, a "cpp run led" fence: it belongs in an Embedded lesson',
    ]);
    const card = '```found-in\nWords.\n- car: x\n```\n';
    expect(fileProblems('a.md', card + card, true)).toEqual([
      'a.md: it has more than one found-in card',
    ]);
  });

  it('let a Romanian lesson change only the words', () => {
    const english =
      '```wiring\n9 -> TRIG\n```\n\n```signal\ncaption: Short.\nstep: One.\nA: HIGH 1ms\nstep: Two.\nA: LOW 1ms\n```\n\n```found-in\nIn machines.\n- car: Parking.\n```\n';
    const romanian =
      '```wiring\n9 -> TRIG\n```\n\n```signal\ncaption: Scurt.\nstep: Unu.\nA: HIGH 1ms\nstep: Doi.\nA: LOW 1ms\n```\n\n```found-in\nÎn mașini.\n- car: Parcare.\n```\n';
    expect(twinProblems('ro/a.md', english, romanian)).toEqual([]);
    expect(twinProblems('ro/a.md', english, romanian.replace('HIGH 1ms', 'HIGH 2ms'))).toEqual([
      'ro/a.md, signal fence 2: it draws other than the English one',
    ]);
    expect(twinProblems('ro/a.md', english, romanian.replace('9 -> TRIG', '10 <- ECHO'))).toEqual([
      'ro/a.md, wiring fence 1: it draws other than the English one',
    ]);
    expect(twinProblems('ro/a.md', english, romanian.replace('- car:', '- bus:'))).toEqual([
      'ro/a.md, found-in fence 3: it draws other than the English one',
    ]);
    const button = '```signal\nBUTTON: HIGH 1ms\n```\n';
    expect(twinProblems('ro/a.md', button, button.replace('BUTTON', 'BUTON'))).toEqual([]);
    expect(twinProblems('ro/a.md', button, button.replace('BUTTON', 'LED'))).toEqual([
      'ro/a.md, signal fence 1: it draws other than the English one',
    ]);
    const run = '```cpp run led\nvoid loop() {}\n```\n';
    expect(twinProblems('ro/a.md', run, run.replace('run led', 'run button'))).toEqual([
      'ro/a.md: its examples run on other boards than the English ones',
    ]);
    expect(twinProblems('ro/a.md', english, 'Fără desene.')).toEqual([
      'ro/a.md: its fences are none, the English ones wiring, signal, found-in',
    ]);
  });
});
