import { useContext, type CSSProperties } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { courseMeta, courseWash } from '../../constants/courses';
import { BetaBadge } from '../ui/BetaBadge';
import { NEW_TONE } from '../../constants/newMarks';
import { CourseMark } from '../ui/CourseMark';
import { ProgressBar } from './ProgressBar';
import { SetSlotContext } from './setSlot';
import { setWallpaper, shiftLines } from './setWallpapers';

export interface SetCardProps {
  // The course or language the card stands for: its colour, mark and wash
  setKey: string;
  title: string;
  // A line under the title, such as the languages a course is taught in
  subtitle?: string | null;
  beta?: boolean;
  betaHint?: string;
  // The pill on the right: the XP the set gives (accent), Coming soon (muted)
  // or New
  badge?: string;
  badgeTone?: 'accent' | 'muted' | 'new';
  description: string;
  // How much the set holds, the number in bold: 12 lessons, 40 challenges (or
  // a whole line, for a set whose words aren't counted in every language yet)
  count?: { n: number; noun: string } | string;
  // Given once the student has started the set: the bar and Continue
  progress?: { pct: number; label: string };
  onContinue?: () => void;
  // Opens the set's drawer; without it the card is only shown, not opened
  onOpen?: () => void;
  openLabel: string;
  dimmed?: boolean;
}

const BADGE_TONE = {
  accent: 'border-[var(--border)] bg-[var(--accent)]/10 text-[var(--accent)]',
  muted: 'border-[var(--border)] text-[var(--text2)]',
  new: `border-transparent ${NEW_TONE}`,
};

