import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { adcValue } from '@cyberstars/embedded-sim/analog';
import type { Frame } from '@cyberstars/embedded-sim/live';
import type { Device, Sensor } from '@cyberstars/embedded-sim/scenario';
import { PIN } from '@cyberstars/embedded-sim/wiring';
import { byPart, type WiringLine } from './parseWiring';
import { wiresOf } from './deviceWires';
import { BOARD, PART_COLOR } from './look';

// An embedded lesson's board as the run drives it (#753): the pins the
// lesson's world wires, each with a wire to its part, drawn as the lesson's
// ```wiring pictures are, in the same colours. A pin that is high lights up
// with its wire, a pin under PWM shows its duty, the LED glows as brightly as
// its pin is high, and a motor says its speed and way. The button can be
// pressed with the mouse or the keyboard while the run goes, the bumper says
// whether it touches a rock, the distance sensor its last reading, and an
// analog sensor, the line sensor among them, its voltage and the number
// analogRead gives for it, and the gyroscope how fast the rover turns and
// how it is tilted. A pin that floats says so. Before a run, or with no frame yet, every pin is low.

const ROW = 36;
const GAP = 8;
/** A frame's duty between these reads as PWM, a share; outside them as a level */
const PWM_LOW = 0.02;
const PWM_HIGH = 0.98;

/** What the board shows of the pins: the run's frame, or every pin low */
interface PinsNow {
  level: (pin: number) => 0 | 1;
  duty: (pin: number) => number;
  floats: (pin: number) => boolean;
}

function pinsOf(frame: Frame | null): PinsNow {
  return {
    level: (pin) => frame?.levels[pin] ?? 0,
    duty: (pin) => frame?.duty[pin] ?? 0,
    floats: (pin) => frame?.floating[pin] ?? false,
  };
}

/** The analog sensor a part is */
const SENSOR_OF: Partial<Record<WiringLine['part'], Sensor>> = {
  lightSensor: 'light',
  temperatureSensor: 'temperature',
  battery: 'battery',
};

const isPwm = (duty: number) => duty > PWM_LOW && duty < PWM_HIGH;

/**
 * A wire's reading in a few characters: HIGH, LOW, its duty under PWM, or,
 * on a wire that comes in, that its pin floats (one that goes out to a part
 * isn't read, so how its pin floats says nothing)
 */
function reading(pins: PinsNow, wire: WiringLine, t: TFunction): string {
  const { pin } = wire;
  if (wire.direction === 'in' && pins.floats(pin)) return t('embeddedRun.floating');
  const duty = pins.duty(pin);
  if (isPwm(duty)) return `${Math.round(duty * 100)}%`;
  return pins.level(pin) === 1 ? 'HIGH' : 'LOW';
}

/** How strongly a pin's wire and light show: its share of the frame high */
const strength = (pins: PinsNow, pin: number) => {
  const duty = pins.duty(pin);
  return isPwm(duty) ? duty : pins.level(pin);
};

/** A motor's state in words: its way from its direction pin, its speed from its PWM */
function motorState(pins: PinsNow, dir: number, speed: number, t: TFunction): string {
  const share = Math.round(strength(pins, speed) * 100);
  if (share === 0) return t('embeddedRun.motorStopped');
  return t(pins.level(dir) === 1 ? 'embeddedRun.motorForward' : 'embeddedRun.motorBackward', {
    speed: share,
  });
}

/** The button on the board: held down while the mouse or a key holds it, as long as the run goes */
function PushButton({
  pressed,
  color,
  onPress,
}: {
  pressed: boolean;
  color: string;
  onPress?: (down: boolean) => void;
}) {
  const { t } = useTranslation();
  const up = () => onPress?.(false);
  return (
    <button
      type="button"
      data-push-button
      aria-label={t('embeddedRun.pressButton')}
      title={t('embeddedRun.pressButton')}
      aria-pressed={pressed}
      disabled={!onPress}
      className="mr-2 w-6 h-6 shrink-0 rounded-full grid place-items-center touch-none select-none disabled:opacity-50 disabled:cursor-default cursor-pointer"
      style={{ border: `1.5px solid ${color}`, background: 'var(--surface2)' }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        onPress?.(true);
      }}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      onKeyDown={(event) => {
        if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
          event.preventDefault();
          onPress?.(true);
        }
      }}
      onKeyUp={(event) => {
        if (event.key === ' ' || event.key === 'Enter') up();
      }}
      onBlur={up}
    >
      <span
        aria-hidden
        className="block rounded-full transition-transform"
        style={{
          width: 14,
          height: 14,
          background: color,
          transform: pressed ? 'scale(0.75)' : 'none',
          opacity: pressed ? 1 : 0.7,
        }}
      />
    </button>
  );
}

