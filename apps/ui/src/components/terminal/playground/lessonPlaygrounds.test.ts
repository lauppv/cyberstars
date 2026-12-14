import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { TERMINAL_COURSE_KEYS } from '@cyberstars/shared/constants';
import { PLAYGROUND_NAME, PLAYGROUND_NAME_MAX } from '@cyberstars/shared/terminal';
import { lessons } from '@cyberstars/content/curriculum';
import { courseDir } from '@cyberstars/content/paths';

// Every ```playground of the curriculum names a setup of its lesson's
// <slug>-play.json, the same ones in English and in Romanian, and every setup
// there is one a fence names, in the shape a lesson's setup has. Whether the
// setups run is check:tests' job (they start a sandbox each).

const FENCE = /```playground\n([\s\S]*?)```/g;

function namesIn(text: string): string[] {
  return [...text.matchAll(FENCE)].map(([, body]) => body.trim());
}

function setupProblem(name: string, setup: unknown): string | null {
  if (typeof setup !== 'object' || setup === null) return `${name} isn't an object`;
  const { cwd, files, dirs, commands } = setup as Record<string, unknown>;
  if (typeof cwd !== 'string' || !cwd.startsWith('/home/student')) {
    return `${name} needs a cwd in /home/student`;
  }
  if (!Array.isArray(files) || !Array.isArray(dirs)) return `${name} needs files and dirs`;
  if (commands !== undefined) {
    if (!Array.isArray(commands) || !commands.every((c) => typeof c === 'string')) {
      return `${name}'s commands must be a list of shell lines`;
    }
  }
  return null;
}

describe('the lessons’ playgrounds', () => {
  it('name a setup of their lesson, the same in every language', () => {
    const problems: string[] = [];
    for (const { courseKey, slug } of lessons) {
      const dir = courseDir(courseKey);
      const en = path.join(dir, `${slug}.md`);
      if (!fs.existsSync(en)) continue;
      const names = namesIn(fs.readFileSync(en, 'utf8'));
      const ro = path.join(dir, 'ro', `${slug}.md`);
      const roNames = fs.existsSync(ro) ? namesIn(fs.readFileSync(ro, 'utf8')) : names;
      const playFile = path.join(dir, `${slug}-play.json`);
      const lesson = `${courseKey}/${slug}`;

      if (names.join() !== roNames.join()) {
        problems.push(`${lesson}: the Romanian text has other playgrounds`);
      }
      if (!names.length) {
        if (fs.existsSync(playFile)) problems.push(`${lesson}: a -play.json no fence uses`);
        continue;
      }
      if (!(TERMINAL_COURSE_KEYS as readonly string[]).includes(courseKey)) {
        problems.push(`${lesson}: a playground belongs in a terminal lesson`);
        continue;
      }
      if (!fs.existsSync(playFile)) {
        problems.push(`${lesson}: no ${slug}-play.json`);
        continue;
      }
      const setups = JSON.parse(fs.readFileSync(playFile, 'utf8')) as Record<string, unknown>;
      if (new Set(names).size !== names.length) problems.push(`${lesson}: a playground twice`);
      for (const name of names) {
        if (!PLAYGROUND_NAME.test(name) || name.length > PLAYGROUND_NAME_MAX) {
          problems.push(`${lesson}: ${name} isn't a playground's name`);
        } else if (!Object.hasOwn(setups, name)) {
          problems.push(`${lesson}: no setup named ${name}`);
        }
      }
      for (const [name, setup] of Object.entries(setups)) {
        if (!names.includes(name)) problems.push(`${lesson}: the setup ${name} has no fence`);
        const problem = setupProblem(name, setup);
        if (problem) problems.push(`${lesson}: ${problem}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
