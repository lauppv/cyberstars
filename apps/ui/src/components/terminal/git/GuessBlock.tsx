import { useContext, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { CommitGraph } from './CommitGraph';
import { sameCommand, type Guess } from './parseGuess';
import { describePicture } from './describePicture';
import { TerminalRuns } from './TerminalRuns';

// A Git lesson's guess (#702): the command the student is about to run and
// three pictures of the repository. The student picks one, and may change it,
// until the command runs in the terminal; then the lesson says whether the
// pick was right and why. Run before a pick, it shows the answer and says
// nothing about right or wrong. Nothing is saved and nothing waits on it.

const LETTERS = ['A', 'B', 'C'];

export function GuessBlock({ guess }: { guess: Guess }) {
  const { t } = useTranslation();
  const name = useId();
  const runs = useContext(TerminalRuns);
  const [picked, setPicked] = useState<number | null>(null);
  const revealed = !!runs?.some((run) => sameCommand(run, guess.command));
  const { answer } = guess;

  let status: string;
  if (!revealed) {
    status =
      picked === null ? t('gitGuess.pick') : t('gitGuess.picked', { letter: LETTERS[picked] });
  } else if (picked === null) {
    status = t('gitGuess.unpicked', { letter: LETTERS[answer] });
  } else {
    status =
      picked === answer ? t('gitGuess.right') : t('gitGuess.wrong', { letter: LETTERS[answer] });
  }
  const result = revealed && picked !== null ? (picked === answer ? 'right' : 'wrong') : null;

  return (
    <section className="my-4 panel rounded p-3 flex flex-col gap-3 font-sans whitespace-normal [&_p]:m-0!">
      <p className="section-label">{t('gitGuess.title')}</p>
      <p className="text-[var(--text)]">{t('gitGuess.question')}</p>
      <code className="block font-mono text-[13px] px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--panel-bg)] text-[var(--text)]">
        {guess.command}
      </code>
      <fieldset disabled={revealed} className="flex flex-col gap-2 border-none p-0 m-0 min-w-0">
        <legend className="sr-only">{t('gitGuess.question')}</legend>
        {guess.choices.map((picture, i) => {
          const isPicked = picked === i;
          const isAnswer = revealed && i === answer;
          const border = isAnswer
            ? 'border-[var(--success)]'
            : revealed && isPicked
              ? 'border-[var(--warning)]'
              : isPicked
                ? 'border-[var(--accent)]'
                : 'border-[var(--border)]';
          // relative: the hidden radio is placed inside its own picture.
          // Without it, it sat on the dev mode's fixed shell, far below, and
          // focusing it on a click scrolled that overflow-hidden shell away,
          // leaving a black screen.
          return (
            <label
              key={i}
              data-choice={i}
              className={`relative flex flex-col gap-2 px-2.5 py-2 rounded-[var(--radius)] border-2 ${border} bg-[var(--panel-bg)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent)] ${revealed ? '' : 'cursor-pointer hover:border-[var(--accent)]'}`}
            >
              <span className="flex items-center gap-2 text-[13px] font-semibold text-[var(--text2)]">
                <input
                  type="radio"
                  name={name}
                  className="sr-only"
                  checked={isPicked}
                  onChange={() => setPicked(i)}
                />
                {t('gitGuess.choice', { letter: LETTERS[i] })}
                {isAnswer && (
                  <Check
                    size={14}
                    strokeWidth={2.5}
                    className="text-[var(--success)]"
                    aria-hidden
                  />
                )}
                <span className="sr-only">{describePicture(picture, t)}</span>
              </span>
              <div aria-hidden className="min-w-0 overflow-hidden">
                <CommitGraph
                  commits={picture.commits}
                  labels={picture.labels}
                  head={picture.head}
                  compact
                />
              </div>
            </label>
          );
        })}
      </fieldset>
      <div aria-live="polite" className="flex flex-col gap-1">
        <p
          data-result={result ?? undefined}
          className={
            result === 'right'
              ? 'font-semibold text-[var(--success)]'
              : result === 'wrong'
                ? 'font-semibold text-[var(--warning)]'
                : revealed
                  ? 'font-semibold text-[var(--text)]'
                  : 'text-[var(--text2)]'
          }
        >
          {status}
        </p>
        {revealed && <p className="text-[var(--text)]">{guess.why}</p>}
      </div>
    </section>
  );
}
