import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { checkMaintenance, useMaintenance } from '../../hooks/useMaintenance';
import { BilingualNotice } from './BilingualNotice';

const ASK_EVERY_MS = 3000;

// Kept here and not in the locales: a page loads one language's texts, and in the
// middle of a deploy it may not be able to fetch the other's
const TEXTS = {
  en: {
    title: "We're applying an update",
    body: 'CyberStars is updating right now. It takes 1-3 minutes. Your work stays on this page, and this screen goes away by itself when everything is ready.',
  },
  ro: {
    title: 'Aplicăm un update',
    body: 'CyberStars se actualizează chiar acum. Durează 1-3 minute. Ce ai lucrat rămâne pe pagină, iar ecranul ăsta dispare singur când totul e gata.',
  },
};

// The maintenance page, over the app instead of in its place: reading carries on
// through a deploy, but the first run or page change meets this, and the page
// underneath keeps what it holds. It goes away once the backend answers again.
export function MaintenanceScreen() {
  const { pathname } = useLocation();
  const on = useMaintenance();
  const shownPath = useRef(pathname);

  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    void checkMaintenance();
  }, [pathname]);

  useEffect(() => {
    if (!on) return;
    const timer = setInterval(() => void checkMaintenance(), ASK_EVERY_MS);
    return () => clearInterval(timer);
  }, [on]);

  if (!on) return null;
  return <BilingualNotice texts={TEXTS} waiting />;
}
