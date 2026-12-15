import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { ZoomIn, ZoomOut } from 'lucide-react';
import {
  SCOPE_SPANS,
  readingsOf,
  sweep,
  type Reading,
  type ScopeSetup,
  type Sweep,
} from '@cyberstars/embedded-sim/scope';
import { WIRES, pinName } from '@cyberstars/embedded-sim/wiring';
import type { LiveRunner } from './liveRun';
import { PART_COLOR } from './look';
import { columns, tracePath } from './scopeLayout';
import { useLive } from './useLiveRun';

// The scope beside the board (#755): the pins the lesson's world names, each
// a line in its wire's colour, over the time the width shows. It holds still
// on the last trigger whose whole picture has played, as a bench scope does,
// and says under the picture what the lesson is about (a duty, a period, an
// echo's length and distance). It draws from the run's own edges, only when
// the picture changes, so a stopped run draws nothing.

const ROW = 34;
const GAP = 10;
/** The line's high and low, inside its row */
const PAD = 7;
const DIVISIONS = 10;
const GRID = 'rgba(255, 255, 255, 0.07)';
const NEUTRAL = '#94a3b8';
// The width before the box is measured, and in a test, which has no layout
const FALLBACK_WIDTH = 320;

const colorOf = (pin: number) => (WIRES[pin] ? PART_COLOR[WIRES[pin].part] : NEUTRAL);

/** A pin's name on the scope: its number and the wire's label as the board shows them, a word one only (not the LED's +) */
const nameOf = (pin: number) =>
  WIRES[pin] && /^[A-Z]/.test(WIRES[pin].label)
    ? `${pinName(pin)} ${WIRES[pin].label}`
    : pinName(pin);

/** A time in the unit that reads best: µs, ms or s */
function time(seconds: number, lang: string): string {
  const number = (value: number) =>
    new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 }).format(value);
  if (seconds < 1e-3) return `${number(seconds * 1e6)} µs`;
  if (seconds < 1) return `${number(seconds * 1e3)} ms`;
  return `${number(seconds)} s`;
}

function readingText(reading: Reading, t: TFunction, lang: string): string {
  const pin = nameOf(reading.pin);
  const { value } = reading;
  switch (reading.kind) {
    case 'duty':
      return value === null
        ? t('embeddedScope.dutyNone', { pin })
        : t('embeddedScope.duty', { pin, percent: Math.round(value * 100) });
    case 'period':
      return value === null
        ? t('embeddedScope.periodNone', { pin })
        : t('embeddedScope.period', { pin, time: time(value, lang) });
    case 'pulse':
      return value === null
        ? t('embeddedScope.pulseNone', { pin })
        : t('embeddedScope.pulse', { pin, time: time(value, lang) });
    case 'distance':
      if (reading.seconds === undefined) return t('embeddedScope.echoNone', { pin });
      return value === null
        ? t('embeddedScope.echoNothing', { pin, time: time(reading.seconds, lang) })
        : t('embeddedScope.echo', {
            pin,
            time: time(reading.seconds, lang),
            cm: new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }).format(value),
          });
  }
}

/** Draws the picture on the canvas at `width` CSS pixels */
function draw(canvas: HTMLCanvasElement, picture: Sweep | null, pins: number[], width: number) {
  const ratio = window.devicePixelRatio || 1;
  const height = pins.length * ROW + (pins.length - 1) * GAP;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let d = 1; d < DIVISIONS; d++) {
    const x = Math.round((d * width) / DIVISIONS) + 0.5;
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  ctx.stroke();
  if (!picture) return;
  picture.lines.forEach((line, i) => {
    const top = i * (ROW + GAP);
    const cols = columns(line.segments, picture.from, picture.to, Math.floor(width));
    ctx.strokeStyle = colorOf(line.pin);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const point of tracePath(cols, top + PAD, top + ROW - PAD)) {
      if (point.move) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    }
    ctx.stroke();
  });
}

