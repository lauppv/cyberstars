import { useTranslation } from 'react-i18next';
import { PanelLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSidebar } from './AppShell';
import { NotificationBell } from './NotificationBell';

// Dev mode's way out, first on the left of a lesson's or a project's bar: the
// button that opens the sidebar floating over the page, and for a student the
// bell the missing topbar would hold, its list opening to the right. Nothing
// outside the shell, where there is no sidebar to open
export function DevModeNav({ onOpen }: { onOpen?: () => void }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const sidebar = useSidebar();
  if (!sidebar) return null;
  const label = t(sidebar.state === 'open' ? 'sidebar.hide' : 'sidebar.show');
  return (
    <div className="flex items-center gap-1.5">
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
      {user && <NotificationBell align="left" />}
    </div>
  );
}
