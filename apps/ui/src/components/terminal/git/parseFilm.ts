import { isCaption, isRecord } from '../../visual/checks';
import { parsePicture, type GuessPicture } from './parseGuess';

// The films of a Git lesson's text: what the repository looks like step by
// step, as JSON in a fence of their own.
//
// ```repo draws the history, each step a picture in a guess's shape (see
// parseGuess.ts) with a caption, and the command that made it when there is
// one:
//
//   { "steps": [
//     { "caption": "Two commits on main.", "commits": [...], "branches": {...}, "head": "main" },
//     { "command": "git commit", "caption": "...", "commits": [...], ... }
//   ] }
//
// ```places draws the three places a file goes through, each step the files
// in the folder, in the staging area and the commits of the history, newest
// first:
//
//   { "steps": [
//     { "caption": "You changed index.html.", "folder": ["index.html"], "staged": [], "history": ["Add a footer"] }
//   ] }
//
// A film that doesn't read gets a reason, which the content check prints and
// the lesson shows the fence as plain text for.

export interface RepoStep {
  caption: string;
  command?: string;
  picture: GuessPicture;
}

export interface PlacesStep {
  caption: string;
  command?: string;
  folder: string[];
  staged: string[];
  history: string[];
}

export type Film = { kind: 'repo'; steps: RepoStep[] } | { kind: 'places'; steps: PlacesStep[] };

export type FilmReading = { film: Film } | { problem: string };

const MAX_STEPS = 12;
const ITEM_MAX = 60;
const ITEMS_MAX = 8;

export function parseFilm(kind: Film['kind'], source: string): FilmReading {
  let raw: unknown;
  try {
    raw = JSON.parse(source);
  } catch {
    return { problem: "it isn't JSON" };
  }
  if (!isRecord(raw) || !Array.isArray(raw.steps)) return { problem: 'it needs a list of steps' };
  if (raw.steps.length < 2 || raw.steps.length > MAX_STEPS) {
    return { problem: `it needs 2 to ${MAX_STEPS} steps` };
  }
  const repo: RepoStep[] = [];
  const places: PlacesStep[] = [];
  for (const [i, step] of raw.steps.entries()) {
    const which = `step ${i + 1}`;
    if (!isRecord(step)) return { problem: `${which} isn't an object` };
    const { caption, command } = step;
    if (!isCaption(caption)) return { problem: `${which} has no caption` };
    if (command !== undefined && (!isCaption(command) || command.includes('\n'))) {
      return { problem: `${which}: its command must be one line` };
    }
    const said = { caption, ...(command === undefined ? {} : { command: command.trim() }) };
    if (kind === 'repo') {
      const picture = parsePicture(step);
      if (typeof picture === 'string') return { problem: `${which}: ${picture}` };
      repo.push({ ...said, picture });
    } else {
      const lists: Record<'folder' | 'staged' | 'history', string[]> = {
        folder: [],
        staged: [],
        history: [],
      };
      for (const place of ['folder', 'staged', 'history'] as const) {
        const items = step[place];
        if (
          !Array.isArray(items) ||
          items.length > ITEMS_MAX ||
          !items.every((item) => isCaption(item) && item.length <= ITEM_MAX && !item.includes('\n'))
        ) {
          return {
            problem: `${which}: its ${place} must be a list of at most ${ITEMS_MAX} names of one line`,
          };
        }
        lists[place] = [...items];
      }
      places.push({ ...said, ...lists });
    }
  }
  return { film: kind === 'repo' ? { kind, steps: repo } : { kind, steps: places } };
}

// What changed in a place since the step before: its new names, to light up
export function newIn(before: string[] | undefined, now: string[]): Set<string> {
  return new Set(before ? now.filter((name) => !before.includes(name)) : []);
}
