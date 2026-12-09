import { useTranslation } from 'react-i18next';
import type { QuizAnswer } from '@cyberstars/shared/laniakea';

// A question answered by clicking a line of its code: each line a button, an
// empty one only a gap. Once answered the right line shows green and a wrong
// pick red.
export function LineAnswer({
  code,
  answer,
  pending,
  onReply,
}: {
  code: string;
  answer: QuizAnswer | undefined;
  pending: boolean;
  onReply: (line: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="mb-[14px]">
      <div className="lnk-label mb-1">{t('laniakea.quiz.clickLine')}</div>
      <ol className="lnk-lines">
        {code.split('\n').map((line, i) => {
          const state = !answer
            ? ''
            : i === answer.right
              ? 'lnk-right'
              : i === answer.reply
                ? 'lnk-wrong'
                : '';
          return (
            <li key={i}>
              {line.trim() === '' ? (
                <span className="lnk-line lnk-line-gap" aria-hidden="true">
                  {' '}
                </span>
              ) : (
                <button
                  type="button"
                  className={`lnk-line ${state}`}
                  disabled={!!answer || pending}
                  aria-label={t('laniakea.quiz.lineLabel', { n: i + 1, line: line.trim() })}
                  aria-pressed={answer ? answer.reply === i : undefined}
                  onClick={() => onReply(i)}
                >
                  <span className="lnk-line-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="lnk-line-text">{line}</span>
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
