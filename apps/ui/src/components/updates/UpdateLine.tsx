import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Megaphone } from 'lucide-react';
import { getUpdates } from '../../services/updatesService';
import type { UpdateDTO } from '@cyberstars/shared/updates';
import { UpdateModal } from './UpdatesCarousel';

// The dashboard's newest update as one line, its title after a megaphone; a
// click opens the update in a window in the middle of the screen. Nothing
// shows while it loads, when there is none or when it can't be loaded.
export function UpdateLine() {
  const { i18n } = useTranslation();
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
      <button
        onClick={() => setOpen(true)}
        className="group w-full flex items-center gap-3 p-0 bg-transparent border-none text-left text-[var(--text)] cursor-pointer"
      >
        <Megaphone size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="text-[15px] font-medium truncate group-hover:text-[var(--accent-light)] transition-colors">
          {update.title[lang]}
        </span>
      </button>
      {open && <UpdateModal update={update} lang={lang} onClose={() => setOpen(false)} />}
    </>
  );
}
