import { useTranslation } from 'react-i18next';
import type { GitRepo } from '@cyberstars/shared/terminal';
import { GIT_VIEW_LIMITS } from '@cyberstars/shared/terminal';
import { fileStates, type FileState } from './filePlaces';

// The repository's files, each with where it is now in plain words: the
// colours are those of `git status` (red for what isn't staged, green for what
// is), and a file nothing happened to stays quiet.

const TONES: Record<FileState['place'], string> = {
  conflict: 'var(--warning)',
  untracked: 'var(--error)',
  unstaged: 'var(--error)',
  staged: 'var(--success)',
  unpushed: 'var(--warning)',
  committed: 'var(--text3)',
  pushed: 'var(--text3)',
};

export function FileStates({ repo }: { repo: GitRepo }) {
  const { t } = useTranslation();
  const files = fileStates(repo);
  if (!files.length) {
    // Inside .git, or in a bare repository, there is no work folder to list
    return (
      <p className="text-[12px] text-[var(--text3)] m-0">
        {t(repo.tracked ? 'gitRepo.noFiles' : 'gitRepo.gitFolder')}
      </p>
    );
  }
  return (
    <>
      <ul className="grid grid-cols-[minmax(0,max-content)_auto] gap-x-8 gap-y-0.5 justify-start m-0 p-0 list-none text-[13px]">
        {files.map(({ path, states }) => (
          <li key={path} className="contents">
            <span className="font-mono truncate text-[var(--text)]" title={path}>
              {path}
            </span>
            <StateWords states={states} />
          </li>
        ))}
      </ul>
      <FilesCut repo={repo} />
    </>
  );
}

export function StateWords({ states }: { states: FileState[] }) {
  const { t } = useTranslation();
  return (
    <span>
      {states.map(({ place, change }, i) => (
        <span key={place} style={{ color: TONES[place] }}>
          {i > 0 && <span className="text-[var(--text3)]"> + </span>}
          {change && `${t(`gitRepo.change.${change}`)}, `}
          {t(`gitRepo.place.${place}`)}
        </span>
      ))}
    </span>
  );
}

// The branch the student is on, or that HEAD is on a commit of its own, in
// git's words
export function BranchName({ repo }: { repo: GitRepo }) {
  const { branch } = repo.head;
  return (
    <span
      className={`font-mono font-normal truncate ${branch ? 'text-[var(--text3)]' : 'text-[var(--warning)]'}`}
    >
      {branch ?? 'detached HEAD'}
    </span>
  );
}

export function FilesCut({ repo }: { repo: GitRepo }) {
  const { t } = useTranslation();
  if (!repo.cut?.files) return null;
  return (
    <p className="text-[12px] text-[var(--text3)] m-0 mt-2">
      {t('gitRepo.cut', { count: GIT_VIEW_LIMITS.files })}
    </p>
  );
}
