import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EMOJIS } from '../ui/emojiPalette';
import { placeMenu, seenBounds, type Place } from './menuPlacement';

// A "⋮" trigger opening a per-message menu: react (emoji grid) plus
// edit/delete for the owner, or report for a message received. With a mouse it
// shows while the message is hovered or the menu is in focus or open; on a touch
// screen it always shows, since nothing can hover there to bring it up.
export function MessageActions({
  align,
  canModify,
  onReact,
  onEdit,
  onDelete,
  onReport,
}: {
  align: 'left' | 'right';
  canModify: boolean;
  onReact: (emoji: string) => void;
  onEdit: () => void;
  onDelete: () => void;
  onReport: () => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<Place>({ up: false, shift: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Measured before the menu is painted, so it never shows in the wrong place
  // first; again when the window changes size
  useLayoutEffect(() => {
    if (!open) return;
    const measure = (reveal: boolean) => {
      const root = rootRef.current;
      const menu = menuRef.current;
      if (!root || !menu) return;
      const next = placeMenu(
        root.getBoundingClientRect(),
        { width: menu.offsetWidth, height: menu.offsetHeight },
        seenBounds(root),
        align,
      );
      setPlace((p) => (p.up === next.up && p.shift === next.shift ? p : next));
      if (reveal && !next.fits) {
        // Once it stands below; in the frame after this layout
        requestAnimationFrame(() => menuRef.current?.scrollIntoView?.({ block: 'nearest' }));
      }
    };
    measure(true);
    const onResize = () => measure(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open, align]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative flex-shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t('messages.actions')}
        aria-haspopup="menu"
        aria-expanded={open}
        className="w-6 h-6 flex items-center justify-center rounded-full text-[13px] leading-none text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--accent)]/15 transition cursor-pointer bg-transparent border-none pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100 aria-expanded:opacity-100"
      >
        ⋮
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          style={place.shift ? { transform: `translateX(${place.shift}px)` } : undefined}
          className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} ${place.up ? 'bottom-full mb-1' : 'top-full mt-1'} z-20 w-[224px] p-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--popover)] shadow-lg`}
        >
          <div className="grid grid-cols-8 gap-0.5">
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  onReact(emoji);
                  setOpen(false);
                }}
                className="w-6 h-6 flex items-center justify-center text-[16px] rounded hover:bg-[var(--accent)]/20 transition cursor-pointer"
              >
                {emoji}
              </button>
            ))}
          </div>
          {!canModify && (
            <div className="mt-1 pt-1 border-t border-[var(--border)] flex flex-col">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onReport();
                  setOpen(false);
                }}
                className="text-left px-2 py-1.5 rounded text-[12px] text-[var(--error)] hover:bg-[var(--error)]/10 transition cursor-pointer bg-transparent border-none"
              >
                {t('report.report')}
              </button>
            </div>
          )}
          {canModify && (
            <div className="mt-1 pt-1 border-t border-[var(--border)] flex flex-col">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onEdit();
                  setOpen(false);
                }}
                className="text-left px-2 py-1.5 rounded text-[12px] text-[var(--text)] hover:bg-[var(--accent)]/15 transition cursor-pointer bg-transparent border-none"
              >
                {t('messages.edit')}
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onDelete();
                  setOpen(false);
                }}
                className="text-left px-2 py-1.5 rounded text-[12px] text-[var(--error)] hover:bg-[var(--error)]/10 transition cursor-pointer bg-transparent border-none"
              >
                {t('messages.delete')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