// One card for every set a student picks from: a course, a challenge set, a
// language's projects. A started set offers Continue, any other one opens
export function SetCard({
  setKey,
  title,
  subtitle,
  beta,
  betaHint,
  badge,
  badgeTone = 'accent',
  description,
  count,
  progress,
  onContinue,
  onOpen,
  openLabel,
  dimmed,
}: SetCardProps) {
  const { t } = useTranslation();
  const slot = useContext(SetSlotContext);
  const { color } = courseMeta(setKey);
  if (slot === 'prev' || slot === 'next')
    return <SideSet setKey={setKey} side={slot} title={title} />;
  if (slot === 'front')
    return (
      <div className="@container relative h-full flex items-center justify-center">
        <CodeWall setKey={setKey} />
        {/* The title sits in the middle row, level with the side sets'
        titles on every turn: what is over it or under it (a progress bar,
        Continue) grows away from it, and only lifts it when the rest would
        not fit over the dots (the same room on top keeps the middle). The
        grid starts 20dvh over the window, so its middle sits 10dvh over the
        window's middle, as the side names do; the part over the window only
        holds the room on top */}
        <div
          className={`relative grid grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto_1fr] justify-items-center self-start -mt-[20dvh] h-[calc(100%+20dvh)] py-14 text-center w-full max-w-[520px] px-6 ${
            dimmed ? 'opacity-70' : ''
          }`}
          style={{ '--course': color } as CSSProperties}
        >
          {/* Only Beta or Coming soon over the title (New sits beside it):
          the XP and the count wait in the drawer */}
          <div className="self-end pb-4 flex items-center gap-2.5">
            {beta && <BetaBadge hint={betaHint} />}
            {badge && badgeTone === 'muted' && (
              <span
                className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full border ${BADGE_TONE.muted}`}
              >
                {badge}
              </span>
            )}
          </div>
          {/* Every title on one line, at one size: small enough for the
          longest (Embedded Programming) beside its mark, sized from the
          middle zone's width (less the mark and the padding), never from the
          window's. New sits on its right, outside the heading's name. The
          25px over it put its middle where the side names' first line has
          its own (their top sits 10dvh over the window's middle, one 25px
          line) */}
          <div className="max-w-full mt-[25px] flex items-center justify-center gap-3">
            <h2 className="m-0 min-w-0 flex items-center gap-3 whitespace-nowrap text-[clamp(1rem,calc((100cqi-6rem)/12),2.125rem)] leading-[1.2] font-bold tracking-[-0.02em]">
              <CourseMark courseKey={setKey} size={36} />
              {onOpen ? (
                <button
                  type="button"
                  onClick={onOpen}
                  className="min-w-0 truncate p-0 bg-transparent border-0 text-inherit [font:inherit] cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-[var(--course)]"
                >
                  {title}
                </button>
              ) : (
                <span className="min-w-0 truncate">{title}</span>
              )}
            </h2>
            {badge && badgeTone === 'new' && (
              <span
                className={`flex-shrink-0 text-[12px] font-semibold px-2.5 py-0.5 rounded-full border ${BADGE_TONE.new}`}
              >
                {badge}
              </span>
            )}
          </div>
          <div className="self-start pt-4 flex flex-col items-center gap-4">
            <p className="m-0 text-[15px] leading-relaxed text-[var(--text2)] max-w-[440px]">
              {description}
            </p>
            {/* A set that doesn't open yet has no drawer: say why here */}
            {!onOpen && (
              <p className="m-0 text-[13px] text-[var(--text3)] max-w-[440px]">
                {t('common.comingSoonHint')}
              </p>
            )}
            {progress && (
              <ProgressBar
                pct={progress.pct}
                color={color}
                label={progress.label}
                className="w-full max-w-[340px] text-left"
              />
            )}
            {onOpen && (
              <div className="flex flex-wrap justify-center gap-2.5 mt-1">
                {progress && onContinue && (
                  <button onClick={onContinue} className="btn btn-primary">
                    {t('courses.continue')}
                  </button>
                )}
                <button
                  onClick={onOpen}
                  className={`btn ${progress && onContinue ? 'btn-secondary' : 'btn-primary'}`}
                >
                  {openLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  return (
    <div
      onClick={onOpen}
      aria-disabled={onOpen ? undefined : 'true'}
      title={onOpen ? undefined : t('common.comingSoonHint')}
      className={`panel rounded-[var(--radius-lg)] overflow-hidden flex flex-col ${
        onOpen
          ? 'group cursor-pointer transition-all hover:border-[var(--course)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_#0004]'
          : 'cursor-default'
      } ${dimmed ? 'opacity-70' : ''}`}
      style={{ '--course': color, backgroundImage: courseWash(setKey) } as CSSProperties}
    >
      <div className="p-5 flex-1 flex flex-col">
        {/* Every card's title starts on one line, level with the middle of its
        mark: a subtitle, a second line or a pill only push down what is
        under it */}
        <div className="flex items-start gap-3.5 mb-3.5">
          <CourseMark courseKey={setKey} />
          <div className="flex-1 min-w-0">
            {/* A long title (Embedded Programming on a phone) wraps to two lines */}
            <h2 className="m-0 mt-1.5 text-base font-bold mb-0.5 flex items-center gap-2 tracking-[-0.2px]">
              {onOpen ? (
                // The drawer from the keyboard too, where the card's own button is Continue
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen();
                  }}
                  className="min-w-0 leading-6 line-clamp-2 text-balance p-0 bg-transparent border-0 text-inherit [font:inherit] text-left cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-[var(--course)]"
                >
                  {title}
                </button>
              ) : (
                <span className="min-w-0 leading-6 line-clamp-2 text-balance">{title}</span>
              )}
              {beta && <BetaBadge hint={betaHint} />}
            </h2>
            {subtitle && <div className="text-[12px] text-[var(--text3)]">{subtitle}</div>}
          </div>
          {badge && (
            <span
              className={`flex-shrink-0 mt-[7px] text-[12px] font-semibold px-2.5 py-0.5 rounded-full border ${BADGE_TONE[badgeTone]}`}
            >
              {badge}
            </span>
          )}
        </div>
        <p className="m-0 text-[13px] text-[var(--text2)] leading-relaxed">{description}</p>
        {count && (
          <div className="mt-4 text-[11px] text-[var(--text3)]">
            {typeof count === 'string' ? (
              count
            ) : (
              <>
                <strong className="text-[var(--text2)]">{count.n}</strong> {count.noun}
              </>
            )}
          </div>
        )}
        {onOpen && (
          <div className="mt-auto pt-4 flex items-center justify-between">
            {progress && (
              <ProgressBar
                pct={progress.pct}
                color={color}
                label={progress.label}
                className="flex-1 mr-3"
              />
            )}
            {progress && onContinue ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onContinue();
                }}
                className="btn btn-primary btn-sm flex-shrink-0"
              >
                {t('courses.continue')}
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                className="btn btn-secondary btn-sm"
              >
                {openLabel}
                <ArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// The set's own code, faint, behind the middle zone, fading out toward the
// half circles and behind the words
function CodeWall({ setKey }: { setKey: string }) {
  const code = setWallpaper(setKey);
  const { color } = courseMeta(setKey);
  const fade = 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)';
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <div
        className="absolute inset-0 flex justify-center gap-12 overflow-hidden opacity-[0.24]"
        style={{ color, maskImage: fade, WebkitMaskImage: fade }}
      >
        {[0, 9, 17].map((by, k) => (
          <pre key={by} className={`set-wall ${k === 1 ? '-mt-16' : k === 2 ? '-mt-36' : ''}`}>
            {by ? shiftLines(code, by) : code}
          </pre>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_46%_at_50%_50%,var(--bg)_30%,transparent_100%)]" />
    </div>
  );
}

// The set before or after the one in front: a half circle over the outer 30%,
// from top to bottom, drawn by its code alone (no line, no fill) with a soft
// edge, fading out toward the window's edge, its name by the curve
function SideSet({
  setKey,
  side,
  title,
}: {
  setKey: string;
  side: 'prev' | 'next';
  title: string;
}) {
  const { color } = courseMeta(setKey);
  const prev = side === 'prev';
  // Two fades over the code: the half circle's soft edge, its middle on the
  // window's edge and its height the whole zone, then toward the window's edge
  const curve = `radial-gradient(ellipse 100% 50% at ${prev ? '0%' : '100%'} 50%, #000 55%, transparent 100%)`;
  const edge = `linear-gradient(to ${prev ? 'right' : 'left'}, transparent, #000 45%)`;
  const code = setWallpaper(setKey);
  const Chevron = prev ? ChevronLeft : ChevronRight;
  return (
    <div className="relative h-full">
      <div className="absolute inset-0" style={{ maskImage: edge, WebkitMaskImage: edge }}>
        <div
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden flex gap-8 opacity-[0.45] transition-opacity duration-300 group-hover:opacity-70 ${
            prev ? '' : 'justify-end'
          }`}
          style={{ color, maskImage: curve, WebkitMaskImage: curve }}
        >
          {[0, 7, 13].map((by, k) => (
            <pre
              key={by}
              className={`set-wall shrink-0 ${k === 1 ? '-mt-10' : k === 2 ? '-mt-24' : ''}`}
            >
              {by ? shiftLines(code, by) : code}
            </pre>
          ))}
        </div>
      </div>
      {/* The arrow keeps one place whatever the name's length: the name hangs
      from 10dvh over the window's middle (the front title is level with it),
      the arrow just above it */}
      <div
        className={`absolute top-[calc(50%-10dvh)] max-w-[80%] [text-shadow:0_1px_10px_rgb(0_0_0/0.85)] ${
          prev ? 'right-[10%] text-right' : 'left-[10%]'
        }`}
      >
        <Chevron
          size={20}
          aria-hidden="true"
          className={`absolute -top-7 text-[var(--text2)] ${prev ? 'right-0' : 'left-0'}`}
        />
        <div className="text-[20px] font-semibold leading-tight line-clamp-2 text-balance text-[var(--text)]">
          {title}
        </div>
      </div>
    </div>
  );
}
