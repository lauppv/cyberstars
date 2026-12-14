import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import type { Frame } from '@cyberstars/embedded-sim/live';
import type { Device } from '@cyberstars/embedded-sim/scenario';
import { PIN } from '@cyberstars/embedded-sim/wiring';
import { byPart, type WiringLine } from './parseWiring';
import { wiresOf } from './deviceWires';
import { BOARD, PART_COLOR } from './look';

// An embedded lesson's board as the run drives it (#753): the pins the
// lesson's world wires, each with a wire to its part, drawn as the lesson's
// ```wiring pictures are, in the same colours. A pin that is high lights up
// with its wire, a pin under PWM shows its duty, the LED glows as brightly as
// its pin is high, and a motor says its speed and way. Before a run, or with
// no frame yet, every pin is low.

const ROW = 36;
const GAP = 8;
/** A frame's duty between these reads as PWM, a share; outside them as a level */
const PWM_LOW = 0.02;
const PWM_HIGH = 0.98;

/** What the board shows of the pins: the run's frame, or every pin low */
interface PinsNow {
  level: (pin: number) => 0 | 1;
  duty: (pin: number) => number;
}

function pinsOf(frame: Frame | null): PinsNow {
  return {
    level: (pin) => frame?.levels[pin] ?? 0,
    duty: (pin) => frame?.duty[pin] ?? 0,
  };
}

const isPwm = (duty: number) => duty > PWM_LOW && duty < PWM_HIGH;

/** A pin's reading in a few characters: HIGH, LOW, or its duty under PWM */
function reading(pins: PinsNow, pin: number): string {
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

function PartState({
  part,
  pins,
  color,
}: {
  part: WiringLine['part'];
  pins: PinsNow;
  color: string;
}) {
  const { t } = useTranslation();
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

export function LiveBoard({ devices, frame }: { devices: readonly Device[]; frame: Frame | null }) {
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
                          {reading(pins, wire.pin)}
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
                    <PartState part={group.part} pins={pins} color={color} />
                  </span>
                </div>
              </Fragment>
            );
          })}
        </div>
      )}
    </figure>
  );
}
