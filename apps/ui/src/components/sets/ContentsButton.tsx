import { useTranslation } from 'react-i18next';
import { TableOfContents } from 'lucide-react';

// The button on a lesson's or a project's bar, by Lesson, that opens the set's
// drawer over the page: the course's chapters, the language's challenges or
// projects, to go to another one without leaving for the list
export function ContentsButton({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const { t } = useTranslation();
  const label = t('lesson.contents');
  return (
    <button
      type="button"
      data-track="lesson-contents"
      onClick={onOpen}
      aria-label={label}
      aria-haspopup="dialog"
      aria-expanded={open}
      title={label}
      className="w-8 h-8 shrink-0 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
    >
      <TableOfContents size={14} aria-hidden="true" />
    </button>
  );
}
