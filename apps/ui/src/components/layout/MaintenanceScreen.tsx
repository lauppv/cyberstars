import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { checkMaintenance, useMaintenance } from '../../hooks/useMaintenance';

const ASK_EVERY_MS = 3000;

// The look of deploy/maintenance.html, which a reload during a deploy gets
// instead of the app: same sky, orbit and type, so both read as one page.
// Change one, change the other
const SKY = 'radial-gradient(ellipse at 50% 50%, #1b2025 0%, #101419 55%, #000 100%)';
const TYPE = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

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
// In both languages whatever the page's, English then Romanian, as nginx's page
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
  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center overflow-hidden p-6 text-center"
      style={{ background: SKY, fontFamily: TYPE }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="maintenance-title"
        lang="en"
        className="max-w-[460px]"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-7 h-[88px] w-[88px] rounded-full border-2 border-[rgba(123,173,219,0.25)] border-t-[var(--accent)] animate-[spin_1.1s_linear_infinite] motion-reduce:animate-none"
        />
        <h1
          id="maintenance-title"
          className="m-0 mb-3 text-[1.5rem] font-bold tracking-[0.2px] text-[#e7e7ef]"
        >
          {TEXTS.en.title}
        </h1>
        <p className="m-0 leading-[1.6] text-[#9a9ab0]">{TEXTS.en.body}</p>
        <div lang="ro" className="mt-[22px] border-t border-[rgba(123,173,219,0.2)] pt-[18px]">
          <h2 className="m-0 mb-3 text-[1.15rem] font-bold tracking-[0.2px] text-[rgba(231,231,239,0.85)]">
            {TEXTS.ro.title}
          </h2>
          <p className="m-0 leading-[1.6] text-[rgba(154,154,176,0.8)]">{TEXTS.ro.body}</p>
        </div>
      </div>
    </div>
  );
}
