import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Megaphone } from 'lucide-react';
import { NEW_TONE } from '../../constants/newMarks';
import type { UpdateDTO } from '@cyberstars/shared/updates';
import { UpdateMark } from './UpdateMark';
import { updateDay } from './updateDay';

// How far a swipe has to go to turn to the next update, in px
const SWIPE = 40;

// The updates in a card of fixed height, one at a time, turned by a swipe, the
// arrows or the dots; `empty` is what it says with none. A text shows whole
// when it fits; a click on the card opens it in a window in the middle of the
// screen.
export function UpdatesCarousel({
  updates,
  lang,
  empty = '',
  brief = false,
}: {
  updates: readonly UpdateDTO[];
  lang: 'en' | 'ro';
  empty?: string;
  // Brief, it lies on the page with no panel, each update its title and day
  // only, as tall as that; the whole text still opens on a click
  brief?: boolean;
}) {
  const { t } = useTranslation();
  const [at, setAt] = useState(0);
  const [drag, setDrag] = useState<{ from: number; dx: number } | null>(null);
  const [open, setOpen] = useState<UpdateDTO | null>(null);
  const total = updates.length;
  // A swipe ends in a click too, which mustn't open the update
  const swiped = useRef(false);

  const go = (to: number) => setAt(Math.max(0, Math.min(total - 1, to)));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (total < 2 || (e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ from: e.clientX, dx: 0 });
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag) setDrag({ ...drag, dx: e.clientX - drag.from });
  };
  const onPointerEnd = () => {
    if (!drag) return;
    swiped.current = Math.abs(drag.dx) > 5;
    if (drag.dx <= -SWIPE) go(at + 1);
    else if (drag.dx >= SWIPE) go(at - 1);
    setDrag(null);
  };

  return (
    <>
      {/* The content lies over the card, so beside other cards it takes the row's
        height and never makes it taller; alone it keeps its own. Brief, it
        doesn't clip, so the focus rings of the slide and the arrows show whole */}
      <section
        className={`relative ${brief ? '' : `overflow-hidden h-[240px] @3xl:h-auto @3xl:min-h-[240px] panel rounded-[var(--radius-lg)] ${total > 0 ? 'card-glow' : ''}`}`}
        aria-roledescription="carousel"
        aria-label={t('home.updates.title')}
        onClick={(e) => {
          if (swiped.current) {
            swiped.current = false;
            return;
          }
          if (total > 0 && !(e.target as HTMLElement).closest('button')) setOpen(updates[at]);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(at - 1);
          if (e.key === 'ArrowRight') go(at + 1);
        }}
      >
        <div className={`${brief ? '' : 'absolute inset-0 p-5'} flex flex-col gap-3`}>
          <div className="flex items-center gap-2">
            <h3 className="m-0 flex-1 min-w-0 text-[14px] font-semibold flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <Megaphone size={14} strokeWidth={1.75} />
              </span>
              {t('home.updates.title')}
              {total > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-px rounded ${NEW_TONE}`}>
                  {t('common.new')}
                </span>
              )}
            </h3>
            {total > 1 && (
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-[11px] text-[var(--text3)] tabular-nums mr-1">
                  {at + 1} / {total}
                </span>
                <ArrowButton
                  label={t('common.previous')}
                  disabled={at === 0}
                  onClick={() => go(at - 1)}
                >
                  <ChevronLeft size={14} />
                </ArrowButton>
                <ArrowButton
                  label={t('common.next')}
                  disabled={at === total - 1}
                  onClick={() => go(at + 1)}
                >
                  <ChevronRight size={14} />
                </ArrowButton>
              </div>
            )}
          </div>

          {total === 0 ? (
            <p className="m-0 text-[13px] text-[var(--text2)]">{empty}</p>
          ) : (
            <div
              role="button"
              tabIndex={0}
              aria-label={updates[at].title[lang]}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpen(updates[at]);
                }
              }}
              className="flex-1 min-h-0 overflow-hidden touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
            >
              <div
                className={`h-full flex ${drag ? '' : 'transition-transform duration-300 ease-out'}`}
                style={{ transform: `translateX(calc(${-at * 100}% + ${drag?.dx ?? 0}px))` }}
              >
                {updates.map((u, i) => (
                  <Slide key={u.id} update={u} lang={lang} shown={i === at} brief={brief} />
                ))}
              </div>
            </div>
          )}

          {total > 1 && (
            <div className="flex justify-center gap-1.5">
              {updates.map((u, i) => (
                <button
                  key={u.id}
                  onClick={() => go(i)}
                  aria-label={u.title[lang]}
                  aria-current={i === at}
                  className={`h-1.5 rounded-full border-none p-0 cursor-pointer transition-all ${
                    i === at ? 'w-4 bg-[var(--accent)]' : 'w-1.5 bg-[var(--text3)]/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
      {/* Outside the card, so its clicks don't reach the card's and open it again */}
      {open && <UpdateModal update={open} lang={lang} onClose={() => setOpen(null)} />}
    </>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="w-6 h-6 rounded-full border border-[var(--border)] bg-transparent text-[var(--text2)] flex items-center justify-center cursor-pointer hover:text-[var(--text)] hover:border-[var(--text3)] transition disabled:opacity-30 disabled:cursor-default"
    >
      {children}
    </button>
  );
}

// One update: its mark, title and day, then its text, whole when it fits and
// fading out when it doesn't
function Slide({
  update,
  lang,
  shown,
  brief,
}: {
  update: UpdateDTO;
  lang: 'en' | 'ro';
  shown: boolean;
  brief: boolean;
}) {
  const textRef = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState(false);
  const text = update.text[lang];

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const check = () => setCut(el.scrollHeight > el.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  return (
    <article
      className="w-full h-full flex-shrink-0 flex flex-col gap-2 min-w-0"
      aria-hidden={!shown}
      inert={!shown}
    >
      <div className="flex items-center gap-2.5">
        <UpdateMark update={update} />
        <div className="min-w-0">
          <div className="text-[13px] font-semibold truncate">{update.title[lang]}</div>
          <div className="text-[11px] text-[var(--text3)]">{updateDay(update.day, lang)}</div>
        </div>
      </div>
      {!brief && (
        <div
          ref={textRef}
          className={`relative flex-1 min-h-0 overflow-hidden flex flex-col gap-2 ${cut ? '[mask-image:linear-gradient(to_bottom,black_55%,transparent)]' : ''}`}
        >
          {text.split('\n\n').map((para, i) => (
            <p key={i} className="m-0 text-[13px] leading-relaxed text-[var(--text2)]">
              {para}
            </p>
          ))}
        </div>
      )}
    </article>
  );
}

function UpdateModal({
  update,
  lang,
  onClose,
}: {
  update: UpdateDTO;
  lang: 'en' | 'ro';
  onClose: () => void;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // A portal, so the sticky topbar's stacking can't keep it under the page
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overlay"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-title"
        className="w-full max-w-[520px] max-h-[85vh] flex flex-col bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius-lg)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[var(--border)]">
          <UpdateMark update={update} big />
          <div className="min-w-0 flex-1">
            <div id="update-title" className="text-base font-bold">
              {update.title[lang]}
            </div>
            <div className="text-[12px] text-[var(--text3)]">{updateDay(update.day, lang)}</div>
          </div>
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            className="w-8 h-8 flex-shrink-0 rounded-full border border-[var(--border)] bg-transparent text-[var(--text3)] text-base flex items-center justify-center cursor-pointer hover:text-[var(--text)] hover:border-[var(--text3)] transition"
          >
            ×
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto px-6 py-5 flex flex-col gap-3">
          {update.text[lang].split('\n\n').map((para, i) => (
            <p key={i} className="m-0 text-[14px] leading-relaxed text-[var(--text)]">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
