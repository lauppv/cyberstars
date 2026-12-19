import { describe, it, expect } from 'vitest';
import { PROJECTS } from '@cyberstars/shared/projects';
import { projectExampleInput, projectSolution } from './project-files.js';

// Every code project has a demo, in each language: its solution to run and
// the input of a visible test to play into it
describe('project demos', () => {
  const code = PROJECTS.filter((p) => p.language !== 'linux');

  const cases = code.flatMap((p) =>
    (['en', 'ro'] as const).map((lang) => [p.language, p.slug, lang] as const),
  );

  it.each(cases)('%s/%s has one in %s', (language, slug, lang) => {
    expect(projectSolution(language, slug, lang)).toBeTruthy();
    expect(projectExampleInput(language, slug, lang)).toBeTruthy();
  });

  it('has none for a Linux project or one not in the catalog', () => {
    expect(projectSolution('linux', 'downloads-cleanup', 'en')).toBeNull();
    expect(projectExampleInput('linux', 'downloads-cleanup', 'en')).toBeNull();
    expect(projectSolution('python', 'no-such-project', 'en')).toBeNull();
    expect(projectExampleInput('python', 'no-such-project', 'en')).toBeNull();
  });
});
