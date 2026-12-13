import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { TERMINAL_COURSE_KEYS, isMultiLanguage } from '@cyberstars/shared/constants';
import { lessons } from '@cyberstars/content/curriculum';
import { courseDir } from '@cyberstars/content/paths';
import { parseGuess, type Guess } from './parseGuess';

// Every guess in the curriculum (#702), read the way the lesson page reads it:
// one the page can't read would show as plain JSON, so it fails here first. A
// guess is answered by running its command, so it belongs in a terminal
// lesson only. A Romanian lesson asks the same guesses as its English one:
// the same commands, pictures and right answers, only the subjects and the
// why in other words.

const FENCE = /```guess\n([\s\S]*?)\n```/g;
const CONTENT = path.dirname(path.dirname(courseDir('python')));

// The guesses of a lesson file, or what is wrong with them
function guessProblems(file: string, text: string, terminal: boolean) {
  const problems: string[] = [];
  const guesses: Guess[] = [];
  [...text.matchAll(FENCE)].forEach(([, source], i) => {
    const which = `${file}, guess ${i + 1}`;
    if (!terminal) problems.push(`${which}: a guess needs the terminal of a terminal lesson`);
    const read = parseGuess(source);
    if ('problem' in read) problems.push(`${which}: ${read.problem}`);
    else guesses.push(read.guess);
  });
  return { problems, guesses };
}

// What both languages share: the words a student reads blanked out
function guessShape(guess: Guess): string {
  return JSON.stringify({
    ...guess,
    why: '',
    choices: guess.choices.map((p) => ({
      ...p,
      commits: p.commits.map((c) => ({ ...c, subject: '' })),
    })),
  });
}

function lessonFiles(courseKey: string, slug: string) {
  // A multi-language course is no terminal course: its Python folder is enough
  // to find a guess that has no place there
  const dir = courseDir(courseKey, isMultiLanguage(courseKey) ? 'python' : undefined);
  return [undefined, 'ro'].flatMap((locale) => {
    const file = path.join(dir, locale ?? '', `${slug}.md`);
    if (!fs.existsSync(file)) return [];
    return [{ file: path.relative(CONTENT, file), text: fs.readFileSync(file, 'utf8') }];
  });
}

describe('lesson guesses', () => {
  it('reads every guess in the lessons, in English and Romanian alike', () => {
    const problems: string[] = [];
    for (const { courseKey, slug } of lessons) {
      const terminal = (TERMINAL_COURSE_KEYS as readonly string[]).includes(courseKey);
      const [en, ro] = lessonFiles(courseKey, slug).map(({ file, text }) => ({
        file,
        ...guessProblems(file, text, terminal),
      }));
      if (!en) continue;
      problems.push(...en.problems, ...(ro?.problems ?? []));
      if (!ro) continue;
      if (ro.guesses.length !== en.guesses.length) {
        problems.push(
          `${ro.file} has ${ro.guesses.length} guesses, its English lesson ${en.guesses.length}`,
        );
      }
      en.guesses.forEach((guess, i) => {
        const other = ro.guesses[i];
        if (other && guessShape(other) !== guessShape(guess)) {
          problems.push(`${ro.file}, guess ${i + 1}: not the same guess as in English`);
        }
      });
    }
    expect(problems).toEqual([]);
  });
});

describe('guessProblems', () => {
  const picture = (head: string) => ({
    commits: [{ id: 'c1', parents: [], subject: 'Start' }],
    branches: { main: 'c1', dev: 'c1' },
    head,
  });
  const fence = (choices: unknown[]) =>
    '```guess\n' +
    JSON.stringify({ command: 'git switch dev', answer: 0, why: 'It moves HEAD.', choices }) +
    '\n```';
  const good = fence([picture('dev'), picture('main'), picture('c1')]);

  it('takes a good guess in a terminal lesson', () => {
    expect(guessProblems('git/a.md', `Text\n\n${good}\n`, true).problems).toEqual([]);
  });

  it('names a broken picture', () => {
    const broken = fence([
      picture('dev'),
      picture('main'),
      { ...picture('c1'), branches: { x: 'zz' } },
    ]);
    expect(guessProblems('git/a.md', broken, true).problems).toEqual([
      "git/a.md, guess 1: choice 3: the branch x is on a commit that isn't there",
    ]);
  });

  it('refuses a guess outside a terminal lesson', () => {
    expect(guessProblems('python/a.md', good, false).problems).toEqual([
      'python/a.md, guess 1: a guess needs the terminal of a terminal lesson',
    ]);
  });

  it('tells the languages apart only by their words', () => {
    const en = guessProblems('a.md', good, true).guesses[0];
    const ro = {
      ...en,
      why: 'Mută HEAD.',
      choices: en.choices.map((p) => ({
        ...p,
        commits: p.commits.map((c) => ({ ...c, subject: 'Început' })),
      })),
    };
    expect(guessShape(ro)).toBe(guessShape(en));
    expect(guessShape({ ...en, answer: 1 })).not.toBe(guessShape(en));
  });
});
