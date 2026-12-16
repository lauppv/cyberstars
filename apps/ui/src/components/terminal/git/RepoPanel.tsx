import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, GitBranch } from 'lucide-react';
import type { GitRepoView } from '@cyberstars/shared/terminal';
import { BranchName, FileStates } from './FileStates';

// A Git lesson's files above its terminal: each one's name and where it is
// now (FileStates). The history is left to the terminal's own commands, as at
// work. The server sends the repository with every command's answer. The list
// folds away, the choice kept on the device, and never takes more than about
// half the pane, so the prompt stays in sight. With the file panel open beside
// the terminal, its list carries the same words instead (FilePanel).

const FOLDED_KEY = 'cyberstars.gitRepo.folded';

function readFolded(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

// `foldKey`: where the fold is kept, a playground's apart from the lesson's
// `fit`: its terminal is sized by what it holds, so the panel's room is a
// share of the window, not of a height it doesn't have
export function RepoPanel({
  repo,
  foldKey = FOLDED_KEY,
  fit = false,
}: {
  repo: GitRepoView;
  foldKey?: string;
  fit?: boolean;
}) {
  const { t } = useTranslation();
  const [folded, setFolded] = useState(() => readFolded(foldKey));
  const toggle = () => {
    setFolded((was) => {
      try {
        localStorage.setItem(foldKey, was ? '0' : '1');
      } catch {
        /* the choice just isn't kept */
      }
      return !was;
    });
  };

  return (
    <section
      aria-label={t('gitRepo.region')}
      className={`shrink-0 flex flex-col border-b border-[var(--border)] bg-[rgba(13,17,23,0.3)] ${folded ? '' : fit ? 'max-h-[40vh]' : 'max-h-[45%]'}`}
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
        {repo.kind === 'repo' && <BranchName repo={repo} />}
        <ChevronDown
          size={14}
          strokeWidth={1.75}
          className={`ml-auto shrink-0 transition-transform ${folded ? '-rotate-90' : ''}`}
        />
      </button>
      {!folded && (
        // Scrolls on its own, with the keyboard too
        <div tabIndex={0} className="overflow-auto px-4 pb-3 min-h-0">
          {repo.kind === 'repo' ? (
            <FileStates repo={repo} />
          ) : (
            <Note>{t(`gitRepo.${repo.kind}`)}</Note>
          )}
        </div>
      )}
    </section>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] text-[var(--text3)] m-0">{children}</p>;
}