function PartState({
  part,
  pins,
  color,
  frame,
}: {
  part: WiringLine['part'];
  pins: PinsNow;
  color: string;
  frame: Frame | null;
}) {
  const { t, i18n } = useTranslation();
  const note = (text: string, data: Record<string, string> = {}) => (
    <span className="text-[11px] text-[var(--text2)] whitespace-nowrap tabular-nums" {...data}>
      {text}
    </span>
  );
  if (part === 'bumper') {
    const touching = frame?.rover.bumping ?? false;
    return note(t(touching ? 'embeddedRun.bumperTouching' : 'embeddedRun.bumperFree'), {
      'data-bumper': touching ? 'touching' : 'free',
    });
  }
  if (part === 'distanceSensor') {
    const ping = frame?.ping;
    const text = !ping
      ? t('embeddedRun.distanceQuiet')
      : ping.distance === null
        ? t('embeddedRun.distanceNothing')
        : t('embeddedRun.distanceCm', { cm: Math.round(ping.distance * 100) });
    return note(text, { 'data-distance': '' });
  }
  const sensor = SENSOR_OF[part];
  if (sensor || part === 'lineSensor') {
    const volts = (sensor ? frame?.analog[sensor] : frame?.line) ?? 0;
    const shown = new Intl.NumberFormat(i18n.language, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(volts);
    return note(`${shown} V · ${adcValue(volts)}`, { 'data-analog': sensor ?? 'line' });
  }
  if (part === 'gyro') {
    const whole = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: 0 });
    // Minus zero shows as 0
    const deg = (value = 0) => whole.format(Math.round(value) || 0);
    const gyro = frame?.gyro;
    return note(
      t('embeddedRun.gyroReading', {
        turn: deg(gyro?.turn),
        pitch: deg(gyro?.pitch),
        roll: deg(gyro?.roll),
      }),
      { 'data-gyro': '' },
    );
  }
  if (part === 'led') {
    const glow = strength(pins, PIN.LED);
    return (
      <span
        data-glow={glow.toFixed(2)}
        aria-hidden
        className="inline-block w-3.5 h-3.5 rounded-full shrink-0 ml-auto mr-2"
        style={{
          background: `color-mix(in srgb, ${color} ${Math.round(25 + glow * 75)}%, #1f2937)`,
          boxShadow: glow > 0 ? `0 0 ${Math.round(4 + glow * 12)}px ${color}` : 'none',
        }}
      />
    );
  }
  if (part === 'motorLeft' || part === 'motorRight') {
    const [dir, speed] =
      part === 'motorLeft'
        ? [PIN.MOTOR_DIR_LEFT, PIN.MOTOR_SPEED_LEFT]
        : [PIN.MOTOR_DIR_RIGHT, PIN.MOTOR_SPEED_RIGHT];
    return (
      <span data-motor className="text-[11px] text-[var(--text2)] whitespace-nowrap">
        {motorState(pins, dir, speed, t)}
      </span>
    );
  }
  return null;
}

