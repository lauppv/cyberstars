import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Funnel } from 'lucide-react';

// The funnel button and its menu of topics: the icon alone on All, the topic's
// name beside it once one is chosen, so the button shows a filter is on. The
// menu opens on a click, Enter, Space or the arrow keys, moves with the arrows,
// Home and End, and closes on a pick, Escape, Tab or a click outside it.
export function AlmanacTopicFilter({
  topics,
  value,
  onChange,
  focusOnMount = false,
}: {
  topics: readonly string[];
  value: string;
  onChange: (topic: string) => void;
  // The button takes the focus when it shows: after a pick that moved it
  focusOnMount?: boolean;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Where the focus goes once the menu shows: the chosen topic, the first or the last
  const [focusOnOpen, setFocusOnOpen] = useState(0);

  useEffect(() => {
    if (focusOnMount) buttonRef.current?.focus();
    // Only when it first shows
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[focusOnOpen]?.focus();
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open, focusOnOpen]);

  const label = t(`almanac.categories.${value}`);
  const filtered = value !== 'all';
  const chosen = Math.max(0, topics.indexOf(value));

  const openAt = (index: number) => {
    setFocusOnOpen(index);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openAt(e.key === 'ArrowDown' ? chosen : topics.length - 1);
    }
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = itemRefs.current.findIndex((item) => item === document.activeElement);
    const move = (index: number) => {
      e.preventDefault();
      itemRefs.current[(index + topics.length) % topics.length]?.focus();
    };
    if (e.key === 'ArrowDown') move(current + 1);
    else if (e.key === 'ArrowUp') move(current - 1);
    else if (e.key === 'Home') move(0);
    else if (e.key === 'End') move(topics.length - 1);
    else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div className="topic-filter" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={'topic-filter-btn' + (filtered ? ' active' : '')}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={filtered ? t('almanac.filterOn', { topic: label }) : t('almanac.filter')}
        title={t('almanac.filter')}
        onClick={() => (open ? setOpen(false) : openAt(chosen))}
        onKeyDown={onButtonKey}
      >
        <Funnel size={15} strokeWidth={1.75} aria-hidden="true" />
        {filtered && <span>{label}</span>}
      </button>
      {open && (
        <div
          role="menu"
          aria-label={t('almanac.filter')}
          className="topic-filter-menu"
          onKeyDown={onMenuKey}
        >
          {topics.map((topic, i) => (
            <button
              key={topic}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={topic === value}
              tabIndex={-1}
              className="topic-filter-item"
              onClick={() => {
                onChange(topic);
                close();
              }}
            >
              <span>{t(`almanac.categories.${topic}`)}</span>
              {topic === value && <Check size={14} strokeWidth={2} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
