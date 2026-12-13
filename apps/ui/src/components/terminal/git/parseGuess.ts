import type { GitCommit, GitLabel } from '@cyberstars/shared/terminal';
import { isCaption, isRecord } from '../../visual/checks';

// A Git lesson's ```guess fence (#702) holds JSON: the command the student is
// about to run, three pictures of the repository and the place of the one the
// command makes, with a sentence on why. Each picture is the live graph's own
// data, written by hand:
//
//   {
//     "command": "git merge feature",
//     "answer": 1,
//     "why": "Both branches moved on, so the merge makes a commit with two parents.",
//     "choices": [
//       {
//         "commits": [
//           { "id": "c3", "parents": ["c2", "f1"], "subject": "Merge feature" },
//           { "id": "f1", "parents": ["c1"], "subject": "Add login" },
//           ...
//         ],
//         "branches": { "main": "c3", "feature": "f1" },
//         "remotes": { "origin/main": "c1" },
//         "head": "main"
//       },
//       ...
//     ]
//   }
//
// Commits go newest first, every parent after its children, as the live graph
// draws them; `head` names a branch, or a commit when HEAD is detached. A
// picture that doesn't fit gets a reason, which the content check prints and
// the lesson shows the fence as plain text for.

export interface GuessPicture {
  commits: GitCommit[];
  labels: GitLabel[];
  head: { branch?: string; commit: string };
}

export interface Guess {
  command: string;
  choices: GuessPicture[];
  answer: number;
  why: string;
}

const GUESS_CHOICES = 3;

// What a picture's id, name and subject may hold: an id is shown as the live
// graph shows a commit's short id, seven characters at most
const ID = /^[0-9a-z]{1,7}$/;
const NAME_MAX = 40;
const SUBJECT_MAX = 72;

export type GuessReading = { guess: Guess } | { problem: string };

export function parseGuess(source: string): GuessReading {
  let raw: unknown;
  try {
    raw = JSON.parse(source);
  } catch {
    return { problem: "it isn't JSON" };
  }
  if (!isRecord(raw)) return { problem: "it isn't an object" };
  const { command, choices, answer, why } = raw;
  if (!isCaption(command) || command.includes('\n')) {
    return { problem: 'its command must be one line' };
  }
  if (!isCaption(why)) return { problem: 'it has no why' };
  if (!Array.isArray(choices) || choices.length !== GUESS_CHOICES) {
    return { problem: `it needs ${GUESS_CHOICES} choices` };
  }
  if (!Number.isInteger(answer) || (answer as number) < 0 || (answer as number) >= GUESS_CHOICES) {
    return { problem: `its answer must be the place of a choice, 0 to ${GUESS_CHOICES - 1}` };
  }
  const pictures: GuessPicture[] = [];
  for (const [i, choice] of choices.entries()) {
    const picture = parsePicture(choice);
    if (typeof picture === 'string') return { problem: `choice ${i + 1}: ${picture}` };
    pictures.push(picture);
  }
  const drawn = pictures.map((p) => JSON.stringify(p));
  if (new Set(drawn).size !== drawn.length) return { problem: 'two choices are the same picture' };
  return {
    guess: { command: command.trim(), choices: pictures, answer: answer as number, why },
  };
}

// The picture, or what is wrong with it (a ```repo film's steps are read the
// same way)
export function parsePicture(raw: unknown): GuessPicture | string {
  if (!isRecord(raw)) return "it isn't an object";
  if (!Array.isArray(raw.commits) || raw.commits.length === 0) return 'it has no commits';
  const commits: GitCommit[] = [];
  const seen = new Set<string>();
  for (const commit of raw.commits) {
    if (!isRecord(commit) || typeof commit.id !== 'string' || !ID.test(commit.id)) {
      return 'a commit id must be 1 to 7 small letters or digits';
    }
    const { id, parents, subject } = commit;
    if (seen.has(id)) return `the commit ${id} is there twice`;
    if (!isCaption(subject) || subject.length > SUBJECT_MAX || subject.includes('\n')) {
      return `the commit ${id} needs a subject of one line, ${SUBJECT_MAX} characters at most`;
    }
    if (!Array.isArray(parents) || !parents.every((p) => typeof p === 'string')) {
      return `the commit ${id} needs a list of parents`;
    }
    if (new Set(parents).size !== parents.length) return `the commit ${id} names a parent twice`;
    seen.add(id);
    commits.push({ id, parents: [...parents], subject });
  }
  // Every parent is drawn, below its child
  for (const [row, commit] of commits.entries()) {
    for (const parent of commit.parents) {
      const at = commits.findIndex((c) => c.id === parent);
      if (at === -1) return `the commit ${commit.id} has a parent ${parent} that isn't there`;
      if (at <= row) return `the commit ${parent} must come after its child ${commit.id}`;
    }
  }

  const labels: GitLabel[] = [];
  for (const kind of ['branches', 'remotes'] as const) {
    const named = raw[kind];
    if (named === undefined) continue;
    if (!isRecord(named)) return `its ${kind} must be an object of names and commits`;
    for (const [name, commit] of Object.entries(named)) {
      const problem = nameProblem(name, kind === 'remotes');
      if (problem) return problem;
      if (typeof commit !== 'string' || !seen.has(commit)) {
        return `the ${kind === 'remotes' ? 'remote branch' : 'branch'} ${name} is on a commit that isn't there`;
      }
      labels.push({ name, kind: kind === 'remotes' ? 'remote' : 'branch', commit });
    }
  }

  const { head } = raw;
  if (typeof head !== 'string') return 'it needs a head: a branch, or a commit';
  const branch = labels.find((l) => l.kind === 'branch' && l.name === head);
  if (branch) return { commits, labels, head: { branch: head, commit: branch.commit } };
  if (seen.has(head)) return { commits, labels, head: { commit: head } };
  return `its head ${head} is neither a branch nor a commit of the picture`;
}

function nameProblem(name: string, remote: boolean): string | null {
  // Names the terminal shows as they are, so plain ASCII without spaces
  if (!/^[\x21-\x7e]+$/.test(name) || name.length > NAME_MAX) {
    return `the name ${name} must be ASCII without spaces, ${NAME_MAX} characters at most`;
  }
  if (remote && !/^[^/]+\/.+$/.test(name)) {
    return `the remote branch ${name} must be named as remote/branch`;
  }
  return null;
}

// The command the student typed is the guess's, spaces aside
export function sameCommand(typed: string, command: string): boolean {
  const plain = (text: string) => text.trim().split(/\s+/).join(' ');
  return plain(typed) === plain(command);
}
