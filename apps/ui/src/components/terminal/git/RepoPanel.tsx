import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, GitBranch } from 'lucide-react';
import type { GitFile, GitRepoView } from '@cyberstars/shared/terminal';
import { GIT_VIEW_LIMITS } from '@cyberstars/shared/terminal';
import { CommitGraph } from './CommitGraph';
import { uniqueKeys } from './uniqueKey';

// A Git lesson's repository above its terminal (#699): the commit graph, the
// three places a change goes through (changed, staged, stashed) and, when
// there is one, what the remote holds. The server sends it with every
// command's answer. It folds away, the choice kept on the device, and never
// takes more than about half the pane, so the prompt stays in sight.

const FOLDED_KEY = 'cyberstars.gitRepo.folded';

function readFolded(): boolean {
  try {
    return localStorage.getItem(FOLDED_KEY) === '1';
  } catch {
    return false;
  }
}

export function RepoPanel({ repo }: { repo: GitRepoView }) {
  const { t } = useTranslation();
  const [folded, setFolded] = useState(readFolded);
  const toggle = () => {
    setFolded((was) => {
      try {
        localStorage.setItem(FOLDED_KEY, was ? '0' : '1');
      } catch {
        /* the choice just isn't kept */
      }
      return !was;
    });
  };

  return (
    <section
      aria-label={t('gitRepo.region')}
      className={`shrink-0 flex flex-col border-b border-[var(--border)] bg-[rgba(13,17,23,0.3)] ${folded ? '' : 'max-h-[45%]'}`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!folded}
        aria-label={folded ? t('gitRepo.show') : t('gitRepo.hide')}
        className="flex items-center gap-2 px-4 py-1.5 text-left text-[12px] font-semibold text-[var(--text2)] hover:text-[var(--text)] bg-transparent border-none cursor-pointer"
      >
        <GitBranch size={14} strokeWidth={1.75} className="text-[var(--text3)]" />
        {t('gitRepo.title')}
        {repo.kind === 'repo' && repo.head.branch && (
          <span className="font-mono font-normal text-[var(--text3)] truncate">
            {repo.head.branch}
          </span>
        )}
        <ChevronDown
          size={14}
          strokeWidth={1.75}
          className={`ml-auto shrink-0 transition-transform ${folded ? '-rotate-90' : ''}`}
        />
      </button>
      {!folded && (
        // Scrolls on its own, with the keyboard too
        <div tabIndex={0} className="overflow-auto px-4 pb-3 min-h-0">
          <RepoBody repo={repo} />
        </div>
      )}
    </section>
  );
}

function RepoBody({ repo }: { repo: GitRepoView }) {
  const { t } = useTranslation();
  if (repo.kind === 'none') return <Note>{t('gitRepo.none')}</Note>;
  if (repo.kind === 'unreadable') return <Note>{t('gitRepo.unreadable')}</Note>;
  return (
    <div className="flex flex-col gap-3">
      {repo.commits.length ? (
        <CommitGraph commits={repo.commits} labels={repo.labels} head={repo.head} />
      ) : (
        <Note>{t('gitRepo.noCommits')}</Note>
      )}
      {repo.cut?.commits && (
        <Note>{t('gitRepo.cut.commits', { count: GIT_VIEW_LIMITS.commits })}</Note>
      )}
      {repo.cut?.labels && (
        <Note>{t('gitRepo.cut.labels', { count: GIT_VIEW_LIMITS.labels })}</Note>
      )}

      <div className="grid grid-cols-[1fr_1fr_auto] gap-3">
        <Place title={t('gitRepo.changed')} files={repo.changed} tone="var(--error)" />
        <Place title={t('gitRepo.staged')} files={repo.staged} tone="var(--success)" />
        <div className="min-w-0">
          <PlaceTitle>{t('gitRepo.stashes')}</PlaceTitle>
          <span className="text-[12px] text-[var(--text)]">{repo.stashes}</span>
        </div>
      </div>
      {repo.cut?.files && <Note>{t('gitRepo.cut.files', { count: GIT_VIEW_LIMITS.files })}</Note>}

      {repo.remote && (
        <div className="rounded-[var(--radius)] border border-[var(--border)] px-3 py-2">
          <PlaceTitle>{t('gitRepo.remote', { name: repo.remote.name })}</PlaceTitle>
          {repo.remote.commits.length ? (
            <CommitGraph commits={repo.remote.commits} labels={repo.remote.labels} compact />
          ) : (
            <Note>{t('gitRepo.remoteEmpty')}</Note>
          )}
          {repo.remote.cut && <Note>{t('gitRepo.cut.remote')}</Note>}
        </div>
      )}
    </div>
  );
}

const MARKS: Record<GitFile['change'], string> = {
  added: 'A',
  modified: 'M',
  deleted: 'D',
  renamed: 'R',
  typechange: 'T',
  untracked: '?',
  conflict: 'U',
};

function Place({ title, files, tone }: { title: string; files: GitFile[]; tone: string }) {
  const { t } = useTranslation();
  const keyOf = uniqueKeys();
  return (
    <div className="min-w-0">
      <PlaceTitle>{title}</PlaceTitle>
      {files.length === 0 ? (
        <span className="text-[12px] text-[var(--text3)]">{t('gitRepo.nothing')}</span>
      ) : (
        <ul className="flex flex-col gap-0.5">
          {files.map((file) => (
            <li
              key={keyOf(`${file.change}:${file.path}`)}
              className="git-new flex items-center gap-1.5 text-[12px] min-w-0"
            >
              <span
                aria-hidden
                className="font-mono font-bold shrink-0 w-3 text-center"
                style={{ color: file.change === 'conflict' ? 'var(--warning)' : tone }}
              >
                {MARKS[file.change]}
              </span>
              <span className="font-mono truncate text-[var(--text)]" title={file.path}>
                {file.path}
              </span>
              <span className="sr-only">{t(`gitRepo.change.${file.change}`)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PlaceTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text3)] mb-1">
      {children}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] text-[var(--text3)] m-0">{children}</p>;
}
