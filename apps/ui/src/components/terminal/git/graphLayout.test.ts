import { describe, it, expect } from 'vitest';
import type { GitCommit, GitLabel } from '@cyberstars/shared/terminal';
import {
  MORE_WIDTH,
  branchColour,
  chipWidthOf,
  commitOwners,
  fitting,
  layoutGraph,
} from './graphLayout';

const c = (id: string, ...parents: string[]): GitCommit => ({ id, parents, subject: id });

describe('layoutGraph', () => {
  it('draws a straight history in one lane', () => {
    const { lanes, edges, width } = layoutGraph([c('c', 'b'), c('b', 'a'), c('a')]);
    expect(lanes).toEqual([0, 0, 0]);
    expect(width).toBe(1);
    expect(edges.map((e) => e.points)).toEqual([
      [
        [0, 0],
        [0, 1],
      ],
      [
        [0, 1],
        [0, 2],
      ],
    ]);
  });

  it('gives a merge’s other parent a lane, and joins it back where they split', () => {
    // m merges x (on idea) into y (on main); both come from a
    const { lanes, edges, width } = layoutGraph([
      c('m', 'y', 'x'),
      c('y', 'a'),
      c('x', 'a'),
      c('a'),
    ]);
    expect(lanes).toEqual([0, 0, 1, 0]);
    expect(width).toBe(2);
    const toX = edges.find((e) => e.key === 'm>x')!;
    expect(toX.points).toEqual([
      [0, 0],
      [1, 1],
      [1, 1],
      [1, 2],
    ]);
    // x's line bends back into a's lane on a's row
    expect(edges.find((e) => e.key === 'x>a')!.points).toEqual([
      [1, 2],
      [0, 3],
    ]);
    // y's line goes past x's row in its own lane
    expect(edges.find((e) => e.key === 'y>a')!.points).toEqual([
      [0, 1],
      [0, 2],
      [0, 2],
      [0, 3],
    ]);
  });

  it('puts two branch tips side by side', () => {
    const { lanes } = layoutGraph([c('f', 'a'), c('g', 'a'), c('a')]);
    expect(lanes).toEqual([0, 1, 0]);
  });

  it('never puts a commit on a lane kept for another', () => {
    // Three branches from a, newest commits interleaved
    const commits = [c('p', 'a'), c('q', 'b'), c('r', 'p'), c('b', 'a'), c('a')];
    const { lanes, edges } = layoutGraph(commits);
    for (const edge of edges) {
      const [[, from], ...rest] = edge.points;
      const to = rest[rest.length - 1][1];
      const lanesBetween = commits
        .map((_, row) => row)
        .filter((row) => row > from && row < to)
        .map((row) => lanes[row]);
      if (edge.points.length === 4) expect(lanesBetween).not.toContain(edge.points[1][0]);
    }
  });

  it('starts the line of a parent left out of the picture', () => {
    const { edges } = layoutGraph([c('b', 'a')]);
    expect(edges).toEqual([
      {
        key: 'b>a',
        colourOf: 'b',
        points: [
          [0, 0],
          [0, 0.6],
        ],
        open: true,
      },
    ]);
  });
});

describe('commitOwners', () => {
  it('colours HEAD’s branch first, then the rest down their first parents', () => {
    const commits = [c('m', 'y', 'x'), c('y', 'a'), c('x', 'a'), c('a')];
    const owners = commitOwners(
      commits,
      [
        { name: 'idea', kind: 'branch', commit: 'x' },
        { name: 'main', kind: 'branch', commit: 'm' },
        { name: 'origin/idea', kind: 'remote', commit: 'x' },
      ],
      'main',
    );
    expect(Object.fromEntries(owners)).toEqual({ m: 'main', y: 'main', a: 'main', x: 'idea' });
  });

  it('colours a remote branch as the branch of its name', () => {
    expect(branchColour('main')).toBe(branchColour('main'));
    const owners = commitOwners([c('a')], [{ name: 'origin/main', kind: 'remote', commit: 'a' }]);
    expect(owners.get('a')).toBe('main');
  });
});

describe("a picture's chips", () => {
  const branch = (name: string): GitLabel => ({ name, kind: 'branch', commit: 'c1' });
  const labels = [branch('main'), branch('feature'), branch('release')];
  const all = labels.reduce((sum, l) => sum + chipWidthOf(l) + 4, 0);

  it('are as wide as their names, up to a limit', () => {
    expect(chipWidthOf(branch('feature'))).toBeGreaterThan(chipWidthOf(branch('main')));
    expect(chipWidthOf({ ...branch('main'), kind: 'tag' })).toBeGreaterThan(
      chipWidthOf(branch('main')),
    );
    expect(chipWidthOf(branch('x'.repeat(60)))).toBe(120);
  });

  it('all show when they fit', () => {
    expect(fitting(labels, all, 4)).toEqual(labels);
  });

  it('leave room for the +N of the ones that do not', () => {
    const two = chipWidthOf(labels[0]) + chipWidthOf(labels[1]) + 8;
    expect(fitting(labels, all - 1, 4)).toEqual(labels.slice(0, 2));
    expect(fitting(labels, two + MORE_WIDTH + 4, 4)).toEqual(labels.slice(0, 2));
    expect(fitting(labels, MORE_WIDTH, 4)).toEqual([]);
  });
});
