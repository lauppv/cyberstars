import { Flame } from 'lucide-react';
import { useMemo, useEffect, useRef } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import type { TFunction } from 'i18next';
import type { ActivityKind } from '@cyberstars/shared/profile';
import { localDateStr, type DayCounts } from './heatmap-utils';

// Six blue steps, from an empty day to the brightest. Index 0 is a day
// without activity, 1–5 are increasing activity.
const HEATMAP_COLORS = [
  'rgba(120,128,136,0.25)',
  '#293f54',
  '#41617e',
  '#5e84a8',
  '#7eadd8',
  '#b2d5f7',
];

// The order a day's tooltip names them in
const KINDS: ActivityKind[] = ['lesson', 'algo', 'recap'];

interface HeatmapDay {
  date: string;
  level: number;
  count: number;
  counts: DayCounts;
  // Before the period or after today: drawn as an empty slot, not a day
  outside: boolean;
  isFuture: boolean;
}

// Like GitHub, the steps follow the student's own busiest day in the period
// rather than fixed counts: the brightest blue is that day, whether it had
// 6 lessons or 100, and every other day gets its share of it
function countToLevel(count: number, max: number): number {
  if (count === 0) return 0;
  return Math.ceil((count / max) * (HEATMAP_COLORS.length - 1));
}

// Like "2 lessons · 1 recap", each kind done that day
function dayLabel(t: TFunction, counts: DayCounts): string {
  const parts = KINDS.filter((k) => counts[k]).map((k) =>
    t(`home.activityKinds.${k}`, { count: counts[k] }),
  );
  return parts.length ? parts.join(' · ') : t('home.noActivity');
}

// The weeks from the one holding the day `months` ago to the current one,
// Monday to Sunday
function buildHeatmapData(
  activityCounts: Record<string, DayCounts>,
  months: number,
): HeatmapDay[][] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = localDateStr(today);

  const first = new Date(today);
  first.setMonth(first.getMonth() - months);
  first.setDate(first.getDate() + 1);
  const firstStr = localDateStr(first);

  const start = new Date(first);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));

  const todayDow = today.getDay();
  const endSunday = new Date(today);
  endSunday.setDate(endSunday.getDate() + (todayDow === 0 ? 0 : 7 - todayDow));
  const endStr = localDateStr(endSunday);

  const days: Omit<HeatmapDay, 'level'>[] = [];
  for (const current = new Date(start); localDateStr(current) <= endStr; ) {
    const dateStr = localDateStr(current);
    const isFuture = dateStr > todayStr;
    const outside = isFuture || dateStr < firstStr;
    const counts = outside ? {} : (activityCounts[dateStr] ?? {});
    const count = KINDS.reduce((sum, k) => sum + (counts[k] ?? 0), 0);
    days.push({ date: dateStr, count, counts, outside, isFuture });
    current.setDate(current.getDate() + 1);
  }

  const max = Math.max(0, ...days.map((d) => d.count));
  const data: HeatmapDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    data.push(days.slice(i, i + 7).map((d) => ({ ...d, level: countToLevel(d.count, max) })));
  }
  return data;
}

function getMonthLabels(data: HeatmapDay[][], locale: string): { month: string; col: number }[] {
  const labels: { month: string; col: number }[] = [];
  let lastMonth = -1;
  data.forEach((week, i) => {
    const d = new Date(week[0].date);
    const m = d.getMonth();
    if (m !== lastMonth) {
      labels.push({ month: d.toLocaleString(locale, { month: 'short' }), col: i });
      lastMonth = m;
    }
  });
  return labels;
}

// The day labels' column, the smallest and largest a cell gets, and the gap
// between cells. Where even the smallest don't fit (a year on a phone) the
// heatmap scrolls sideways, starting at the latest weeks
const LABEL_COL = 24;
const MIN_CELL = 10;
const MAX_CELL = 16;
const GAP = 3;

