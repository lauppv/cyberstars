import { describe, it, expect } from 'vitest';
import { parsePanel } from './parsePanel';

const picture = {
  commits: [
    { id: 'b2', parents: ['a1'], subject: 'Add a footer' },
    { id: 'a1', parents: [], subject: 'Start the site' },
  ],
  branches: { main: 'b2' },
  head: 'main',
};

describe('parsePanel', () => {
  it('reads the repository and the marks in their order', () => {
    const read = parsePanel(
      JSON.stringify({
        ...picture,
        changed: [{ path: 'style.css', change: 'modified' }],
        marks: [
          { part: 'graph', text: 'Each dot is a commit.' },
          { part: 'head', text: 'Where you are.' },
        ],
      }),
    );
    expect(read).toEqual({
      panel: {
        repo: {
          kind: 'repo',
          head: { branch: 'main', commit: 'b2' },
          commits: picture.commits,
          labels: [{ name: 'main', kind: 'branch', commit: 'b2' }],
          changed: [{ path: 'style.css', change: 'modified' }],
          staged: [],
          stashes: 0,
        },
        marks: [
          { part: 'graph', text: 'Each dot is a commit.' },
          { part: 'head', text: 'Where you are.' },
        ],
      },
    });
  });

  it('names what is wrong', () => {
    const problem = (extra: object) => {
      const read = parsePanel(JSON.stringify({ ...picture, ...extra }));
      return 'problem' in read ? read.problem : null;
    };
    expect(parsePanel('{')).toEqual({ problem: "it isn't JSON" });
    expect(problem({ marks: [] })).toBe('it needs 1 to 8 marks');
    expect(problem({ marks: [{ part: 'logo', text: 'x' }] })).toMatch(/must name a part/);
    expect(
      problem({
        marks: [
          { part: 'id', text: 'x' },
          { part: 'id', text: 'y' },
        ],
      }),
    ).toBe('mark 2: the part id is marked twice');
    expect(problem({ marks: [{ part: 'id', text: ' ' }] })).toMatch(/needs a text/);
    expect(problem({ changed: [{ path: 'a' }], marks: [{ part: 'id', text: 'x' }] })).toBe(
      'its changed must hold files with a path and a change',
    );
    expect(problem({ stashes: -1, marks: [{ part: 'id', text: 'x' }] })).toBe(
      'its stashes must be a count, 0 to 99',
    );
    expect(problem({ head: 'a1', marks: [{ part: 'branch', text: 'x' }] })).toBe(
      'mark 1: there is no branch for HEAD to be on',
    );
  });
});
