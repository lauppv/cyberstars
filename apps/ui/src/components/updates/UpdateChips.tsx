import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { NEW_TONE } from '../../constants/newMarks';
import { recentUpdates, type Update } from '../../constants/updates';

// The dashboard's updates: what's new in the last 7 days, a chip each, newest
// first, with New before its title. A click opens it in a window in the middle
// of the screen. With none recent there is nothing to show.
export function UpdateChips() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  const [updates] = useState(() => recentUpdates());
  const [open, setOpen] = useState<Update | null>(null);
  if (updates.length === 0) return null;

  return (
    <>
      {/* Its chips stand in the row the dashboard puts them in */}
      <div role="group" aria-label={t('home.updates.title')} className="contents">
        {updates.map((u) => (
          <button
            key={u.date + u.title.en}
            onClick={() => setOpen(u)}
            className="glass glass-link glass-chip"
          >
            <span className={`text-[10px] font-bold px-1.5 py-px rounded ${NEW_TONE}`}>
              {t('common.new')}
            </span>
            <span className="truncate">{u.title[lang]}</span>
          </button>
        ))}
      </div>
      {open && <UpdateModal update={open} lang={lang} onClose={() => setOpen(null)} />}
    </>
  );
}

function UpdateModal({
  update,
  lang,
  onClose,
}: {
  update: Update;
  lang: 'en' | 'ro';
  onClose: () => void;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // A portal, so the sticky topbar's stacking can't keep it under the page
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overlay"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-title"
        className="w-full max-w-[520px] max-h-[85vh] flex flex-col bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius-lg)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[var(--border)]">
          <UpdateMark update={update} />
          <div className="min-w-0 flex-1">
            <div id="update-title" className="text-base font-bold">
              {update.title[lang]}
            </div>
            <div className="text-[12px] text-[var(--text3)]">{dayLabel(update.date, lang)}</div>
          </div>
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            className="w-8 h-8 flex-shrink-0 rounded-full border border-[var(--border)] bg-transparent text-[var(--text3)] text-base flex items-center justify-center cursor-pointer hover:text-[var(--text)] hover:border-[var(--text3)] transition"
          >
            ×
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto px-6 py-5 flex flex-col gap-3">
          {update.text[lang].split('\n\n').map((para, i) => (
            <p key={i} className="m-0 text-[14px] leading-relaxed text-[var(--text)]">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}

// The update's icon on a tile of its colour
function UpdateMark({ update }: { update: Update }) {
  const Icon = update.icon;
  return (
    <span
      aria-hidden="true"
      className="w-10 h-10 rounded-[var(--radius)] flex-shrink-0 flex items-center justify-center"
      style={{ background: `${update.color}26`, color: update.color }}
    >
      <Icon size={20} strokeWidth={1.75} />
    </span>
  );
}

// 8 Dec / 8 dec., in the page's language
function dayLabel(date: string, lang: 'en' | 'ro'): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'ro' ? 'ro-RO' : 'en-GB', {
    day: 'numeric',
    month: 'short',
  });
}