// `framed` sets it in a panel of its own; without, it lies on the page as is.
// `streak`, the days in a row, shows beside its heading when given
export function ActivityHeatmap({
  activityCounts,
  months = 3,
  framed = true,
  streak = null,
}: {
  activityCounts: Record<string, DayCounts>;
  months?: number;
  framed?: boolean;
  streak?: number | null;
}) {
  const { t, i18n } = useTranslation();
  const data = useMemo(() => buildHeatmapData(activityCounts, months), [activityCounts, months]);
  const weeks = data.length;
  const monthLabels = useMemo(() => getMonthLabels(data, i18n.language), [data, i18n.language]);
  const totalActive = data.flat().filter((d) => d.level > 0).length;
  const scrollRef = useRef<HTMLDivElement>(null);

  // A heatmap wider than its card opens on its latest weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [weeks]);

  return (
    <div className={framed ? 'p-5 panel rounded-[var(--radius)]' : ''}>
      <div className="flex items-center justify-between mb-3.5">
        <span className="flex items-center gap-4">
          <h3 className="section-label">{t('home.activity')}</h3>
          {streak !== null && (
            <span className="flex items-center gap-1.5 text-xs text-[var(--text2)]">
              <Flame size={13} className="text-[var(--accent)]" aria-hidden="true" />
              {t('home.split.streak', { count: streak })}
            </span>
          )}
        </span>
        <span className="text-xs text-[var(--text2)]">
          <Trans
            i18nKey="home.activeDays"
            values={{ count: totalActive, period: t('home.lastMonths', { count: months }) }}
            components={[<strong className="text-[var(--text)] font-semibold" />]}
          />
        </span>
      </div>

      {/* The weeks share the card's width, each cell a square no wider than
          MAX_CELL, so three months stay compact and a year fills the card */}
      <div ref={scrollRef} className="overflow-x-auto">
        <div
          style={{
            maxWidth: LABEL_COL + weeks * (MAX_CELL + GAP),
            minWidth: LABEL_COL + weeks * (MIN_CELL + GAP),
          }}
        >
          {/* Month labels */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: `${LABEL_COL}px repeat(${weeks}, minmax(0, 1fr))`,
              columnGap: GAP,
            }}
          >
            {monthLabels.map((m, i) => {
              const nextCol = monthLabels[i + 1]?.col ?? weeks;
              return (
                <div
                  key={i}
                  className="text-[9px] text-[var(--text3)] font-medium truncate"
                  style={{ gridColumn: `${m.col + 2} / ${nextCol + 2}` }}
                >
                  {m.month}
                </div>
              );
            })}
          </div>

          <div
            className="grid grid-flow-col pb-1"
            style={{
              gridTemplateColumns: `${LABEL_COL}px repeat(${weeks}, minmax(0, 1fr))`,
              gridTemplateRows: 'repeat(7, auto)',
              gap: GAP,
            }}
          >
            {/* Day labels, set solid so a row with one is no taller than a cell */}
            {['', t('home.dayTue'), '', t('home.dayThu'), '', t('home.daySat'), ''].map(
              (label, i) => (
                <div
                  key={`d${i}`}
                  className="flex items-center text-[9px] leading-none text-[var(--text3)] font-medium"
                >
                  {label}
                </div>
              ),
            )}

            {data.flatMap((week, wi) =>
              week.map((day, di) => (
                <div
                  key={`${wi}-${di}`}
                  className="aspect-square rounded-[3px] transition-all hover:outline hover:outline-2 hover:outline-[var(--accent)] hover:outline-offset-1"
                  style={{
                    background: day.outside ? 'transparent' : HEATMAP_COLORS[day.level],
                    border: day.isFuture ? '1px dashed rgba(102,102,128,0.15)' : 'none',
                    visibility: day.outside && !day.isFuture ? 'hidden' : undefined,
                  }}
                  title={`${new Date(`${day.date}T00:00`).toLocaleDateString(i18n.language, { day: 'numeric', month: 'long', year: 'numeric' })}: ${dayLabel(t, day.counts)}`}
                />
              )),
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-2.5">
        <span className="text-[10px] text-[var(--text3)]">{t('home.less')}</span>
        <div className="flex gap-[3px]">
          {HEATMAP_COLORS.map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c }} />
          ))}
        </div>
        <span className="text-[10px] text-[var(--text3)]">{t('home.more')}</span>
      </div>
    </div>
  );
}
