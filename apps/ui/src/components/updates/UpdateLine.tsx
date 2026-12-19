import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getUpdates } from '../../services/updatesService';
import type { UpdateDTO } from '@cyberstars/shared/updates';
import { UpdateModal } from './UpdatesCarousel';

// The dashboard's newest update as a line of its today part, `new` before its
// title, drawn with the `className` its other lines have; a click opens the
// update in a window in the middle of the screen. Nothing shows while it
// loads, when there is none or when it can't be loaded.
export function UpdateLine({ className }: { className: string }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  const [update, setUpdate] = useState<UpdateDTO | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let left = false;
    getUpdates()
      .then((list) => !left && setUpdate(list[0] ?? null))
      .catch(() => {});
    return () => {
      left = true;
    };
  }, []);

  if (!update) return null;
  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>
        <span className="font-mono text-[13px] text-[var(--accent)]">{t('home.updates.new')}</span>
        <span className="text-[16px] font-medium truncate group-hover:text-[var(--accent-light)] transition-colors">
          {update.title[lang]}
        </span>
      </button>
      {open && <UpdateModal update={update} lang={lang} onClose={() => setOpen(false)} />}
    </>
  );
}
