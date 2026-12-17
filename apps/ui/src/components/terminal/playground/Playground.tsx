import { useCallback, useContext, useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, X } from 'lucide-react';
import { useTerminalSession } from '../../../hooks/useTerminalSession';
import { TerminalPanel } from '../TerminalPanel';
import { PlaygroundLesson } from './PlaygroundLesson';
import { confirmLeave } from '../files/leaveGuard';
import { startOnly, stopped } from './livePlayground';
import { courseMeta } from '../../../constants/courses';

// A playground in a lesson's text (```playground with its name): a small
// terminal, with a practice folder (in Git, a repository) and, when its setup
// has one, the file panel, on a sandbox of its own that nothing judges. It starts only when
// the student asks, so a lesson read without trying costs no sandbox, and its
// sandbox goes when it closes or the page does.

const PLAYGROUND_FOLD_KEY = 'cyberstars.playground.repoFolded';

export function Playground({ name }: { name: string }) {
  const { t } = useTranslation();
  const lesson = useContext(PlaygroundLesson);
  const id = useId();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const start = () => {
    if (startOnly(id, close)) setOpen(true);
  };
  useEffect(() => () => stopped(id), [id]);

  if (!lesson) {
    return <p className="my-4 text-[13px] text-[var(--text3)]">{t('playground.outside')}</p>;
  }
  return (
    <section
      aria-label={t('playground.title')}
      className="my-5 panel rounded-[var(--radius)] overflow-hidden lesson-embed"
    >
      {open ? (
        <LivePlayground
          courseKey={lesson.courseKey}
          lessonSlug={lesson.lessonSlug}
          name={name}
          guard={id}
          onClose={() => {
            // Its sandbox goes, and the file panel's unsaved changes with it
            if (!confirmLeave(id)) return;
            stopped(id);
            close();
          }}
        />
      ) : (
        <div className="flex flex-col items-start gap-3 px-5 py-4">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--text)]">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ background: courseMeta(lesson.courseKey).color }}
            />
            {t('playground.title')}
          </div>
          <p className="m-0 text-[13px] text-[var(--text2)]">
            {t(lesson.courseKey === 'git' ? 'playground.introRepo' : 'playground.intro')}
          </p>
          <button type="button" onClick={start} className="btn btn-secondary btn-sm">
            <Play size={14} strokeWidth={1.75} />
            {t('playground.start')}
          </button>
        </div>
      )}
    </section>
  );
}

function LivePlayground({
  courseKey,
  lessonSlug,
  name,
  guard,
  onClose,
}: {
  courseKey: string;
  lessonSlug: string;
  name: string;
  guard: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const session = useTerminalSession(
    courseKey,
    lessonSlug,
    undefined,
    'playground',
    undefined,
    name,
  );
  // Without files it grows with what it holds, up to 90% of the window; the
  // file panel splits a height, so with one it takes that height
  const fit = !session.files;
  return (
    <div className={fit ? undefined : 'h-[min(90vh,720px)]'}>
      <TerminalPanel
        fit={fit}
        guard={guard}
        label={t('playground.title')}
        repoFoldKey={PLAYGROUND_FOLD_KEY}
        lines={session.lines}
        cwd={session.cwd}
        isReady={session.isReady}
        isExecuting={session.isExecuting}
        onExecute={session.execute}
        onReset={session.reset}
        repo={session.repo}
        filePanel={
          session.files
            ? {
                files: session.files,
                sessionId: session.sessionId,
                onRead: session.readFile,
                onSave: session.saveFile,
                onEdit: session.keepAlive,
              }
            : undefined
        }
        trailing={
          <button
            type="button"
            onClick={onClose}
            aria-label={t('playground.close')}
            title={t('playground.close')}
            className="w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border border-[var(--border)]"
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        }
      />
    </div>
  );
}
