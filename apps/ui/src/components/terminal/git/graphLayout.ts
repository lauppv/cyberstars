import type { GitCommit, GitLabel } from '@cyberstars/shared/terminal';

// Where each commit of a repository's picture sits: a row each, newest on
// top, and a lane, the column of its line. A commit takes the lane its child
// kept for it; a merge's other parents get lanes of their own, and lanes kept
// for the same commit meet on its row.

export type LanePoint = [lane: number, row: number];

interface GraphEdge {
  // child>parent
  key: string;
  // The line's colour is the child's branch for its first parent, the
  // parent's for a merge's other ones
  colourOf: string;
  // The parent's line: a bend into the lane kept for the parent, down it, and
  // a bend into the parent's own lane
  points: LanePoint[];
  // The parent isn't drawn (past the picture's limit): the line just starts
  open?: boolean;
}

export interface GraphLayout {
  lanes: number[];
  edges: GraphEdge[];
  width: number;
}

export function layoutGraph(commits: GitCommit[]): GraphLayout {
  const kept: (string | null)[] = [];
  const lanes: number[] = [];
  const parentLines: { child: number; via: number; parent: string; first: boolean }[] = [];
  let width = 0;
  const free = () => {
    const at = kept.indexOf(null);
    return at === -1 ? kept.length : at;
  };
  commits.forEach((commit, row) => {
    const waiting = kept.indexOf(commit.id);
    const lane = waiting === -1 ? free() : waiting;
    for (let i = 0; i < kept.length; i++) if (kept[i] === commit.id) kept[i] = null;
    kept[lane] = null;
    lanes.push(lane);
    commit.parents.forEach((parent, i) => {
      let via = lane;
      if (i > 0) {
        const at = kept.indexOf(parent);
        via = at === -1 ? free() : at;
      }
      kept[via] = parent;
      parentLines.push({ child: row, via, parent, first: i === 0 });
    });
    width = Math.max(width, kept.length, lane + 1);
    while (kept.length && kept[kept.length - 1] === null) kept.pop();
  });

  const rowOf = new Map(commits.map((c, i) => [c.id, i]));
  const edges = parentLines.map(({ child, via, parent, first }): GraphEdge => {
    const key = `${commits[child].id}>${parent}`;
    const colourOf = first ? commits[child].id : parent;
    const from: LanePoint = [lanes[child], child];
    const row = rowOf.get(parent);
    if (row === undefined) {
      return { key, colourOf, points: [from, [via, child + 0.6]], open: true };
    }
    const to: LanePoint = [lanes[row], row];
    if (row === child + 1) return { key, colourOf, points: [from, to] };
    return { key, colourOf, points: [from, [via, child + 1], [via, row - 1], to] };
  });
  return { lanes, edges, width };
}

// Which branch each commit is on, for its colour: going down the first
// parents from each label, HEAD's branch first, then the other branches, the
// remote ones and the tags. A remote branch is coloured as the branch of the
// same name (`origin/main` as `main`).
export function commitOwners(
  commits: GitCommit[],
  labels: GitLabel[],
  headBranch?: string,
): Map<string, string> {
  const byId = new Map(commits.map((c) => [c.id, c]));
  const order = { branch: 0, remote: 1, tag: 2 };
  const sorted = [...labels].sort(
    (a, b) =>
      Number(b.name === headBranch && b.kind === 'branch') -
        Number(a.name === headBranch && a.kind === 'branch') || order[a.kind] - order[b.kind],
  );
  const owners = new Map<string, string>();
  for (const label of sorted) {
    const name = colourName(label);
    let commit = byId.get(label.commit);
    while (commit && !owners.has(commit.id)) {
      owners.set(commit.id, name);
      commit = byId.get(commit.parents[0]);
    }
  }
  return owners;
}

export function colourName(label: GitLabel): string {
  return label.kind === 'remote' ? label.name.slice(label.name.indexOf('/') + 1) : label.name;
}

// Eight colours that read on the dark panel, one per branch name
const PALETTE = [
  '#7aa2f7',
  '#9ece6a',
  '#e0af68',
  '#f7768e',
  '#bb9af7',
  '#2ac3de',
  '#ff9e64',
  '#73daca',
];

export function branchColour(name: string): string {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

// A +N chip, for the labels a row folds away
export const MORE_WIDTH = 36;

// A picture's chip, about as wide as its name: the chips' 10.5px letters,
// their padding and border, and a tag's icon
export function chipWidthOf(label: GitLabel): number {
  return Math.min(120, Math.ceil(label.name.length * 6.5) + 16 + (label.kind === 'tag' ? 14 : 0));
}

// The labels of a picture's row that fit in `room`, leaving room for the +N
// of the rest
export function fitting(own: GitLabel[], room: number, gap: number): GitLabel[] {
  const widths = own.map(chipWidthOf);
  if (widths.reduce((sum, w) => sum + w + gap, 0) <= room) return own;
  let used = MORE_WIDTH + gap;
  let count = 0;
  while (count < own.length && used + widths[count] + gap <= room) used += widths[count++] + gap;
  return own.slice(0, count);
}
