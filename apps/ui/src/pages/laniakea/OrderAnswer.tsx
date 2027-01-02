import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { QuizAnswer } from '@cyberstars/shared/laniakea';

// A question answered by putting a program's lines in order: the lines come
// shuffled, each with its indent. A line moves by picking it and then the line
// whose place it takes, by the arrows beside it, or with the arrow keys while
// it has the focus, so a tap and a keyboard both do. Once answered, a line in
// its right place shows green and any other red, with the right order under a
// wrong one.
export function OrderAnswer({
  lines,
  answer,
  pending,
  onReply,
}: {
  lines: string[];
  answer: QuizAnswer | undefined;
  pending: boolean;
  onReply: (order: number[]) => void;
}) {
  const { t } = useTranslation();
  // The lines' places as shown, in the order the student has put them
  const [order, setOrder] = useState(() => lines.map((_, i) => i));
  const [picked, setPicked] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  // What moved the line keeps the focus, which a row moved in the page loses:
  // the arrow pressed while the line can go on that way, else the line itself
  const moved = useRef<{ line: number; by: 'up' | 'down' | 'line' } | null>(null);
  useEffect(() => {
    if (!moved.current) return;
    const row = list.current?.children[order.indexOf(moved.current.line)];
    const by = row?.querySelector<HTMLElement>(`[data-by="${moved.current.by}"]:not(:disabled)`);
    (by ?? row?.querySelector<HTMLElement>('[data-by="line"]'))?.focus();
    moved.current = null;
  }, [order]);

  const placed = answer && Array.isArray(answer.reply) ? answer.reply : order;
  const right = answer && Array.isArray(answer.right) ? answer.right : null;
  const locked = !!answer || pending;

  const move = (from: number, to: number, by: 'up' | 'down' | 'line' = 'line') => {
    if (locked || to < 0 || to >= order.length || to === from) return;
    const next = [...order];
    const [line] = next.splice(from, 1);
    next.splice(to, 0, line);
    moved.current = { line, by };
    setPicked(null);
    setOrder(next);
  };
  const tap = (at: number) => {
    if (picked === null) setPicked(order[at]);
    else if (picked === order[at]) setPicked(null);
    else move(order.indexOf(picked), at);
  };

  return (
    <div className="mb-[14px]">
      <div className="lnk-label mb-1">{t('laniakea.quiz.orderHint')}</div>
      <ol ref={list} className="lnk-lines">
        {placed.map((line, at) => {
          const state = !right ? '' : lines[right[at]] === lines[line] ? 'lnk-right' : 'lnk-wrong';
          return (
            <li key={line} className="lnk-order-row">
              <button
                type="button"
                data-by="line"
                className={`lnk-line ${state} ${picked === line ? 'lnk-picked' : ''}`}
                disabled={locked}
                aria-label={t('laniakea.quiz.lineLabel', { n: at + 1, line: lines[line].trim() })}
                aria-pressed={answer ? undefined : picked === line}
                onClick={() => tap(at)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
                  e.preventDefault();
                  move(at, e.key === 'ArrowUp' ? at - 1 : at + 1);
                }}
              >
                <span className="lnk-line-no" aria-hidden="true">
                  {at + 1}
                </span>
                <span className="lnk-line-text">{lines[line]}</span>
              </button>
              {!answer && (
                <>
                  <button
                    type="button"
                    data-by="up"
                    className="lnk-move"
                    disabled={pending || at === 0}
                    aria-label={t('laniakea.quiz.moveUp', { n: at + 1 })}
                    onClick={() => move(at, at - 1, 'up')}
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    data-by="down"
                    className="lnk-move"
                    disabled={pending || at === placed.length - 1}
                    aria-label={t('laniakea.quiz.moveDown', { n: at + 1 })}
                    onClick={() => move(at, at + 1, 'down')}
                  >
                    <ChevronDown size={16} />
                  </button>
                </>
              )}
            </li>
          );
        })}
      </ol>
      {!answer && (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            className="lnk-btn lnk-btn-primary"
            disabled={pending}
            onClick={() => onReply(order)}
          >
            {t('laniakea.quiz.check')}
          </button>
        </div>
      )}
      {right && !answer?.correct && (
        <div className="mt-3">
          <div className="lnk-label mb-1">{t('laniakea.quiz.rightOrder')}</div>
          <pre className="lnk-code">{right.map((line) => lines[line]).join('\n')}</pre>
        </div>
      )}
    </div>
  );
}
