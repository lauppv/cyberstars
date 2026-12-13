import { useTranslation } from 'react-i18next';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Crosshair, Zap } from 'lucide-react';
import { useFeed, type Feed } from './feed';
import { bearingTo, type ShipPose } from './navMath';
import { REACH, type PlanetSpot } from './planetLayout';
import { km } from './waitText';

// Below the middle: how far the target is and which way to turn and climb to
// face it, the words the arrow in front of the ship says. A target that is the
// student's own planet can be jumped to instead of flown to (`onJump`). On a
// first visit it also says what to do (`guide`): how to fly there, then, once
// there, how to land.
export function TargetReadout({
  pose,
  spot,
  title,
  isTouch = false,
  onJump,
  guide,
}: {
  pose: Feed<ShipPose | null>;
  spot: PlanetSpot | null;
  title: string | null;
  isTouch?: boolean;
  onJump?: () => void;
  guide?: { fly: string; land: string };
}) {
  const { t } = useTranslation();
  const ship = useFeed(pose);

  if (!spot || !ship) {
    return (
      <div className="lnk-hud lnk-panel lnk-bottom-center text-[12px] lnk-dim text-center">
        {t('laniakea.hud.noTarget')}
      </div>
    );
  }
  const b = bearingTo(ship, spot.position);
  const surface = Math.max(0, b.distance - spot.radius);
  const turn = Math.round(b.turn);
  const climb = Math.round(b.climb);
  const ahead = Math.abs(turn) <= 3 && Math.abs(climb) <= 3;

  return (
    <div className="lnk-hud lnk-panel lnk-bottom-center" role="status">
      {guide && (
        <div className="mb-2 text-[13px] font-semibold lnk-purple">
          {surface < REACH ? guide.land : guide.fly}
        </div>
      )}
      <div className="flex items-center gap-2 text-[11px] lnk-label">
        <Crosshair size={12} /> {t('laniakea.hud.target')}
      </div>
      <div className="text-[13px] font-semibold truncate mt-0.5">{title}</div>
      {surface < REACH ? (
        <div className="text-[12px] lnk-teal mt-1">{t('laniakea.hud.arrived')}</div>
      ) : (
        // three fixed slots, so the numbers change without the panel moving
        <div className="grid grid-cols-3 items-center gap-x-3 text-[12px] mt-1 tabular-nums">
          <span className="lnk-value !text-[12px] lnk-teal">
            {t('laniakea.hud.distance', { km: km(surface) })}
          </span>
          {ahead ? (
            <span className="col-span-2 font-semibold lnk-purple">{t('laniakea.hud.ahead')}</span>
          ) : (
            <>
              <span className="inline-flex items-center gap-1 font-semibold lnk-purple">
                {Math.abs(turn) > 3 && (
                  <>
                    {turn > 0 ? <ArrowRight size={13} /> : <ArrowLeft size={13} />}
                    {t(turn > 0 ? 'laniakea.hud.right' : 'laniakea.hud.left', {
                      deg: Math.abs(turn),
                    })}
                  </>
                )}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold lnk-purple">
                {Math.abs(climb) > 3 && (
                  <>
                    {climb > 0 ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
                    {t(climb > 0 ? 'laniakea.hud.up' : 'laniakea.hud.down', {
                      deg: Math.abs(climb),
                    })}
                  </>
                )}
              </span>
            </>
          )}
        </div>
      )}
      {onJump && surface >= REACH && (
        <div className="mt-2 flex items-center gap-2">
          <button type="button" className="lnk-btn" onClick={onJump}>
            <Zap size={13} /> {t('laniakea.hud.jump')}
          </button>
          {!isTouch && <span className="text-[11px] lnk-dim">{t('laniakea.hud.jumpKey')}</span>}
        </div>
      )}
    </div>
  );
}
