import {
  Children,
  Fragment,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { ChevronLeft, ChevronRight, GalleryHorizontal, LayoutGrid } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SetSlotContext } from './setSlot';

// One slow, soft move for every set on a turn
const GLIDE =
  'transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,.8,.2,1)] motion-reduce:transition-none';

// Courses, Algorithms and Projects as three zones: the set in front fills the
// middle 40%, the one before it and the one after it lie as faded half circles
// over the outer 30% on either side, each over a wallpaper of its own code.
// A page narrower than 48rem (a phone, a tablet beside the sidebar) has no
// room for three: the set in front takes the whole width, alone.
// The row is a loop: past the last set comes the first. With `remember` the
// set in front is kept in this browser, so the student comes back to the
// course they left, not to the first one. The left and right arrow keys turn
// the row too. A button over the row shows the sets instead as the cards they
// were before, all at once; a `notice` (a load error) stands in the same row,
// left of it, so neither covers the other
export function SetGrid({
  children,
  remember,
  notice,
}: {
  children: ReactNode;
  remember?: string;
  notice?: ReactNode;
}) {
  const { t } = useTranslation();
  const cards = Children.toArray(children);
  const keys = cards.map((card) => (isValidElement(card) ? String(card.key) : ''));
  const storageKey = remember ? `cyberstars.frontCard.${remember}` : null;
  // A set that is gone since leaves the first one in front
  const [front, setFront] = useState(() => Math.max(0, keys.indexOf(readFront(storageKey) ?? '')));
  // Which way the row last turned: what leaves goes out that way, what comes
  // in comes from the other side
  const [dir, setDir] = useState<1 | -1>(1);
  // The set that was in front before the last turn: its sets are the ones
  // still gliding out
  const [from, setFrom] = useState(front);
  // A turn under way: first the sets about to show are put, unseen, on the
  // side they come from, then the row turns
  const [move, setMove] = useState<{ to: number; dir: 1 | -1 } | null>(null);
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);
  // Cards or the three zones, one choice for every page, kept in this browser
  const [view, setView] = useState<SetView>(readView);
  // The same elements in both views, so a switch keeps the focus on the button
  const bar = (className: string) => (
    <div className={`flex items-start justify-end gap-2 ${className}`}>
      {notice ? <div className="flex-1 min-w-0 pointer-events-auto">{notice}</div> : null}
      <div className="shrink-0 pointer-events-auto">
        <ViewToggle
          view={view}
          onChange={(next) => {
            setView(next);
            saveView(next);
          }}
        />
      </div>
    </div>
  );
  const total = cards.length;
  const wrap = (i: number) => ((i % total) + total) % total;
  const go = (i: number) => {
    const next = wrap(i);
    if (next === front) return;
    // The short way round the loop says which way it turns
    let delta = wrap(next - front);
    if (delta > total / 2) delta -= total;
    const turn = delta > 0 ? 1 : -1;
    // First the sets about to show go, unseen, to the side they come from;
    // reading the layout makes the browser take those places, so the turn
    // glides from there instead of jumping
    flushSync(() => setMove({ to: next, dir: turn }));
    void document.body.offsetWidth;
    setMove(null);
    setFront(next);
    setFrom(front);
    setDir(turn);
    saveFront(storageKey, keys[next]);
  };

  // The left and right arrow keys turn the row from anywhere on the page.
  // The latest turn is kept aside, so the listener is set once per view
  const turnRef = useRef((_by: 1 | -1) => {});
  useLayoutEffect(() => {
    turnRef.current = (by) => go(front + by);
  });
  const turns = view === 'zones' && total > 1;
  useEffect(() => {
    if (!turns) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      // Alt + an arrow is the browser's Back and Forward
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      // In a field the arrows move the caret; under a drawer or a dialog the
      // row is not what the student is looking at
      const at = e.target instanceof Element ? e.target : null;
      if (at?.closest('input, textarea, select, [contenteditable]')) return;
      if (document.querySelector('[role="dialog"]')) return;
      turnRef.current(e.key === 'ArrowLeft' ? -1 : 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turns]);

  // The cards as they were before the three zones: one column, two once the
  // page has the room, each card drawn as a card outside the zones
  if (view === 'grid')
    return (
      <div className="max-w-[1040px] mx-auto px-4 sm:px-7 pt-8 pb-16">
        {bar('mb-4')}
        <div data-testid="set-cards" className="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          {cards}
        </div>
      </div>
    );

  return (
    // The whole window under the topbar (3rem), from top to bottom
    <div className="relative h-[calc(100dvh-3rem)] min-h-[520px]">
      {/* Over the top of the row, so the row still fits the window; only the
          notice and the button take clicks, not the room between them */}
      {bar('absolute top-4 inset-x-4 sm:inset-x-7 z-30 pointer-events-none')}
      <div
        className="absolute inset-0 overflow-hidden touch-pan-y"
        onPointerDown={(e) => (swipe.current = { x: e.clientX, moved: false })}
        onPointerUp={(e) => {
          const dx = e.clientX - (swipe.current?.x ?? e.clientX);
          if (Math.abs(dx) > 50 && swipe.current) {
            swipe.current.moved = true;
            go(front + (dx < 0 ? 1 : -1));
          }
        }}
        // A swipe that ends on a set isn't a click on it
        onClickCapture={(e) => {
          if (swipe.current?.moved) e.stopPropagation();
          swipe.current = null;
        }}
      >
        {cards.map((card, i) => {
          const c = offset(i, front, total);
          const next = move ? offset(i, move.to, total) : c;
          // Only the sets that show, come in or glide out are drawn; the rest
          // (all their code wallpapers) stay out of the page's layers
          const near = (o: number) => Math.abs(o) <= 1;
          const live = near(c) || near(offset(i, from, total)) || (move !== null && near(next));
          // A place the set doesn't show in waits off it, on the side the row
          // turned toward; one about to show is first put on the side it comes
          // from, without a move
          const place = (shownNow: boolean, shownNext: boolean, span: number) => {
            if (shownNow) return { x: 0, glide: true };
            if (move && shownNext) return { x: move.dir * span, glide: false };
            return { x: -dir * span, glide: true };
          };
          const frontPlace = place(c === 0, next === 0, 85);
          const sides = (['prev', 'next'] as const).map((slot) => {
            const at = slot === 'prev' ? -1 : 1;
            // With two sets the other one stands on both sides
            const shownAt = (o: number) => o === at || (total === 2 && o !== 0);
            const shown = shownAt(c);
            return { slot, shown, ...place(shown, shownAt(next), 115) };
          });
          return (
            <Fragment key={keys[i]}>
              <div
                data-testid="set-slot"
                inert={c !== 0}
                aria-hidden={c !== 0 || undefined}
                className={`absolute inset-y-0 left-0 right-0 @3xl:left-[30%] @3xl:right-[30%] ${
                  frontPlace.glide ? GLIDE : ''
                } ${c ? 'pointer-events-none' : ''}`}
                style={{
                  transform: `translateX(${frontPlace.x}%) scale(${c ? 0.94 : 1})`,
                  opacity: c ? 0 : 1,
                  display: live ? undefined : 'none',
                }}
              >
                <SetSlotContext value="front">{card}</SetSlotContext>
              </div>
              {total > 1 &&
                sides.map(({ slot, shown, x, glide }) => (
                  <button
                    key={slot}
                    type="button"
                    data-testid={`set-${slot}`}
                    inert={!shown}
                    // A shortcut for the pointer; the keyboard and screen
                    // readers turn the row with the controls under it
                    tabIndex={-1}
                    aria-hidden="true"
                    // Never takes focus on a click: the turn makes it inert,
                    // which would drop focus to the page
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(i)}
                    className={`group absolute inset-y-0 z-10 hidden @3xl:block w-[30%] p-0 border-0 bg-transparent cursor-pointer text-left ${glide ? GLIDE : ''} ${
                      slot === 'prev' ? 'left-0' : 'right-0'
                    } ${shown ? '' : 'pointer-events-none'}`}
                    style={{
                      transform: `translateX(${x}%)`,
                      opacity: shown ? 1 : 0,
                      display: live ? undefined : 'none',
                    }}
                  >
                    <div inert className="h-full">
                      <SetSlotContext value={slot}>{card}</SetSlotContext>
                    </div>
                  </button>
                ))}
            </Fragment>
          );
        })}
      </div>

      {total > 1 && (
        <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(front - 1)}
            aria-label={t('common.previous')}
            className="p-1 bg-transparent border-0 cursor-pointer text-[var(--text3)] hover:text-[var(--text)] transition-colors"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            {cards.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={t('common.position', { n: i + 1, total })}
                aria-current={i === front ? 'true' : undefined}
                className={`h-1.5 rounded-full border-0 p-0 cursor-pointer transition-all ${
                  i === front ? 'w-6 bg-[var(--accent)]' : 'w-3 bg-[var(--border)]'
                }`}
              />
            ))}
          </div>
          <span className="text-[12px] text-[var(--text3)] tabular-nums min-w-[3ch]">
            {front + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => go(front + 1)}
            aria-label={t('common.next')}
            className="p-1 bg-transparent border-0 cursor-pointer text-[var(--text3)] hover:text-[var(--text)] transition-colors"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

