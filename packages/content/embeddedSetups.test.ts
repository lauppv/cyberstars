import { describe, it, expect } from 'vitest';
import { EMBEDDED_COURSE_KEYS } from '@cyberstars/shared/constants';
import { lessons } from './curriculum.js';
import { readEmbeddedSetup } from './embeddedSetups.js';

describe('embedded lesson setups', () => {
  it('gives every Embedded Programming lesson a world its Run can play', () => {
    const broken = lessons
      .filter((lesson) => (EMBEDDED_COURSE_KEYS as readonly string[]).includes(lesson.courseKey))
      .flatMap((lesson) => {
        const setup = readEmbeddedSetup(lesson.courseKey, lesson.slug);
        return 'error' in setup ? [`${lesson.courseKey}/${lesson.slug}: ${setup.error}`] : [];
      });
    expect(broken).toEqual([]);
  });

  it('says a lesson without one is missing it', () => {
    expect(readEmbeddedSetup('embedded', 'no-such-lesson')).toEqual({ error: 'missing' });
  });
});
