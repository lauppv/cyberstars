import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Rocket, Shield, X } from 'lucide-react';
import {
  FOREVER_LEVEL,
  quizOut,
  quizPass,
  type QuizAnswer,
  type QuizAnswerResult,
  type QuizQuestion,
  type QuizReply,
  type QuizView,
} from '@cyberstars/shared/laniakea';
import { ApiClientError } from '../../services/apiClient';
import * as laniakeaService from '../../services/laniakeaService';
import { statusOf } from './planetStatus';
import { formatWait } from './waitText';
import { withCode } from './codeText';
import { SendFeedback } from '../../components/support/SendFeedback';
import { TypedAnswer } from './TypedAnswer';
import { LineAnswer } from './LineAnswer';
import { OrderAnswer } from './OrderAnswer';
import { TrueFalseAnswer } from './TrueFalseAnswer';

const LETTERS = ['A', 'B', 'C', 'D'];

type Phase = 'loading' | 'failed' | 'asking' | 'done';

// The question as the student saw it, for a report about it
function asShown(question: QuizQuestion, answer: QuizAnswer): string {
  const lines = [question.text, question.code, question.output && `Output:\n${question.output}`];
  if (question.form === 'order') {
    const put = (order: unknown) =>
      (Array.isArray(order) ? order : []).map((i: number) => question.lines[i]).join('\n');
    lines[0] = 'Put the lines in order so that the program prints the output.';
    lines.push(`Put in this order:\n${put(answer.reply)}`, `Right:\n${put(answer.right)}`);
  }
  if (question.form === 'type') {
    lines.push(`Typed: ${answer.reply}`, `Right: ${answer.right}`);
  }
  if (question.form === 'click-line') {
    lines.push(
      `Clicked line ${Number(answer.reply) + 1}, the right one is ${Number(answer.right) + 1}`,
    );
  }
  if (question.form === 'true-false') {
    lines[0] = 'True or false: the program prints exactly the output.';
    lines.push(`Said: ${answer.reply}`, `Right: ${answer.right}`);
  }
  if (question.form === 'choose') {
    lines.push(
      ...question.options.map(
        (o, i) =>
          `${LETTERS[i]}. ${o}${i === answer.right ? ' (right)' : ''}${i === answer.reply && !answer.correct ? ' (picked)' : ''}`,
      ),
    );
  }
  return lines.filter(Boolean).join('\n');
}

// What the dialog needs of a test, a planet's and the recap alike: its
// questions with the answers so far, and for each new answer whether the test
// goes on.
interface TestView {
  questions: QuizQuestion[];
  answers: QuizAnswer[];
}
interface TestResult extends QuizAnswer {
  status: string;
}

// How far a test is: the answers so far and the question on screen.
export interface TestProgress<V> {
  view: V;
  answers: QuizAnswer[];
  shown: number;
}

