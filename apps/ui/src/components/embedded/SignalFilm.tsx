import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Signal, SignalFrame } from './parseSignal';
import { edges, timeScale } from './signalLayout';
import { SIGNAL_COLORS } from './look';
import { Words } from './Words';

// An embedded lesson's ```signal fence: each signal's levels over time, a
// line each, the lengths the fence asks for written over their levels; with
// steps, turned with Previous and Next. Drawn in pixels at the box's width,
// so the words stay their size on a phone and on a wide screen.

const BUTTON =
  'flex items-center gap-1 px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-[13px] font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-[var(--border)] disabled:hover:text-[var(--text)] transition cursor-pointer';

const NAME_W = 64;
const RIGHT = 8;
const LINE_H = 52;
const LABEL_H = 16;
const WAVE_H = 24;
const MIN_STRETCH = 6;
// The width before the box is measured, and in a test, which has no layout
const FALLBACK_WIDTH = 360;

function Lines({ frame, length, width }: { frame: SignalFrame; length: number; width: number }) {
  const waveWidth = Math.max(width - NAME_W - RIGHT, 40);
  const x = timeScale(frame, length, waveWidth, MIN_STRETCH);
  const height = frame.lines.length * LINE_H;
  const at = (time: number) => NAME_W + x(time);
  return (
    <svg width={width} height={height} className="block" aria-hidden data-signal>
      {frame.lines.length > 1 &&
        edges(frame).map((time) => (
          <line
            key={time}
            x1={at(time)}
            x2={at(time)}
            y1={LABEL_H - 4}
            y2={height - 4}
            stroke="var(--border)"
            strokeDasharray="2 3"
          />
        ))}
      {frame.lines.map((line, i) => {
        const top = i * LINE_H + LABEL_H;
        const y = (level: number) => (level ? top : top + WAVE_H);
        const color = SIGNAL_COLORS[i];
        const [first] = line.segments;
        let d = `M${at(first.start)} ${y(first.level)}`;
        line.segments.forEach((segment, s) => {
          d += ` L${at(segment.end)} ${y(segment.level)}`;
          const next = line.segments[s + 1];
          if (next && next.level !== segment.level) d += ` L${at(segment.end)} ${y(next.level)}`;
        });
        return (
          <g key={line.name} data-line={line.name}>
            <text
              x={0}
              y={top + WAVE_H / 2 + 4}
              fill={color}
              fontSize={12}
              fontWeight={600}
              className="font-mono"
            >
              {line.name}
            </text>
            {line.segments
              .filter((segment) => segment.level)
              .map((segment) => (
                <rect
                  key={segment.start}
                  x={at(segment.start)}
                  y={top}
                  width={at(segment.end) - at(segment.start)}
                  height={WAVE_H}
                  fill={color}
                  opacity={0.15}
                />
              ))}
            <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
            {line.segments
              .filter((segment) => segment.label)
              .map((segment) => (
                <text
                  key={segment.start}
                  x={(at(segment.start) + at(segment.end)) / 2}
                  y={top - 4}
                  textAnchor="middle"
                  fontSize={11}
                  fill="var(--text2)"
                  data-label
                >
                  {segment.label}
                </text>
              ))}
          </g>
        );
      })}
    </svg>
  );
}

export function SignalFilm({ signal }: { signal: Signal }) {
  const { t } = useTranslation();
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(FALLBACK_WIDTH);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width) setWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const frame = signal.frames[at];
  const last = signal.frames.length - 1;

  return (
    <section className="my-4 panel rounded p-3 flex flex-col gap-3 font-sans whitespace-normal [&_p]:m-0!">
      <p className="section-label">{t('embeddedBlocks.signalTitle')}</p>
      {signal.caption && (
        <p className="text-[var(--text)]">
          <Words text={signal.caption} />
        </p>
      )}
      <ul className="sr-only">
        {frame.lines.map((line) => (
          <li key={line.name}>
            {line.name}: {line.words}
          </li>
        ))}
      </ul>
      <div ref={box} className="min-w-0 overflow-hidden">
        <Lines frame={frame} length={signal.length} width={width} />
      </div>
      {last > 0 && (
        <>
          <p aria-live="polite" className="text-[var(--text)] min-h-[3em]">
            <Words text={frame.caption ?? ''} />
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={BUTTON}
              disabled={at === 0}
              onClick={() => setAt(at - 1)}
            >
              <ChevronLeft size={14} aria-hidden />
              {t('embeddedBlocks.previous')}
            </button>
            <span className="text-[13px] text-[var(--text3)] tabular-nums">
              {t('embeddedBlocks.step', { at: at + 1, of: last + 1 })}
            </span>
            <button
              type="button"
              className={BUTTON}
              disabled={at === last}
              onClick={() => setAt(at + 1)}
            >
              {t('embeddedBlocks.next')}
              <ChevronRight size={14} aria-hidden />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
