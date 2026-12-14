import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GitBranch } from 'lucide-react';
import { RepoBody } from './RepoPanel';
import type { Panel } from './parsePanel';

// A lesson's drawn Repository panel (```panel): the panel the terminal has,
// drawn with the lesson's repository, and over it a frame of its own colour
// round each part the lesson explains, numbered, as if drawn on a picture of
// it, with each part's words under it in the same colour. The parts are
// found by their `data-mark` (RepoPanel, CommitGraph) and measured again when
// the panel's size changes.

const MARK_COLOURS = [
  '#F59E0B',
  '#38BDF8',
  '#F472B6',
  '#4ADE80',
  '#A78BFA',
  '#FB923C',
  '#2DD4BF',
  '#F87171',
];

// A frame round a part: its box with a little room on each side
interface Frame {
  x: number;
  y: number;
  width: number;
  height: number;
}

const FRAME_ROOM = 4;

// A part framed with others: the frame goes round all of them
const SPANS: Record<string, string[]> = { work: ['changed', 'staged'] };

export function PanelPicture({ panel }: { panel: Panel }) {
  const { t } = useTranslation();
  const boxRef = useRef<HTMLDivElement>(null);
  const [frames, setFrames] = useState<(Frame | null)[]>([]);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const at = box.getBoundingClientRect();
      setSize({ width: at.width, height: at.height });
      setFrames(
        panel.marks.map(({ part }) => {
          const rects = (SPANS[part] ?? [part])
            .map((name) => box.querySelector(`[data-mark="${name}"]`)?.getBoundingClientRect())
            .filter((r): r is DOMRect => !!r && (r.width > 0 || r.height > 0));
          if (!rects.length) return null;
          const left = Math.min(...rects.map((r) => r.left));
          const top = Math.min(...rects.map((r) => r.top));
          const right = Math.max(...rects.map((r) => r.right));
          const bottom = Math.max(...rects.map((r) => r.bottom));
          return {
            x: left - at.left - FRAME_ROOM,
            y: top - at.top - FRAME_ROOM,
            width: right - left + 2 * FRAME_ROOM,
            height: bottom - top + 2 * FRAME_ROOM,
          };
        }),
      );
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [panel]);

  const { repo } = panel;
  return (
    <figure
      aria-label={t('gitPanel.region')}
      className="my-5 lesson-embed flex flex-col gap-4"
      style={{ margin: '1.25rem 0' }}
    >
      <div
        ref={boxRef}
        aria-hidden
        className="relative panel rounded-[var(--radius)] bg-[rgba(13,17,23,0.3)] px-5 py-4"
      >
        <div
          data-mark="title"
          className="inline-flex items-center gap-2 mb-3 text-[12px] font-semibold text-[var(--text2)]"
        >
          <GitBranch size={14} strokeWidth={1.75} className="text-[var(--text3)]" />
          {t('gitRepo.title')}
          {repo.head.branch && (
            <span className="font-mono font-normal text-[var(--text3)]">{repo.head.branch}</span>
          )}
        </div>
        <RepoBody repo={repo} />
        <svg
          className="absolute inset-0 pointer-events-none overflow-visible"
          width={size.width}
          height={size.height}
        >
          {frames.map((frame, i) => {
            if (!frame) return null;
            const colour = MARK_COLOURS[i % MARK_COLOURS.length];
            // The number sits on the frame's top right corner
            const bx = frame.x + frame.width;
            const by = frame.y;
            return (
              <g key={panel.marks[i].part}>
                <rect
                  x={frame.x}
                  y={frame.y}
                  width={frame.width}
                  height={frame.height}
                  rx={6}
                  fill="none"
                  stroke={colour}
                  strokeWidth={2}
                />
                <circle cx={bx} cy={by} r={9} fill={colour} />
                <text
                  x={bx}
                  y={by}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={11}
                  fontWeight={700}
                  fill="#0b0f16"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ol className="flex flex-col gap-2.5">
        {panel.marks.map((mark, i) => {
          const colour = MARK_COLOURS[i % MARK_COLOURS.length];
          return (
            <li key={mark.part} className="flex items-start gap-3 text-[14px] leading-[1.6]">
              <span
                className="shrink-0 mt-[2px] w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center text-[#0b0f16]"
                style={{ background: colour }}
              >
                <span className="sr-only">{t('gitPanel.part', { n: i + 1 })}</span>
                <span aria-hidden>{i + 1}</span>
              </span>
              <span style={{ color: colour }}>
                <Words text={mark.text} />
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

// A mark's words, with `code` and **bold** as the lesson writes them
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/).map((piece, i) => {
        if (/^`[^`]+`$/.test(piece)) {
          return (
            <code key={i} className="font-mono text-[13px] px-1 rounded bg-[var(--surface2)]">
              {piece.slice(1, -1)}
            </code>
          );
        }
        if (/^\*\*[^*]+\*\*$/.test(piece)) {
          return (
            <strong key={i} className="font-semibold">
              {piece.slice(2, -2)}
            </strong>
          );
        }
        return piece;
      })}
    </>
  );
}
