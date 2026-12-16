import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { EMBEDDED_COURSE_KEY, GIT_COURSE_KEY, isMultiLanguage } from '@cyberstars/shared/constants';
import { lessons } from '@cyberstars/content/curriculum';
import { courseDir } from '@cyberstars/content/paths';
import { parseFilm } from './parseFilm';
import { parseMessages } from './parseMessages';
import { BASE_CREW } from './team';

// Every film, chat and team card in the curriculum, read the way the lesson
// page reads them: one the page can't read would show as plain text, so it
// fails here first. They tell the Git course's story, so they belong in its
// lessons only. The chat is the Embedded course's too, where the people at base
// write, and neither story's people write in the other's lessons.

const FENCE = /```(repo|places|message|team)\n([\s\S]*?)```/g;

const atBase = new Set<string>(BASE_CREW.map((m) => m.key));

function fenceProblems(file: string, text: string, course: string): string[] {
  const problems: string[] = [];
  for (const [, kind, body] of text.matchAll(FENCE)) {
    const which = `${file}, a ${kind} fence`;
    if (course !== GIT_COURSE_KEY && !(kind === 'message' && course === EMBEDDED_COURSE_KEY)) {
      problems.push(`${which}: it belongs in a Git lesson`);
    }
    const source = body.replace(/\n$/, '');
    if (kind === 'repo' || kind === 'places') {
      const read = parseFilm(kind, source);
      if ('problem' in read) problems.push(`${which}: ${read.problem}`);
    } else if (kind === 'message') {
      const read = parseMessages(source);
      if ('problem' in read) {
        problems.push(`${which}: ${read.problem}`);
        continue;
      }
      const stranger = read.messages.find(
        ({ from }) => from !== 'you' && atBase.has(from) !== (course === EMBEDDED_COURSE_KEY),
      );
      if (stranger) problems.push(`${which}: ${stranger.from} isn't in this course's story`);
    } else if (source.trim()) {
      problems.push(`${which}: it takes nothing inside`);
    }
  }
  return problems;
}

describe('the Git lessons’ films, chats and team', () => {
  it('read in every lesson, and only in Git lessons', () => {
    const problems: string[] = [];
    for (const { courseKey, slug } of lessons) {
      for (const locale of ['', 'ro']) {
        const dir = courseDir(courseKey, isMultiLanguage(courseKey) ? 'python' : undefined);
        const file = path.join(dir, locale, `${slug}.md`);
        if (!fs.existsSync(file)) continue;
        problems.push(
          ...fenceProblems(
            `${courseKey}/${locale ? 'ro/' : ''}${slug}.md`,
            fs.readFileSync(file, 'utf8'),
            courseKey,
          ),
        );
      }
    }
    expect(problems).toEqual([]);
  });

  it('name what is wrong', () => {
    expect(fenceProblems('a.md', '```message\nBob: hi\n```\n', 'git')).toEqual([
      "a.md, a message fence: Bob isn't on the team",
    ]);
    expect(fenceProblems('a.md', '```message\nInes: hi\n```\n', 'embedded')).toEqual([]);
    expect(fenceProblems('a.md', '```message\nMaya: hi\n```\n', 'embedded')).toEqual([
      "a.md, a message fence: maya isn't in this course's story",
    ]);
    expect(fenceProblems('a.md', '```message\nOmar: hi\n```\n', 'git')).toEqual([
      "a.md, a message fence: omar isn't in this course's story",
    ]);
    expect(fenceProblems('a.md', '```team\n```\n', 'linux')).toEqual([
      'a.md, a team fence: it belongs in a Git lesson',
    ]);
    expect(fenceProblems('a.md', '```places\n{}\n```\n', 'git')).toEqual([
      'a.md, a places fence: it needs a list of steps',
    ]);
  });
});
