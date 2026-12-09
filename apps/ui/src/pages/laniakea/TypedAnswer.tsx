import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { QuizAnswer, TypedAnswer as Typed } from '@cyberstars/shared/laniakea';

// A question answered by typing: what the code prints, on as many lines as it
// takes, or a value or an error's name on one line. Once answered it keeps what
// was typed, marked right or wrong, and a wrong one shows the right answer.
export function TypedAnswer({
  typed,
  answer,
  pending,
  onReply,
}: {
  typed: Typed;
  answer: QuizAnswer | undefined;
  pending: boolean;
  onReply: (text: string) => void;
}) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const lines = typed === 'output';
  const shown = answer ? String(answer.reply) : text;
  const state = answer ? (answer.correct ? 'lnk-right' : 'lnk-wrong') : '';
  const send = () => {
    if (!answer && !pending && text.trim() !== '') onReply(text);
  };
  // Typed code isn't prose: no capitals, corrections or spelling marks
  const plain = {
    id: 'lnk-typed',
    value: shown,
    disabled: !!answer || pending,
    autoComplete: 'off',
    autoCapitalize: 'off',
    autoCorrect: 'off',
    spellCheck: false,
    className: `lnk-typed-field ${state}`,
    onChange: (e: { target: { value: string } }) => setText(e.target.value),
  };

  return (
    <form
      className="lnk-typed"
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
    >
      <label className="lnk-label mb-1 block" htmlFor="lnk-typed">
        {t(`laniakea.quiz.typed.${typed}`)}
      </label>
      {lines ? (
        <textarea
          {...plain}
          rows={3}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
      ) : (
        <input {...plain} type="text" />
      )}
      {!answer && (
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-[11px] lnk-dim">{lines ? t('laniakea.quiz.typedLines') : ''}</span>
          <button
            type="submit"
            className="lnk-btn lnk-btn-primary"
            disabled={pending || text.trim() === ''}
          >
            {t('laniakea.quiz.check')}
          </button>
        </div>
      )}
      {answer && !answer.correct && (
        <div className="mt-3">
          <div className="lnk-label mb-1">{t('laniakea.quiz.rightAnswer')}</div>
          <pre className="lnk-code">{String(answer.right)}</pre>
        </div>
      )}
    </form>
  );
}
