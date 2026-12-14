import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { HALF_LENGTH, HALF_WIDTH, placeRocks } from '@cyberstars/embedded-sim/rover';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { tenths } from './tenths';

// The rover's world seen from above (#753): the ground with a metre grid, the
// rocks, the path the rover drove and the rover itself, the view following it.
// It holds the place the 3D scene (#754) takes and stays as its fallback.
// North, +z, is up; a heading of 90° faces east, +x, to the right.

/** Metres the view spans across */
const VIEW_W = 12;
const VIEW_H = 8;

export function RoverMap({
  scenario,
  frame,
  path,
}: {
  scenario: Scenario;
  frame: Frame | null;
  path: { x: number; z: number }[];
}) {
  const { t, i18n } = useTranslation();
  const rocks = useMemo(() => placeRocks(scenario), [scenario]);
  const rover = frame?.rover ?? { ...scenario.start, crashed: false };
  const left = rover.x - VIEW_W / 2;
  const top = -rover.z - VIEW_H / 2;
  // Only the rocks near enough to show
  const shown = rocks
    .map((rock, i) => ({ ...rock, i }))
    .filter(
      (rock) =>
        Math.abs(rock.x - rover.x) < VIEW_W / 2 + rock.r &&
        Math.abs(rock.z - rover.z) < VIEW_H / 2 + rock.r,
    );
  const grid = [];
  for (let x = Math.ceil(left); x <= left + VIEW_W; x++) {
    grid.push(<line key={`x${x}`} x1={x} x2={x} y1={top} y2={top + VIEW_H} />);
  }
  for (let y = Math.ceil(top); y <= top + VIEW_H; y++) {
    grid.push(<line key={`y${y}`} x1={left} x2={left + VIEW_W} y1={y} y2={y} />);
  }

  return (
    <figure className="m-0 flex-1 min-h-0 flex flex-col gap-2">
      <figcaption className="flex items-baseline justify-between gap-2">
        <span className="section-label">{t('embeddedRun.map')}</span>
        {rover.crashed && (
          <span role="status" className="text-[12px] font-semibold text-[var(--error)]">
            {t('embeddedRun.crashed')}
          </span>
        )}
      </figcaption>
      <svg
        data-rover-map
        role="img"
        aria-label={t('embeddedRun.mapLabel', {
          x: tenths(rover.x, i18n.language),
          z: tenths(rover.z, i18n.language),
        })}
        viewBox={`${left} ${top} ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full flex-1 min-h-[140px] rounded-[var(--radius-sm)] bg-[#2a1712]"
      >
        <g stroke="#ffffff" strokeOpacity={0.07} strokeWidth={0.02}>
          {grid}
        </g>
        {shown.map((rock) => (
          <circle
            key={rock.i}
            data-rock
            cx={rock.x}
            cy={-rock.z}
            r={rock.r}
            fill="#7c5a4a"
            stroke="#a07862"
            strokeWidth={0.04}
          />
        ))}
        {path.length > 1 && (
          <polyline
            points={path.map((p) => `${p.x},${-p.z}`).join(' ')}
            fill="none"
            stroke="#14B8A6"
            strokeOpacity={0.6}
            strokeWidth={0.06}
            strokeLinejoin="round"
          />
        )}
        <g data-rover transform={`translate(${rover.x} ${-rover.z}) rotate(${rover.heading})`}>
          <rect
            x={-HALF_WIDTH}
            y={-HALF_LENGTH}
            width={HALF_WIDTH * 2}
            height={HALF_LENGTH * 2}
            rx={0.12}
            fill="#e2e8f0"
            stroke={rover.crashed ? 'var(--error)' : '#14B8A6'}
            strokeWidth={0.07}
          />
          {/* Its front */}
          <path
            d={`M ${-HALF_WIDTH * 0.6} ${-HALF_LENGTH * 0.25} L 0 ${-HALF_LENGTH * 0.85} L ${HALF_WIDTH * 0.6} ${-HALF_LENGTH * 0.25} Z`}
            fill="#14B8A6"
          />
        </g>
      </svg>
    </figure>
  );
}
