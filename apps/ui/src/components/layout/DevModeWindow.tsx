import type { ReactNode } from 'react';
import { useDevTutorRoom } from '../../hooks/useDevMode';

interface Props {
  // Dev mode is on: the window lies over the screen, the tutor's room kept
  on: boolean;
  tutor: { open: boolean; historyOpen: boolean } | null;
  className: string;
  children: ReactNode;
}

// The outer box of a lesson or a project. Only this box follows the tutor's
// width, so a drag of the panel's edge or a resized window renders it again
// and leaves the page inside alone
export function DevModeWindow({ on, tutor, className, children }: Props) {
  const right = useDevTutorRoom(on ? tutor : null);
  return (
    <div className={className} style={on ? { right } : undefined}>
      {children}
    </div>
  );
}
