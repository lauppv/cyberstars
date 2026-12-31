import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { useTutor } from '../../context/TutorContext';
import { LoadError } from '../ui/LoadError';
import { TutorFrame } from './TutorFrame';
import { loadedTutorPanel, loadTutorPanel } from './tutorPanelCode';

// The tutor's panel, whose code comes in a file of its own: its answers bring the
// markdown renderer, which a page without the panel may never need. When the file
// can't be fetched the panel says so, and the page beside it stays as it is
export function TutorPanelSlot() {
  const { t } = useTranslation();
  const { close } = useTutor()!;
  const [Panel, setPanel] = useState(loadedTutorPanel);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let gone = false;
    loadTutorPanel().then(
      (loaded) => !gone && setPanel(() => loaded),
      () => !gone && setFailed(true),
    );
    return () => {
      gone = true;
    };
  }, [attempt]);

  if (Panel) return <Panel />;
  if (!failed) return null;

  function retry() {
    setFailed(false);
    setAttempt((n) => n + 1);
  }

  return (
    <TutorFrame label={t('tutor.title')} resizeLabel={t('tutor.resize')} onClose={close}>
      <header className="flex items-center gap-2 h-12 px-4 flex-shrink-0 border-b border-[var(--border)]">
        <h2 className="flex-1 text-[13px] font-semibold text-[var(--text)]">{t('tutor.title')}</h2>
        <button
          type="button"
          onClick={close}
          title={t('tutor.close')}
          aria-label={t('tutor.close')}
          className="p-1.5 rounded-[var(--radius-sm)] bg-transparent border-none text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition cursor-pointer"
        >
          <X size={16} strokeWidth={1.75} />
        </button>
      </header>
      <div className="p-4">
        <LoadError text={t('tutor.panelFailed')} onRetry={retry} />
      </div>
    </TutorFrame>
  );
}
