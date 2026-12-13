import type { TFunction } from 'i18next';
import type { GuessPicture } from './parseGuess';

// The picture in words, for a screen reader: the commits newest first, each
// with its branches and HEAD, and the commits it comes after when that isn't
// the one listed next
export function describePicture(picture: GuessPicture, t: TFunction): string {
  const { commits, labels, head } = picture;
  const subjectOf = new Map(commits.map((c) => [c.id, c.subject]));
  const described = commits.map((commit, row) => {
    const names = labels
      .filter((l) => l.commit === commit.id)
      .filter((l) => !(l.kind === 'branch' && l.name === head.branch))
      .map((l) => l.name);
    if (head.commit === commit.id) {
      names.unshift(
        head.branch ? t('gitGuess.headOn', { branch: head.branch }) : t('gitGuess.headDetached'),
      );
    }
    const next = commits[row + 1]?.id;
    const follows =
      commit.parents.length === 0 || (commit.parents.length === 1 && commit.parents[0] === next)
        ? ''
        : t('gitGuess.after', {
            parents: commit.parents.map((p) => subjectOf.get(p)).join(t('gitGuess.and')),
          });
    return [commit.subject, follows, names.length ? `(${names.join(', ')})` : '']
      .filter(Boolean)
      .join(' ');
  });
  return `${t('gitGuess.newestFirst')} ${described.join('; ')}.`;
}
