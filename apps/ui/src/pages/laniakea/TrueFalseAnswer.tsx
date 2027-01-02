import { useTranslation } from 'react-i18next';
import type { QuizAnswer } from '@cyberstars/shared/laniakea';

// A question answered with true or false. Once answered the right one shows
// green and a wrong pick red.
export function TrueFalseAnswer({
  answer,
  pending,
  onReply,
}: {
  answer: QuizAnswer | undefined;
  pending: boolean;
  onReply: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="lnk-true-false">
      {[true, false].map((value) => {
        const state = !answer
          ? ''
          : value === answer.right
            ? 'lnk-right'
            : value === answer.reply
              ? 'lnk-wrong'
              : '';
        return (
          <button
            key={String(value)}
            type="button"
            className={`lnk-option ${state}`}
            disabled={!!answer || pending}
            aria-pressed={answer ? answer.reply === value : undefined}
            onClick={() => onReply(value)}
          >
            {t(value ? 'laniakea.quiz.true' : 'laniakea.quiz.false')}
          </button>
        );
      })}
    </div>
  );
}
