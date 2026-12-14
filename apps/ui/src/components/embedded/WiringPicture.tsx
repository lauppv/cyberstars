import { Fragment, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { byPart, type WiringLine } from './parseWiring';
import { BOARD, PART_COLOR } from './look';

// An embedded lesson's ```wiring fence: the board with only the pins the
// lesson talks about, a wire from each to its part, the arrow showing the
// way the signal goes, and each part in its colour with its pins' names.
// A grid, so a part's name wraps on a phone and the rows stay level.

const ROW = 36;
const GAP = 8;

// What the picture says, for a screen reader and the static page: "Pin 9 → TRIG (distance sensor)"
export function wireInWords(wire: WiringLine, t: (key: string, values?: object) => string): string {
  return t(`embeddedBlocks.wire.${wire.direction}`, {
    pin: wire.name,
    label: wire.label,
    part: t(`embeddedBlocks.parts.${wire.part}`),
  });
}

function Arrowhead({ side, color }: { side: 'left' | 'right'; color: string }) {
  return (
    <svg width="8" height="10" viewBox="0 0 8 10" className="shrink-0" aria-hidden>
      <path d={side === 'right' ? 'M0 0 L8 5 L0 10 Z' : 'M8 0 L0 5 L8 10 Z'} fill={color} />
    </svg>
  );
}

export function WiringPicture({ wires }: { wires: WiringLine[] }) {
  const { t } = useTranslation();
  const groups = byPart(wires);

  // Row 1 is the board's name, then a row per wire with a gap between parts, then the board's edge
  const rows: string[] = ['24px'];
  const placed: { group: (typeof groups)[number]; first: number }[] = [];
  groups.forEach((group, i) => {
    if (i) rows.push(`${GAP}px`);
    placed.push({ group, first: rows.length + 1 });
    for (let w = 0; w < group.wires.length; w++) rows.push(`${ROW}px`);
  });
  rows.push(`${GAP}px`);

  const board: CSSProperties = { background: BOARD.fill, gridColumn: 1 };

  return (
    <figure className="my-4 panel rounded p-3 flex flex-col gap-2 font-sans whitespace-normal m-0">
      <figcaption className="section-label">{t('embeddedBlocks.wiringTitle')}</figcaption>
      <ul className="sr-only">
        {wires.map((wire) => (
          <li key={wire.pin}>{wireInWords(wire, t)}</li>
        ))}
      </ul>
      <div
        aria-hidden
        data-wiring
        className="grid text-[13px] max-w-[560px]"
        style={{
          gridTemplateColumns: '92px minmax(32px, 1fr) minmax(0, 1.6fr)',
          gridTemplateRows: rows.join(' '),
        }}
      >
        {/* The board: one column of cells in its colour, framed as one piece */}
        <div
          style={{
            ...board,
            gridRow: `1 / ${rows.length + 1}`,
            border: `1.5px solid ${BOARD.stroke}`,
            borderRadius: 8,
          }}
        />
        <div
          className="text-[11px] font-semibold px-2 pt-1 truncate"
          style={{ gridColumn: 1, gridRow: 1, color: BOARD.text }}
        >
          {t('embeddedBlocks.board')}
        </div>
        {placed.map(({ group, first }) => {
          const color = PART_COLOR[group.part];
          return (
            <Fragment key={group.part}>
              {group.wires.map((wire, i) => (
                <Fragment key={wire.pin}>
                  <div
                    data-pin={wire.name}
                    className="flex items-center justify-end gap-1.5 pr-1 font-mono font-semibold"
                    style={{ gridColumn: 1, gridRow: first + i, color: BOARD.text }}
                  >
                    {wire.name}
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-[2px]"
                      style={{ background: BOARD.pin }}
                    />
                  </div>
                  <div
                    data-wire={wire.direction}
                    className="flex items-center"
                    style={{ gridColumn: 2, gridRow: first + i }}
                  >
                    {wire.direction !== 'out' && <Arrowhead side="left" color={color} />}
                    <span className="flex-1 h-[2.5px] rounded" style={{ background: color }} />
                    {wire.direction !== 'in' && <Arrowhead side="right" color={color} />}
                  </div>
                </Fragment>
              ))}
              <div
                data-part={group.part}
                className="flex items-stretch rounded-[var(--radius-sm)] min-w-0"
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
                      className="flex items-center px-2 font-mono font-semibold"
                      style={{ height: ROW - 3 / group.wires.length, color }}
                    >
                      {wire.label}
                    </span>
                  ))}
                </div>
                <span className="flex items-center min-w-0 pr-2 leading-tight text-[var(--text)]">
                  {t(`embeddedBlocks.parts.${group.part}`)}
                </span>
              </div>
            </Fragment>
          );
        })}
      </div>
    </figure>
  );
}