type SetView = 'zones' | 'grid';
const VIEW_KEY = 'cyberstars.setView';

// The icon shows the view a click goes to; its name says it in words
function ViewToggle({ view, onChange }: { view: SetView; onChange: (view: SetView) => void }) {
  const { t } = useTranslation();
  const toGrid = view === 'zones';
  const label = t(toGrid ? 'common.setViewGrid' : 'common.setViewZones');
  const Icon = toGrid ? LayoutGrid : GalleryHorizontal;
  return (
    <button
      type="button"
      onClick={() => onChange(toGrid ? 'grid' : 'zones')}
      aria-label={label}
      title={label}
      className="flex items-center justify-center p-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg2)] text-[var(--text2)] hover:text-[var(--text)] hover:border-[var(--text3)] cursor-pointer transition-colors"
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}

function readView(): SetView {
  try {
    return localStorage.getItem(VIEW_KEY) === 'grid' ? 'grid' : 'zones';
  } catch {
    return 'zones';
  }
}

function saveView(view: SetView) {
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch {
    // Not kept, this visit still shows it
  }
}

// How far set i is from the front, the short way round the loop
function offset(i: number, front: number, total: number) {
  let d = (((i - front) % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

// Storage can be off (private windows, blocked site data): then every visit
// starts on the first card, as before
function readFront(storageKey: string | null) {
  if (!storageKey) return null;
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function saveFront(storageKey: string | null, key: string | undefined) {
  if (!storageKey || !key) return;
  try {
    localStorage.setItem(storageKey, key);
  } catch {
    // Not kept, nothing else lost
  }
}
