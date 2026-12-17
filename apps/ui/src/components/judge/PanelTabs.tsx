import type { HTMLAttributes, ReactNode } from 'react';

export interface PanelTab<K extends string> {
  key: K;
  label: string;
}

interface PanelTabsProps<K extends string> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onSelect'
> {
  tabs: PanelTab<K>[];
  active: K;
  onSelect: (key: K) => void;
  // Stretch the tabs across the bar (the phone switcher) instead of packing
  // them at the start (the lesson panel's own bar).
  fill?: boolean;
  // Something on the bar before the tabs, outside the tab list (dev mode's
  // sidebar button)
  lead?: ReactNode;
  // Something on the bar right after the tabs, outside the tab list (the
  // set's contents button)
  after?: ReactNode;
  // Something on the bar after the tabs, at its far end (the tour's skip
  // button)
  trail?: ReactNode;
}

export function PanelTabs<K extends string>({
  tabs,
  active,
  onSelect,
  fill = false,
  lead,
  after,
  trail,
  className = '',
  ...rest
}: PanelTabsProps<K>) {
  const list = (
    <div
      role="tablist"
      className={
        lead || after || trail
          ? `flex ${fill ? 'flex-1' : ''}`
          : `flex border-b border-[var(--border)] ${className}`
      }
      {...rest}
    >
      {tabs.map((tab) => {
        const selected = tab.key === active;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(tab.key)}
            className={`${fill ? 'flex-1 py-3' : 'px-4 py-2.5'} text-[13px] font-semibold transition cursor-pointer bg-transparent border-b-2 -mb-px ${
              selected
                ? 'text-[var(--accent)] border-[var(--accent)]'
                : 'text-[var(--text3)] border-transparent hover:text-[var(--text2)]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
  if (!lead && !after && !trail) return list;
  return (
    <div className={`flex gap-1 border-b border-[var(--border)] ${className}`}>
      {lead && <div className="shrink-0 flex items-center">{lead}</div>}
      {list}
      {after && <div className="shrink-0 flex items-center pr-2">{after}</div>}
      {trail && <div className="shrink-0 flex items-center pr-2">{trail}</div>}
    </div>
  );
}
