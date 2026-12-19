import { useTranslation } from 'react-i18next';
import { BOARD, PART_COLOR } from './look';

// An embedded lesson's ```chip fence: the rover's chip seen from above, a
// black body with its 28 metal legs (pins), 14 along each long edge, the
// notch that marks pin 1's end, and the leg wired to the lamp (the Arduino's
// pin 13, the chip's 19th leg) in the LED's colour. It has nothing to read,
// so the fence is empty.

const LEGS = 14;
const LEFT = 30;
const WIDTH = 300;
const TOP = 45;
const HEIGHT = 60;
const LEG_W = 9;
const LEG_H = 12;
const PITCH = WIDTH / LEGS;
// With the notch on the left, legs 1-14 run left to right along the bottom
// and 15-28 right to left along the top, so leg 19 is the top row's tenth
const LAMP_LEG = 28 - 19;
// A black body, its edge lighter so it stands out from the dark page
const BODY = '#15171b';
const EDGE = '#4b5563';

export function ChipPicture() {
  const { t } = useTranslation();
  const legX = (i: number) => LEFT + PITCH * (i + 0.5) - LEG_W / 2;

  return (
    <figure className="my-4 panel rounded p-3 flex flex-col gap-2 font-sans whitespace-normal m-0">
      <figcaption className="section-label">{t('embeddedBlocks.chipTitle')}</figcaption>
      <p className="sr-only">{t('embeddedBlocks.chipInWords')}</p>
      <svg aria-hidden data-chip viewBox="0 0 360 140" className="w-full max-w-[420px]">
        {Array.from({ length: LEGS }, (_, i) => (
          <rect
            key={`bottom-${i}`}
            x={legX(i)}
            y={TOP + HEIGHT}
            width={LEG_W}
            height={LEG_H}
            rx={1.5}
            fill={BOARD.pin}
          />
        ))}
        {Array.from({ length: LEGS }, (_, i) => (
          <rect
            key={`top-${i}`}
            data-lamp-leg={i === LAMP_LEG || undefined}
            x={legX(i)}
            y={TOP - LEG_H}
            width={LEG_W}
            height={LEG_H}
            rx={1.5}
            fill={i === LAMP_LEG ? PART_COLOR.led : BOARD.pin}
          />
        ))}
        <rect
          x={LEFT}
          y={TOP}
          width={WIDTH}
          height={HEIGHT}
          rx={4}
          fill={BODY}
          stroke={EDGE}
          strokeWidth={1.5}
        />
        {/* The notch at pin 1's end, and the dot by pin 1 */}
        <path d={`M${LEFT} ${TOP + HEIGHT / 2 - 9} a9 9 0 0 1 0 18`} fill={EDGE} />
        <circle cx={LEFT + 12} cy={TOP + HEIGHT - 11} r={4} fill={EDGE} />
        <text
          x={LEFT + WIDTH / 2}
          y={TOP + HEIGHT / 2 + 5}
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize={14}
          fill="#8b939e"
        >
          ATmega328P
        </text>
        <text
          x={legX(LAMP_LEG) + LEG_W / 2}
          y={TOP - LEG_H - 7}
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize={13}
          fontWeight={700}
          fill={PART_COLOR.led}
        >
          13
        </text>
      </svg>
    </figure>
  );
}
