import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tag } from 'lucide-react';
import type { GitCommit, GitLabel } from '@cyberstars/shared/terminal';
import {
  MORE_WIDTH,
  branchColour,
  chipWidthOf,
  colourName,
  commitOwners,
  fitting,
  layoutGraph,
  type LanePoint,
} from './graphLayout';
import { uniqueKeys } from './uniqueKey';

// One repository's commits as dots joined by lines, newest on top, each with
// its labels, short id and first line. Commits and labels are keyed by what
// they are, so after a command a commit that moved slides to its row and a
// label to its commit (`.git-move`), and a new one fades in (`.git-new`).
// Everything here comes from the student's repository, so it is only ever
// text in an element.

interface Props {
  commits: GitCommit[];
  labels: GitLabel[];
  head?: { branch?: string; commit?: string };
  // The remote's smaller picture
  compact?: boolean;
  // A guess's picture (#702), in a lesson's narrow column: a commit's
  // subject on one line and its chips, each as wide as its name, on the next,
  // without the short ids, which a drawn picture doesn't have
  picture?: boolean;
}

// A row's labels past these many fold into a +N
const SHOWN_LABELS = 3;

export function CommitGraph({ commits, labels, head, compact, picture }: Props) {
  const { t } = useTranslation();
  const row = picture ? 40 : compact ? 22 : 26;
  const lane = compact ? 12 : 14;
  const chip = compact ? 64 : 80;
  const headChip = 52;
  const gap = 4;

  // A picture's width, so its chips that don't fit fold into a +N
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxWidth, setBoxWidth] = useState(Infinity);
  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!picture || !el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setBoxWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [picture]);

  const headBranch = head?.branch;
  const headCommit = head?.commit;
  const layout = useMemo(() => layoutGraph(commits), [commits]);
  const owners = useMemo(
    () => commitOwners(commits, labels, headBranch),
    [commits, labels, headBranch],
  );

  const x = (l: number) => 8 + l * lane;
  const y = (r: number) => r * row + row / 2;
  const graphWidth = x(Math.max(layout.width, 1) - 1) + 10;
  const colourOf = (id: string) => {
    const owner = owners.get(id);
    return owner === undefined ? 'var(--text3)' : branchColour(owner);
  };

  // Each commit's chips in order: HEAD first, its branch next, then branches,
  // remote branches and tags; what doesn't fit folds into the last
  const rowOf = useMemo(() => new Map(commits.map((c, i) => [c.id, i])), [commits]);
  const chips = useMemo(() => {
    const byCommit = new Map<string, GitLabel[]>();
    const order = { branch: 0, remote: 1, tag: 2 };
    for (const label of labels) {
      if (!rowOf.has(label.commit)) continue;
      byCommit.set(label.commit, [...(byCommit.get(label.commit) ?? []), label]);
    }
    const placed: {
      key: string;
      commit: string;
      left: number;
      width: number;
      label?: GitLabel;
      head?: boolean;
      more?: GitLabel[];
    }[] = [];
    let widest = 0;
    const keyOf = uniqueKeys();
    // HEAD's commit can be past the commits drawn (an old one checked out)
    const headShown = headCommit && rowOf.has(headCommit) ? [headCommit] : [];
    const commitsWithChips = new Set([...byCommit.keys(), ...headShown]);
    for (const commit of commitsWithChips) {
      const own = (byCommit.get(commit) ?? []).sort(
        (a, b) =>
          Number(b.kind === 'branch' && b.name === headBranch) -
            Number(a.kind === 'branch' && a.name === headBranch) || order[a.kind] - order[b.kind],
      );
      let left = 0;
      if (headCommit === commit) {
        placed.push({ key: 'HEAD', commit, left, width: headChip, head: true });
        left += headChip + gap;
      }
      const shown = picture
        ? fitting(own, boxWidth - graphWidth - 6 - left, gap)
        : own.length > SHOWN_LABELS
          ? own.slice(0, SHOWN_LABELS - 1)
          : own;
      for (const label of shown) {
        const width = picture ? chipWidthOf(label) : chip;
        placed.push({
          key: keyOf(`${label.kind}:${label.name}`),
          commit,
          left,
          width,
          label,
        });
        left += width + gap;
      }
      if (shown.length < own.length) {
        placed.push({
          key: `more:${commit}`,
          commit,
          left,
          width: MORE_WIDTH,
          more: own.slice(shown.length),
        });
        left += MORE_WIDTH + gap;
      }
      widest = Math.max(widest, left);
    }
    return { placed, widest };
  }, [labels, headCommit, headBranch, rowOf, chip, picture, boxWidth, graphWidth]);

  const textLeft = graphWidth + 6 + (picture ? 0 : chips.widest);
  // A chip's top: in its row's middle, or a picture's second line
  const chipTop = (r: number) => (picture ? r * row + row / 2 : r * row + (row - 18) / 2);
  const edgesKey = useMemo(() => hashOf(commits.map((c) => c.id).join()), [commits]);

  return (
    <div
      ref={boxRef}
      className={`relative ${compact ? 'text-[11px]' : 'text-[12px]'}`}
      style={{ height: commits.length * row }}
    >
      <svg
        aria-hidden
        data-mark="graph"
        className="absolute left-0 top-0 overflow-visible"
        width={graphWidth}
        height={commits.length * row}
      >
        <g key={edgesKey} className="git-new">
          {layout.edges.map((edge) => (
            <path
              key={edge.key}
              d={pathOf(edge.points, x, y)}
              fill="none"
              stroke={colourOf(edge.colourOf)}
              strokeWidth={2}
              strokeOpacity={edge.open ? 0.35 : 0.85}
              strokeDasharray={edge.open ? '3 3' : undefined}
            />
          ))}
        </g>
        {commits.map((commit, i) => (
          <g
            key={commit.id}
            className="git-move git-new"
            style={{ transform: `translate(${x(layout.lanes[i])}px, ${y(i)}px)` }}
          >
            {headCommit === commit.id && (
              <circle r={compact ? 6.5 : 8} fill="none" stroke="var(--text)" strokeWidth={1.5} />
            )}
            <circle
              r={compact ? 3.5 : 4.5}
              fill={colourOf(commit.id)}
              stroke="var(--panel-bg)"
              strokeWidth={1.5}
            />
          </g>
        ))}
      </svg>

      {chips.placed.map((c) => {
        const r = rowOf.get(c.commit)!;
        const style = {
          transform: `translate(${graphWidth + 6 + c.left}px, ${chipTop(r)}px)`,
          width: c.width,
        };
        if (c.head) {
          const detached = !headBranch;
          return (
            <span
              key={c.key}
              data-mark="head"
              title={detached ? t('gitRepo.detached') : undefined}
              className={`git-move git-new absolute left-0 top-0 h-[18px] px-1.5 rounded-[var(--radius-sm)] text-[10.5px] font-bold leading-[18px] text-center ${
                detached ? 'bg-[var(--warning)] text-black' : 'bg-[var(--text)] text-[var(--bg)]'
              }`}
              style={style}
            >
              {detached ? 'HEAD' : 'HEAD →'}
            </span>
          );
        }
        if (c.more) {
          return (
            <span
              key={c.key}
              title={c.more.map((l) => l.name).join(', ')}
              className="git-move git-new absolute left-0 top-0 h-[18px] rounded-[var(--radius-sm)] border border-[var(--border)] text-[10.5px] leading-[16px] text-center text-[var(--text2)]"
              style={style}
            >
              +{c.more.length}
            </span>
          );
        }
        const label = c.label!;
        const colour = branchColour(colourName(label));
        const isHeadBranch = label.kind === 'branch' && label.name === headBranch;
        return (
          <span
            key={c.key}
            data-mark={isHeadBranch ? 'branch' : undefined}
            title={label.name}
            className={`git-move git-new absolute left-0 top-0 h-[18px] px-1.5 rounded-[var(--radius-sm)] text-[10.5px] leading-[16px] truncate flex items-center gap-1 ${
              isHeadBranch ? 'font-bold' : 'font-semibold'
            }`}
            style={{
              ...style,
              color: colour,
              border: `1px ${label.kind === 'remote' ? 'dashed' : 'solid'} ${colour}`,
              background: label.kind === 'branch' ? `${colour}26` : 'transparent',
            }}
          >
            {label.kind === 'tag' && <Tag size={10} strokeWidth={2} className="shrink-0" />}
            <span className="truncate">{label.name}</span>
          </span>
        );
      })}

      {commits.map((commit, i) => (
        <div
          key={commit.id}
          className="git-move git-new absolute top-0 right-0 flex items-center gap-2 whitespace-nowrap overflow-hidden"
          style={{
            left: textLeft,
            height: picture ? row / 2 : row,
            transform: `translateY(${i * row}px)`,
          }}
        >
          {!picture && (
            <span
              className="font-mono text-[var(--text3)] shrink-0"
              data-mark={i === 0 ? 'id' : undefined}
            >
              {commit.id.slice(0, 7)}
            </span>
          )}
          <span
            className="truncate text-[var(--text)]"
            title={commit.subject}
            data-mark={i === 0 ? 'message' : undefined}
          >
            {commit.subject}
          </span>
          <span className="sr-only">
            {labels
              .filter((l) => l.commit === commit.id)
              .map((l) => l.name)
              .concat(headCommit === commit.id ? ['HEAD'] : [])
              .join(', ')}
          </span>
        </div>
      ))}
    </div>
  );
}

// A line through the points, each bend a curve that leaves and arrives upright
function pathOf(points: LanePoint[], x: (l: number) => number, y: (r: number) => number): string {
  let d = `M ${x(points[0][0])} ${y(points[0][1])}`;
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = [x(points[i - 1][0]), y(points[i - 1][1])];
    const [x2, y2] = [x(points[i][0]), y(points[i][1])];
    if (x1 === x2) d += ` L ${x2} ${y2}`;
    else {
      const mid = (y1 + y2) / 2;
      d += ` C ${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
    }
  }
  return d;
}

function hashOf(text: string): string {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0;
  return String(hash);
}