export function ScopePanel({ runner, setup }: { runner: LiveRunner; setup: ScopeSetup }) {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(() => Math.max(0, SCOPE_SPANS.indexOf(setup.span as never)));
  const span = SCOPE_SPANS[step];
  const cycle = useLive(runner, (s) => s.scopeCycle);
  const idle = useLive(runner, (s) => s.status === 'idle');
  const going = useLive(runner, (s) => s.status === 'running' || s.status === 'paused');
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(FALLBACK_WIDTH);
  const drawn = useRef('');

  useLayoutEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.floor(entry.contentRect.width);
      if (next > 0) setWidth(next);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const picture = cycle > 0 ? sweep(setup, runner.scopeTraces(), span, cycle) : null;
  const readings = picture ? readingsOf(setup, picture) : null;
  // A held picture is the same until a new trigger comes: no need to draw it again
  const key = picture
    ? `${width}:${span}:${picture.from}:${picture.trigger ?? cycle}`
    : `${width}:none`;

  useEffect(() => {
    if (!canvas.current || drawn.current === key) return;
    drawn.current = key;
    draw(canvas.current, picture, setup.pins, width);
  });

  // Only while the run goes: a stopped one shows its grid, with nothing more to wait for
  const waiting = going && !picture && setup.trigger;
  return (
    <figure data-scope className="m-0 flex flex-col gap-2 font-sans">
      <div className="flex items-center gap-2">
        <figcaption className="section-label flex-1">{t('embeddedScope.title')}</figcaption>
        <button
          type="button"
          className="w-7 h-7 grid place-items-center rounded-full text-[var(--text2)] hover:text-[var(--text)] disabled:opacity-30 disabled:cursor-default cursor-pointer"
          aria-label={t('embeddedScope.zoomIn')}
          title={t('embeddedScope.zoomIn')}
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
        >
          <ZoomIn size={16} />
        </button>
        <span
          data-span
          className="min-w-[4.5rem] text-center text-[12px] text-[var(--text2)] tabular-nums"
          aria-live="polite"
        >
          {t('embeddedScope.width', { time: time(span, i18n.language) })}
        </span>
        <button
          type="button"
          className="w-7 h-7 grid place-items-center rounded-full text-[var(--text2)] hover:text-[var(--text)] disabled:opacity-30 disabled:cursor-default cursor-pointer"
          aria-label={t('embeddedScope.zoomOut')}
          title={t('embeddedScope.zoomOut')}
          disabled={step === SCOPE_SPANS.length - 1}
          onClick={() => setStep((s) => s + 1)}
        >
          <ZoomOut size={16} />
        </button>
      </div>
      <div className="flex gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg)] p-2">
        <div className="flex flex-col shrink-0" style={{ gap: GAP }}>
          {setup.pins.map((pin) => (
            <span
              key={pin}
              data-channel={pin}
              className="flex items-center font-mono text-[11px] font-semibold whitespace-nowrap"
              style={{ height: ROW, color: colorOf(pin) }}
            >
              {nameOf(pin)}
            </span>
          ))}
        </div>
        <div ref={box} className="relative flex-1 min-w-0 overflow-hidden">
          <canvas ref={canvas} className="block" aria-hidden />
          {(idle || waiting) && (
            <p className="absolute inset-0 m-0 flex items-center justify-center text-center text-[12px] text-[var(--text3)]">
              {idle
                ? t('embeddedScope.idle')
                : t(
                    setup.trigger!.edge === 'rise'
                      ? 'embeddedScope.waitingRise'
                      : 'embeddedScope.waitingFall',
                    { pin: nameOf(setup.trigger!.pin) },
                  )}
            </p>
          )}
        </div>
      </div>
      {setup.readings.length > 0 && (
        <ul
          data-readings
          className="m-0 p-0 list-none flex flex-col gap-0.5 text-[12px] text-[var(--text2)] tabular-nums"
        >
          {setup.readings.map((asked, i) => (
            <li key={`${asked.kind}-${asked.pin}`}>
              {readings
                ? readingText(readings[i], t, i18n.language)
                : readingText({ ...asked, value: null }, t, i18n.language)}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
