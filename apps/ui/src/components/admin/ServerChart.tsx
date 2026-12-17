import type { KeyboardEvent, PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { ServerPoint } from '@cyberstars/shared/server';
import { axisTicks } from './axisTicks';
import { serverTicks } from './serverTicks';
import { useWidth } from './useWidth';

const H = 150;
const PAD = { top: 10, right: 12, bottom: 22, left: 36 };
const PLOT_H = H - PAD.top - PAD.bottom;
const TICK_Y = H - PAD.bottom + 14;

export type ServerField = Exclude<keyof ServerPoint, 't'>;

// One measure of the server over the range, as DailyChart draws a day's
// visitors: a 2px line, broken where nothing was measured, a dashed line
// wherever the API started, and the point picked (shared by every chart of
// the section) read out over it.
export function ServerChart({
  points,
  field,
  title,
  format,
  top: fixedTop,
  starts,
  bucketMinutes,
  active: picked,
  onActive: setActive,
}: {
  points: ServerPoint[];
  field: ServerField;
  title: string;
  // The value as the readout and the axis say it, its unit included
  format: (value: number) => string;
  // A fixed top for the axis (100 for a share), else one that clears the most
  top?: number;
  starts: number[];
  bucketMinutes: number;
  active: number | null;
  onActive: (i: number | null) => void;
}) {
  const { t, i18n } = useTranslation();
  const [ref, W] = useWidth(480);
  const PLOT_W = W - PAD.left - PAD.right;
  const last = points.length - 1;
  const values = points.map((p) => p[field]);

  const ticks =
    fixedTop === undefined
      ? axisTicks(Math.max(0, ...values.filter((v): v is number => v !== null)))
      : [0, fixedTop / 2, fixedTop];
  const top = ticks[ticks.length - 1];
  const x = (i: number) => PAD.left + (last > 0 ? (i / last) * PLOT_W : 0);
  const y = (v: number) => PAD.top + PLOT_H - (Math.min(v, top) / top) * PLOT_H;

  // The runs of points measured, each its own line; a point alone is a dot
  const runs: number[][] = [];
  values.forEach((v, i) => {
    if (v === null) return;
    const run = runs[runs.length - 1];
    if (run && run[run.length - 1] === i - 1) run.push(i);
    else runs.push([i]);
  });

  const bucketMs = bucketMinutes * 60 * 1000;
  const first = points[0]?.t ?? 0;
  const startXs = starts
    .map((s) => (s - first) / bucketMs)
    .filter((i) => i >= 0 && i <= last + 1)
    .map((i) => x(Math.min(i, last)));

  const axis = serverTicks(points, bucketMinutes, PLOT_W, i18n.language);
  const active = picked !== null && picked <= last ? picked : null;
  const shown = active === null ? null : points[active];
  const value = active === null ? null : values[active];

  const pick = (e: PointerEvent<SVGRectElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = box.width ? (e.clientX - box.left) / box.width : 0;
    setActive(Math.min(last, Math.max(0, Math.round(share * last))));
  };
  const keys = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const from = active ?? last;
    setActive(Math.min(last, Math.max(0, from + (e.key === 'ArrowLeft' ? -1 : 1))));
  };

  return (
    <figure className="relative m-0" ref={ref}>
      <figcaption className="text-[12px] text-[var(--text3)] mb-2">{title}</figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-[var(--radius-sm)]"
        role="img"
        aria-label={title}
        tabIndex={0}
        onKeyDown={keys}
        onBlur={() => setActive(null)}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="var(--border)"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 6}
              y={y(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={10}
              fill="var(--text3)"
            >
              {tick}
            </text>
          </g>
        ))}
        {axis.map(({ i, label }) => (
          <text key={i} x={x(i)} y={TICK_Y} textAnchor="middle" fontSize={10} fill="var(--text3)">
            {label}
          </text>
        ))}
        {startXs.map((sx, n) => (
          <line
            key={n}
            data-start
            x1={sx}
            x2={sx}
            y1={PAD.top}
            y2={PAD.top + PLOT_H}
            stroke="var(--text3)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        ))}
        {runs.map((run) =>
          run.length === 1 ? (
            <circle
              key={run[0]}
              cx={x(run[0])}
              cy={y(values[run[0]]!)}
              r={1.5}
              fill="var(--accent)"
            />
          ) : (
            <polyline
              key={run[0]}
              points={run.map((i) => `${x(i)},${y(values[i]!)}`).join(' ')}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ),
        )}
        {active !== null && (
          <line
            x1={x(active)}
            x2={x(active)}
            y1={PAD.top}
            y2={PAD.top + PLOT_H}
            stroke="var(--text3)"
            strokeWidth={1}
          />
        )}
        <rect
          x={PAD.left}
          y={0}
          width={PLOT_W}
          height={H}
          fill="transparent"
          onPointerMove={pick}
          onPointerLeave={() => setActive(null)}
        />
      </svg>
      {shown && active !== null && (
        <div
          className="absolute top-6 px-2.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--popover)] border border-[var(--border)] text-[11px] pointer-events-none whitespace-nowrap shadow-sm"
          style={{
            left: `${(x(active) / W) * 100}%`,
            transform: active > last / 2 ? 'translateX(calc(-100% - 8px))' : 'translateX(8px)',
          }}
          role="status"
        >
          <div className="text-[var(--text3)] mb-0.5">
            {new Date(shown.t).toLocaleString(i18n.language, {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </div>
          <strong className="tabular-nums">
            {value === null ? t('admin.server.notMeasured') : format(value)}
          </strong>
        </div>
      )}
    </figure>
  );
}