export function LiveBoard({
  devices,
  frame,
  onPress,
}: {
  devices: readonly Device[];
  frame: Frame | null;
  /** Presses the button or lets it go; left out while no run goes, which leaves the button off */
  onPress?: (down: boolean) => void;
}) {
  const { t } = useTranslation();
  const pins = pinsOf(frame);
  const groups = byPart(wiresOf(devices));

  // Row 1 is the board's name, then a row per wire with a gap between parts, then the board's edge
  const rows: string[] = ['24px'];
  const placed: { group: (typeof groups)[number]; first: number }[] = [];
  groups.forEach((group, i) => {
    if (i) rows.push(`${GAP}px`);
    placed.push({ group, first: rows.length + 1 });
    for (let w = 0; w < group.wires.length; w++) rows.push(`${ROW}px`);
  });
  rows.push(`${GAP}px`);

  return (
    <figure data-live-board className="m-0 flex flex-col gap-2 font-sans">
      <figcaption className="section-label">{t('embeddedRun.board')}</figcaption>
      {groups.length === 0 ? (
        <p className="m-0 text-[13px] text-[var(--text3)]">{t('embeddedRun.nothingWired')}</p>
      ) : (
        <div
          className="grid text-[13px]"
          style={{
            gridTemplateColumns: '72px minmax(44px, 1fr) minmax(0, 1.8fr)',
            gridTemplateRows: rows.join(' '),
          }}
        >
          <div
            aria-hidden
            style={{
              background: BOARD.fill,
              gridColumn: 1,
              gridRow: `1 / ${rows.length + 1}`,
              border: `1.5px solid ${BOARD.stroke}`,
              borderRadius: 8,
            }}
          />
          <div
            aria-hidden
            className="text-[11px] font-semibold px-2 pt-1 truncate"
            style={{ gridColumn: 1, gridRow: 1, color: BOARD.text }}
          >
            Uno
          </div>
          {placed.map(({ group, first }) => {
            const color = PART_COLOR[group.part];
            return (
              <Fragment key={group.part}>
                {group.wires.map((wire, i) => {
                  const lit = strength(pins, wire.pin);
                  return (
                    <Fragment key={wire.pin}>
                      <div
                        data-pin={wire.name}
                        data-level={pins.level(wire.pin)}
                        className="flex items-center justify-end gap-1.5 pr-1 font-mono font-semibold"
                        style={{ gridColumn: 1, gridRow: first + i, color: BOARD.text }}
                      >
                        <span className="sr-only">{t('embeddedRun.pin')}</span>
                        {wire.name}
                        <span
                          aria-hidden
                          className="inline-block w-2.5 h-2.5 rounded-[2px]"
                          style={{
                            background: lit > 0 ? color : BOARD.pin,
                            opacity: lit > 0 ? 0.4 + lit * 0.6 : 1,
                          }}
                        />
                      </div>
                      <div
                        className="relative flex items-center px-1"
                        style={{ gridColumn: 2, gridRow: first + i }}
                      >
                        <span
                          aria-hidden
                          className="flex-1 h-[2.5px] rounded"
                          style={{ background: color, opacity: 0.3 + lit * 0.7 }}
                        />
                        <span
                          data-reading
                          className="absolute inset-x-0 -top-0.5 text-center font-mono text-[10px] leading-none text-[var(--text2)]"
                        >
                          {reading(pins, wire, t)}
                        </span>
                      </div>
                    </Fragment>
                  );
                })}
                <div
                  data-part={group.part}
                  className="flex items-center gap-1 rounded-[var(--radius-sm)] min-w-0 overflow-hidden"
                  style={{
                    gridColumn: 3,
                    gridRow: `${first} / span ${group.wires.length}`,
                    border: `1.5px solid ${color}`,
                    background: `color-mix(in srgb, ${color} 14%, transparent)`,
                  }}
                >
                  <div className="flex flex-col shrink-0">
                    {group.wires.map((wire) => (
                      <span
                        key={wire.pin}
                        aria-hidden
                        className="flex items-center px-2 font-mono font-semibold"
                        style={{ height: ROW - 3 / group.wires.length, color }}
                      >
                        {wire.label}
                      </span>
                    ))}
                  </div>
                  <span className="flex flex-col justify-center min-w-0 flex-1 leading-tight text-[var(--text)]">
                    <span className="truncate">{t(`embeddedBlocks.parts.${group.part}`)}</span>
                    <PartState part={group.part} pins={pins} color={color} frame={frame} />
                  </span>
                  {group.part === 'button' && (
                    <PushButton pressed={frame?.pressed ?? false} color={color} onPress={onPress} />
                  )}
                </div>
              </Fragment>
            );
          })}
        </div>
      )}
    </figure>
  );
}
