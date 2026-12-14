import type { GitFile, GitRepo } from '@cyberstars/shared/terminal';
import { isCaption, isRecord } from '../../visual/checks';
import { parsePicture } from './parseGuess';

// A lesson's drawn Repository panel (```panel): the real panel, with a
// repository the fence describes, and its parts framed in colours, each
// colour's words under it, so the lesson explains the panel on the left
// instead of sending the student to look at the right.
//
//   { "commits": [...], "branches": {...}, "head": "main",   (a guess's picture)
//     "changed": [{ "path": "style.css", "change": "modified" }], "staged": [], "stashes": 0,
//     "marks": [{ "part": "graph", "text": "Each dot is a commit." }, ...] }
//
// A part is one of PANEL_PARTS; a mark names each one once, in the order
// the lesson explains them. A panel that doesn't read gets a reason, which
// the content check prints and the lesson shows the fence as plain text for.

const PANEL_PARTS = [
  'title',
  'graph',
  'id',
  'message',
  'head',
  'branch',
  'changed',
  'staged',
  // Changed and Staged in one frame, for words about both
  'work',
  'stashes',
] as const;
type PanelPart = (typeof PANEL_PARTS)[number];

interface PanelMark {
  part: PanelPart;
  text: string;
}

export interface Panel {
  repo: GitRepo;
  marks: PanelMark[];
}

export type PanelReading = { panel: Panel } | { problem: string };

const MARKS_MAX = 8;
const TEXT_MAX = 400;
const FILES_MAX = 8;
const CHANGES: GitFile['change'][] = [
  'added',
  'modified',
  'deleted',
  'renamed',
  'typechange',
  'untracked',
  'conflict',
];

export function parsePanel(source: string): PanelReading {
  let raw: unknown;
  try {
    raw = JSON.parse(source);
  } catch {
    return { problem: "it isn't JSON" };
  }
  if (!isRecord(raw)) return { problem: "it isn't an object" };
  const picture = parsePicture(raw);
  if (typeof picture === 'string') return { problem: picture };

  const places: Record<'changed' | 'staged', GitFile[]> = { changed: [], staged: [] };
  for (const place of ['changed', 'staged'] as const) {
    const files = raw[place] ?? [];
    if (!Array.isArray(files) || files.length > FILES_MAX) {
      return { problem: `its ${place} must be a list of at most ${FILES_MAX} files` };
    }
    for (const file of files) {
      if (
        !isRecord(file) ||
        !isCaption(file.path) ||
        file.path.includes('\n') ||
        !CHANGES.includes(file.change as GitFile['change'])
      ) {
        return { problem: `its ${place} must hold files with a path and a change` };
      }
      places[place].push({ path: file.path, change: file.change as GitFile['change'] });
    }
  }
  const stashes = raw.stashes ?? 0;
  if (!Number.isInteger(stashes) || (stashes as number) < 0 || (stashes as number) > 99) {
    return { problem: 'its stashes must be a count, 0 to 99' };
  }

  if (!Array.isArray(raw.marks) || raw.marks.length === 0 || raw.marks.length > MARKS_MAX) {
    return { problem: `it needs 1 to ${MARKS_MAX} marks` };
  }
  const marks: PanelMark[] = [];
  for (const [i, mark] of raw.marks.entries()) {
    const which = `mark ${i + 1}`;
    if (!isRecord(mark) || !PANEL_PARTS.includes(mark.part as PanelPart)) {
      return { problem: `${which} must name a part: ${PANEL_PARTS.join(', ')}` };
    }
    if (marks.some((m) => m.part === mark.part)) {
      return { problem: `${which}: the part ${String(mark.part)} is marked twice` };
    }
    if (!isCaption(mark.text) || mark.text.length > TEXT_MAX) {
      return { problem: `${which} needs a text of at most ${TEXT_MAX} characters` };
    }
    if (mark.part === 'branch' && !picture.head.branch) {
      return { problem: `${which}: there is no branch for HEAD to be on` };
    }
    marks.push({ part: mark.part as PanelPart, text: mark.text });
  }
  return {
    panel: {
      repo: {
        kind: 'repo',
        head: picture.head,
        commits: picture.commits,
        labels: picture.labels,
        changed: places.changed,
        staged: places.staged,
        stashes: stashes as number,
      },
      marks,
    },
  };
}
