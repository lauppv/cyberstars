import type { CSSProperties, ReactNode } from 'react';
import { ResizeHandle } from '../ui/ResizeHandle';
import { dragTutorWidth, resetTutorWidth, useTutorWidth } from './tutorWidth';

// The panel's box and its left edge. Only this box follows the width, so a
// drag of the edge leaves the conversation inside alone: its children come
// from TutorPanel and stay the same while the width changes
export function TutorFrame({
  label,
  resizeLabel,
  onClose,
  children,
}: {
  label: string;
  resizeLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { width, dragging } = useTutorWidth();
  return (
    <aside
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
      // Over dev mode's window (z-60), under the tour and the modals
      className="fixed inset-y-0 right-0 z-[70] w-full md:w-[var(--tutor-w)] flex flex-col bg-[var(--bg2)] border-l border-[var(--border)]"
      style={{ '--tutor-w': `${width}px` } as CSSProperties}
    >
      {/* Its left edge drags it wider or narrower, a double click puts its
          400px back; a phone's panel covers the screen and has none */}
      <ResizeHandle
        axis="x"
        onPointerDown={dragTutorWidth}
        onDoubleClick={resetTutorWidth}
        dragging={dragging}
        label={resizeLabel}
        className="hidden md:block absolute inset-y-0 -left-[3px] z-20"
      />
      {children}
    </aside>
  );
}
