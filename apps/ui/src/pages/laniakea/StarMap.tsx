import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { Feed } from './feed';
import { headingOf, mapPoint, type ShipPose } from './navMath';
import type { PlanetSpot } from './planetLayout';
import type { PlanetMark } from './scene/planets';
import { LINE_LOOK, MARK_COLOR } from './colors';
import type { StarLine } from './constellations';

const SIZE = 180;
const RANGE = 11500;

// A padlock a few pixels wide centred on (x, y), in the current fill colour:
// a body with a shackle over it.
function drawPadlock(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.fillRect(x - 2.5, y - 1, 5, 4);
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y - 1, 1.6, Math.PI, 0);
  ctx.stroke();
}

// The map in the corner, seen from above with the ship in the middle and its
// nose up: the student's planets in blue, the rest neutral, those whose lesson
// isn't done as padlocks, the target ringed,
// and the constellations' lines under them.
// It draws straight from the ship's pose, without rendering the page.
export function StarMap({
  pose,
  spots,
  marks,
  lines,
  target,
}: {
  pose: Feed<ShipPose | null>;
  spots: PlanetSpot[];
  marks: Record<string, PlanetMark>;
  lines: StarLine[];
  target: string | null;
}) {
  const { t } = useTranslation();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const draw = () => {
      const el = canvas.current;
      const ctx = el?.getContext('2d');
      const ship = pose.get();
      if (!el || !ctx || !ship) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      if (el.width !== SIZE * ratio) {
        el.width = SIZE * ratio;
        el.height = SIZE * ratio;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.strokeStyle = 'rgba(123, 173, 219, 0.25)';
      ctx.beginPath();
      ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 1, 0, Math.PI * 2);
      ctx.arc(SIZE / 2, SIZE / 2, SIZE / 4, 0, Math.PI * 2);
      ctx.stroke();

      const heading = headingOf(ship);
      const at = new Map(
        spots.map((spot) => [spot.slug, mapPoint(ship, heading, spot.position, RANGE, SIZE - 8)]),
      );
      for (const line of lines) {
        const from = at.get(line.from);
        const to = at.get(line.to);
        // a line with both ends past the rim would only run along it
        if (!from || !to || (from.outside && to.outside)) continue;
        ctx.strokeStyle = LINE_LOOK[line.kind].color;
        ctx.globalAlpha = LINE_LOOK[line.kind].opacity;
        ctx.beginPath();
        ctx.moveTo(from.x + 4, from.y + 4);
        ctx.lineTo(to.x + 4, to.y + 4);
        ctx.stroke();
      }
      for (const spot of spots) {
        const p = at.get(spot.slug)!;
        const x = p.x + 4;
        const y = p.y + 4;
        const mark = marks[spot.slug] ?? 'none';
        ctx.fillStyle = MARK_COLOR[mark];
        ctx.globalAlpha = p.outside ? 0.45 : 1;
        if (mark === 'locked') {
          drawPadlock(ctx, x, y);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, mark === 'none' ? 2 : 3, 0, Math.PI * 2);
          ctx.fill();
        }
        if (spot.slug === target) {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = '#afd2f3';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.lineWidth = 1;
        }
      }
      ctx.globalAlpha = 1;
      // the ship, nose up
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(SIZE / 2, SIZE / 2 - 6);
      ctx.lineTo(SIZE / 2 + 4, SIZE / 2 + 4);
      ctx.lineTo(SIZE / 2 - 4, SIZE / 2 + 4);
      ctx.closePath();
      ctx.fill();
    };
    draw();
    return pose.subscribe(draw);
  }, [pose, spots, marks, lines, target]);

  return (
    <div className="lnk-hud lnk-panel lnk-map lnk-bottom-right !p-2">
      <canvas ref={canvas} role="img" aria-label={t('laniakea.hud.map')} />
    </div>
  );
}
