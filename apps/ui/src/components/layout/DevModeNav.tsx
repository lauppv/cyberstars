import { useTranslation } from 'react-i18next';
import { PanelLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSidebar } from './AppShell';
import { NotificationBell } from './NotificationBell';

// Dev mode's way out, first on the left of a lesson's or a project's bar: the
// button that opens the sidebar floating over the page. Nothing outside the
// shell, where there is no sidebar to open
export function DevModeNav({ onOpen }: { onOpen?: () => void }) {
  const { t } = useTranslation();
  const sidebar = useSidebar();
  if (!sidebar) return null;
  const label = t(sidebar.state === 'open' ? 'sidebar.hide' : 'sidebar.show');
  return (
    <button
      type="button"
      data-track="dev-mode-sidebar"
      onClick={() => {
        onOpen?.();
        sidebar.toggle();
      }}
      aria-label={label}
      aria-expanded={sidebar.state === 'open'}
      title={label}
      className="w-8 h-8 shrink-0 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
    >
      <PanelLeft size={14} aria-hidden="true" />
    </button>
  );
}

// The bell the missing topbar would hold, last on the right of the code's bar,
// where the topbar has it on every other page. A student's only, and only in
// the shell, like the sidebar's button
export function DevModeBell() {
  const { user } = useAuth();
  const sidebar = useSidebar();
  if (!sidebar || !user) return null;
  return <NotificationBell />;
}
