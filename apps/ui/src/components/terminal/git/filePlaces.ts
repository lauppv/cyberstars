import type { GitFile, GitRepo } from '@cyberstars/shared/terminal';

// Where a file of the repository is now. `unpushed` and `pushed` only with a
// remote, `committed` without one. `change` only where the place alone
// doesn't say it: what isn't staged yet, and a staged delete or rename.
export interface FileState {
  place: 'conflict' | 'untracked' | 'unstaged' | 'staged' | 'unpushed' | 'committed' | 'pushed';
  change?: 'modified' | 'deleted' | 'renamed' | 'typechange';
}

export interface FileWithStates {
  path: string;
  states: FileState[];
}

function stateOf({ change }: GitFile, staged: boolean): FileState {
  if (change === 'conflict' || change === 'untracked') return { place: change };
  if (change === 'added' || (staged && change === 'modified')) {
    return { place: staged ? 'staged' : 'unstaged' };
  }
  return { place: staged ? 'staged' : 'unstaged', change };
}

// Every file by name, so a row keeps its place while its words change. A file
// staged and then changed again has both states.
export function fileStates(repo: GitRepo): FileWithStates[] {
  const files = new Map<string, FileState[]>();
  const add = (file: GitFile, staged: boolean) => {
    const state = stateOf(file, staged);
    const states = files.get(file.path) ?? [];
    if (states.some((s) => s.place === state.place)) return;
    files.set(file.path, [...states, state]);
  };
  for (const file of repo.staged) add(file, true);
  for (const file of repo.changed) add(file, false);
  for (const { path, pushed } of repo.tracked ?? []) {
    if (files.has(path)) continue;
    files.set(path, [
      { place: pushed === undefined ? 'committed' : pushed ? 'pushed' : 'unpushed' },
    ]);
  }
  return [...files]
    .map(([path, states]) => ({ path, states }))
    .sort((a, b) => (a.path < b.path ? -1 : 1));
}

// The same files by their paths from the home folder, as the file panel names
// them: a folder of new files without git's `/` after it
export function filesInHome(repo: GitRepo): FileWithStates[] {
  if (repo.root === undefined) return [];
  const root = repo.root && `${repo.root}/`;
  return fileStates(repo).map((f) => ({ ...f, path: root + f.path.replace(/\/$/, '') }));
}