// A test, one question at a time, the right answer shown as soon as one is
// given. Leaving it halfway keeps it on the server, so it opens again where it
// was. What kind of test it is comes from outside: how it starts and takes an
// answer, and how it is told, over the question and once it is over.
export function TestDialog<V extends TestView, R extends TestResult>({
  title,
  label,
  source,
  titles,
  start,
  answer,
  head,
  note,
  about,
  outcome,
  another,
  onClose,
}: {
  // The dialog's name, before the test is read too, and the line over it.
  title: (view: V | null) => string;
  label: (view: V) => string;
  // Where its questions come from, under the title, when that needs saying.
  source?: (view: V) => string | null;
  // The planets' names: a borrowed question says which one it is from, since it
  // may speak of "the lesson".
  titles: Map<string, string>;
  // Opens the test, or another one once it is over.
  start: (again: boolean) => Promise<V>;
  answer: (view: V, index: number, reply: QuizReply) => Promise<R>;
  // How the test goes so far, over the question.
  head: (progress: TestProgress<V>) => ReactNode;
  // What the answer just given brought, under its verdict.
  note?: (view: V, result: R) => ReactNode;
  // The planet the question at `index` is about, for a report about it.
  about: (view: V, index: number) => { planet: string; path: string };
  outcome: (progress: TestProgress<V>, result: R) => ReactNode;
  // The name of the way to another test once this one is over, when there is one.
  another?: (progress: TestProgress<V>) => string | null;
  // The last answer's result when the test is over, null when it was left.
  onClose: (result: R | null) => void;
}) {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<Phase>('loading');
  const [error, setError] = useState('');
  const [view, setView] = useState<V | null>(null);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  // The question on screen: the one answered last while its answer shows
  const [shown, setShown] = useState(0);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<R | null>(null);
  const card = useRef<HTMLDivElement>(null);

  const take = useCallback((v: V) => {
    setView(v);
    setAnswers(v.answers);
    setShown(Math.min(v.answers.length, v.questions.length - 1));
    setResult(null);
    setPhase('asking');
  }, []);
  const open = useCallback(
    (again = false) => {
      start(again)
        .then(take)
        .catch((err: Error) => {
          setError(err.message);
          setPhase('failed');
        });
    },
    [start, take],
  );

  useEffect(open, [open]);
  // The field of a question to type takes the keys at once; otherwise the card
  // does, for the options' keys and Enter
  useEffect(() => {
    const field = card.current?.querySelector<HTMLElement>('.lnk-typed-field:not(:disabled)');
    (field ?? card.current)?.focus();
  }, [phase, shown, answers.length, view]);

  const answered = answers[shown];
  const over = result !== null && result.status !== 'active';

  const reply = (given: QuizReply) => {
    if (!view || answered || pending) return;
    setPending(true);
    setError('');
    answer(view, shown, given)
      .then((r) => {
        setAnswers((list) => [...list, { reply: r.reply, correct: r.correct, right: r.right }]);
        setResult(r);
      })
      .catch(async (err: Error) => {
        // A tab from before this way of asking has the server ask the test's
        // questions with their options, so the answer no longer fits: the test
        // is read again and the question shows as it is asked now
        if (err instanceof ApiClientError && err.status === 400) {
          const again = await start(false);
          if (again.questions[shown]?.form !== view.questions[shown].form) {
            take(again);
            setError(t('laniakea.quiz.askedAnew'));
            return;
          }
        }
        setError(err.message);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setPending(false));
  };

  const next = () => {
    if (over) setPhase('done');
    else if (answered) setShown((i) => i + 1);
  };

  const close = () => onClose(over ? result : null);

  const onKey = (e: React.KeyboardEvent) => {
    e.stopPropagation();
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (phase !== 'asking') {
      // Enter on a button presses that button, such as the one for another test
      const onButton = (e.target as HTMLElement).closest('button');
      if (e.key === 'Enter' && phase === 'done' && !onButton) close();
      return;
    }
    if (answered) {
      if (e.key === 'Enter') next();
      return;
    }
    if (question?.form !== 'choose') return;
    const pick =
      '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    if (pick >= 0) reply(pick);
  };

  const question = view?.questions[shown];
  // A question about code, one asking for code that prints an output, or one
  // whose options are programs shows every option in the code font, so they all
  // read alike
  const codeOptions =
    question?.form === 'choose' &&
    (question.code !== null ||
      question.output !== null ||
      question.options.some((o) => o.includes('\n')));
  const name = title(view);
  const from = view && source?.(view);
  const progress = view && { view, answers, shown };
  const more = phase === 'done' && progress ? (another?.(progress) ?? null) : null;

  return (
    <div className="lnk-quiz" role="dialog" aria-modal="true" aria-label={name}>
      <div
        ref={card}
        tabIndex={-1}
        onKeyDown={onKey}
        className="lnk-panel lnk-quiz-card outline-none"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="lnk-label">{view ? label(view) : ''}</div>
            <h2 className="m-0 text-[17px] font-semibold truncate">{name}</h2>
            {from && <div className="text-[11px] lnk-dim">{from}</div>}
          </div>
          <button
            type="button"
            className="lnk-btn !h-8 !px-2"
            onClick={close}
            aria-label={t('laniakea.quiz.leave')}
          >
            <X size={16} />
          </button>
        </div>

        {phase === 'loading' && (
          <p className="mt-6 text-[13px] lnk-dim">{t('laniakea.quiz.loading')}</p>
        )}

        {phase === 'failed' && (
          <div className="mt-6">
            <p className="m-0 text-[14px] font-semibold">{t('laniakea.quiz.failed')}</p>
            <p role="alert" className="mt-1 text-[13px] lnk-dim">
              {error}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                className="lnk-btn"
                onClick={() => {
                  setPhase('loading');
                  open();
                }}
              >
                {t('laniakea.tryAgain')}
              </button>
              <button type="button" className="lnk-btn" onClick={close}>
                {t('laniakea.quiz.close')}
              </button>
            </div>
          </div>
        )}

        {phase === 'asking' && view && question && (
          <>
            {head({ view, answers, shown })}
            <div className="text-[12px] lnk-dim mb-2">
              {t('laniakea.quiz.question', { n: shown + 1, total: view.questions.length })}
              {question.owner && ` · ${titles.get(question.owner) ?? question.owner}`}
            </div>
            <p className="lnk-question">
              {question.form === 'order'
                ? t('laniakea.quiz.orderPrompt')
                : question.form === 'true-false'
                  ? t('laniakea.quiz.trueFalsePrompt')
                  : withCode(question.text)}
            </p>
            {question.form === 'click-line' && question.code ? (
              <LineAnswer
                key={shown}
                code={question.code}
                answer={answered}
                pending={pending}
                onReply={reply}
              />
            ) : (
              question.code && <pre className="lnk-code">{question.code}</pre>
            )}
            {question.output && (
              <>
                {question.form !== 'true-false' && (
                  <div className="lnk-label mb-1">{t('laniakea.quiz.output')}</div>
                )}
                <pre className="lnk-code">{question.output}</pre>
              </>
            )}
            {question.form === 'order' && (
              <OrderAnswer
                key={shown}
                lines={question.lines}
                answer={answered}
                pending={pending}
                onReply={reply}
              />
            )}
            {question.form === 'true-false' && (
              <TrueFalseAnswer answer={answered} pending={pending} onReply={reply} />
            )}
            {question.form === 'choose' && (
              <ul className="lnk-options">
                {question.options.map((option, i) => {
                  const state = !answered
                    ? ''
                    : i === answered.right
                      ? 'lnk-right'
                      : i === answered.reply
                        ? 'lnk-wrong'
                        : '';
                  return (
                    <li key={i}>
                      <button
                        type="button"
                        className={`lnk-option ${state} ${codeOptions ? 'lnk-is-code' : ''}`}
                        disabled={!!answered || pending}
                        aria-pressed={answered ? answered.reply === i : undefined}
                        onClick={() => reply(i)}
                      >
                        <span className="lnk-letter">{LETTERS[i]}</span>
                        <span className="lnk-text">{withCode(option)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {question.form === 'type' && (
              <TypedAnswer
                key={shown}
                typed={question.typed}
                answer={answered}
                pending={pending}
                onReply={reply}
              />
            )}
            {error && (
              <p role="alert" className="m-0 mb-3 text-[13px]" style={{ color: '#ff6b8a' }}>
                {error}
              </p>
            )}
            {answered && (
              <div className="flex items-center justify-between gap-3">
                <div role="status">
                  <span
                    className={`lnk-verdict ${answered.correct ? 'lnk-teal' : ''}`}
                    style={answered.correct ? undefined : { color: '#ff6b8a' }}
                  >
                    {answered.correct ? <Check size={16} /> : <X size={16} />}
                    {t(answered.correct ? 'laniakea.quiz.right' : 'laniakea.quiz.wrong')}
                  </span>
                  {result && note?.(view, result)}
                </div>
                <button type="button" className="lnk-btn lnk-btn-primary shrink-0" onClick={next}>
                  {t(over ? 'laniakea.quiz.result' : 'laniakea.quiz.next')}
                </button>
              </div>
            )}
            {answered && (
              <div className="mt-4">
                <SendFeedback
                  key={shown}
                  look="laniakea"
                  prompt={t('feedback.question')}
                  subject={t('feedback.questionSubject', about(view, shown))}
                  context={asShown(question, answered)}
                />
              </div>
            )}
            {!answered && <p className="m-0 text-[11px] lnk-dim">{t('laniakea.quiz.leaveNote')}</p>}
          </>
        )}

        {phase === 'done' && progress && result && outcome(progress, result)}
        {phase === 'done' && (
          <div className="mt-5 flex flex-wrap gap-2">
            {more && (
              <button
                type="button"
                className="lnk-btn lnk-btn-primary"
                onClick={() => {
                  setPhase('loading');
                  open(true);
                }}
              >
                {more}
              </button>
            )}
            <button
              type="button"
              className={`lnk-btn ${more ? '' : 'lnk-btn-primary'}`}
              onClick={close}
            >
              {t('laniakea.quiz.close')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// A test on a planet, told as a fight: a right answer breaks one of the
// planet's shields and a wrong one hits the ship; it is over after the last
// question or the last hit the ship can take. How many right answers pass it
// and how many hits end it come from the test's own length, so a test drawn
// when tests were longer goes on by the rule it began under.
export function QuizDialog({
  slug,
  title,
  titles,
  lang,
  now,
  onClose,
}: {
  slug: string;
  title: string;
  titles: Map<string, string>;
  lang: 'en' | 'ro';
  now: number;
  onClose: (result: QuizAnswerResult | null) => void;
}) {
  const { t } = useTranslation();
  const start = useCallback(() => laniakeaService.startQuiz(slug, lang), [slug, lang]);
  return (
    <TestDialog<QuizView, QuizAnswerResult>
      title={() => title}
      label={(view) => t(`laniakea.quiz.${view.mode}`)}
      source={(view) => (view.from ? t(`laniakea.quiz.from.${view.from}`) : null)}
      titles={titles}
      start={start}
      answer={(_, index, reply) => laniakeaService.answerQuiz(slug, index, reply)}
      head={(progress) => <Battle {...progress} />}
      about={(view, index) => ({ planet: title, path: view.questions[index].owner ?? slug })}
      outcome={({ answers }, result) => <Outcome result={result} now={now} answers={answers} />}
      onClose={onClose}
    />
  );
}

function Battle({ view, answers, shown }: TestProgress<QuizView>) {
  const { t } = useTranslation();
  const answered = answers[shown];
  const wrong = answers.filter((a) => !a.correct).length;
  const right = answers.length - wrong;
  const pass = quizPass(view.questions.length);
  const out = quizOut(view.questions.length);
  return (
    <div className={`lnk-battle ${answered && !answered.correct ? 'lnk-hit' : ''}`}>
      <div>
        <div className="lnk-side">
          <span className="lnk-label inline-flex items-center gap-1">
            <Shield size={12} /> {t('laniakea.quiz.shields')}
          </span>
          <span className="inline-flex items-center gap-1 lnk-teal">
            <Check size={13} /> {right}/{pass}
          </span>
        </div>
        <div className="lnk-progress" aria-hidden="true">
          {view.questions.map((_, i) => (
            <span
              key={i}
              className={
                answers[i]
                  ? answers[i].correct
                    ? 'lnk-right'
                    : 'lnk-wrong'
                  : i === shown
                    ? 'lnk-now'
                    : undefined
              }
            />
          ))}
        </div>
      </div>
      <div>
        <div className="lnk-side">
          <span className="lnk-label inline-flex items-center gap-1">
            <Rocket size={12} /> {t('laniakea.quiz.ship')}
          </span>
          <span className="inline-flex items-center gap-1" style={{ color: '#ff6b8a' }}>
            <X size={13} /> {wrong}/{out}
          </span>
        </div>
        <div className="lnk-progress lnk-hull" aria-hidden="true">
          {Array.from({ length: out }, (_, i) => (
            <span key={i} className={i < out - wrong ? 'lnk-on' : 'lnk-wrong'} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Outcome({
  result,
  now,
  answers,
}: {
  result: QuizAnswerResult;
  now: number;
  answers: QuizAnswer[];
}) {
  const { t } = useTranslation();
  const wrong = answers.filter((a) => !a.correct).length;
  const right = answers.length - wrong;
  const planet = result.planet!;
  const wait = planet.nextRecapAt ? formatWait(t, Date.parse(planet.nextRecapAt) - now) : '';
  let heading: string;
  let body: string;
  if (result.status === 'failed') {
    heading = t('laniakea.quiz.outTitle');
    // The test ended on the last hit the ship could take
    body = t('laniakea.quiz.outBody', { count: wrong });
  } else if (result.leveledUp) {
    heading = t('laniakea.quiz.conqueredTitle');
    body = t('laniakea.quiz.conqueredBody', { wait });
  } else {
    heading = t('laniakea.quiz.practiceTitle');
    if (planet.level >= FOREVER_LEVEL) body = t('laniakea.quiz.practiceForeverBody');
    else if (statusOf(planet, now) === 'recap') body = t('laniakea.quiz.practiceReadyBody');
    else body = t('laniakea.quiz.practiceBody', { wait });
  }
  return (
    <div className="mt-5" role="status">
      <h3 className="m-0 text-[20px] font-bold">{heading}</h3>
      <p className="mt-2 mb-0 text-[14px] leading-relaxed lnk-dim">{body}</p>
      <p className="mt-3 mb-0 text-[12px] lnk-dim">
        {/* Each count is said on its own, since a language may count them apart */}
        {t('laniakea.quiz.score', {
          right: t('laniakea.quiz.scoreRight', { count: right }),
          wrong: t('laniakea.quiz.scoreWrong', { count: wrong }),
        })}
      </p>
    </div>
  );
}
