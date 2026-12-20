import { Minus, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CODE_FONT_MAX, CODE_FONT_MIN, setCodeFontSize, useCodeFontSize } from './codeZoom';

const button =
  'w-7 h-full flex items-center justify-center text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition cursor-pointer bg-transparent border-none disabled:opacity-40 disabled:cursor-default disabled:hover:bg-transparent';

interface CodeZoomProps {
  size: number;
  onSize: (size: number) => void;
}

/** Smaller and bigger code: the editor's, kept in this browser for every editor */
export function EditorZoom() {
  return <CodeZoom size={useCodeFontSize()} onSize={setCodeFontSize} />;
}

/** Smaller and bigger code, one pixel a press, within the bounds */
export function CodeZoom({ size, onSize }: CodeZoomProps) {
  const { t } = useTranslation();
  return (
    <div className="h-8 flex items-center rounded-[var(--radius-sm)] border border-[var(--border)] overflow-hidden">
      <button
        type="button"
        data-track="code-zoom-out"
        onClick={() => onSize(Math.max(CODE_FONT_MIN, size - 1))}
        disabled={size <= CODE_FONT_MIN}
        aria-label={t('lesson.codeSmaller')}
        title={t('lesson.codeSmaller')}
        className={button}
      >
        <Minus size={14} aria-hidden="true" />
      </button>
      <span className="w-px self-stretch bg-[var(--border)]" aria-hidden="true" />
      <button
        type="button"
        data-track="code-zoom-in"
        onClick={() => onSize(Math.min(CODE_FONT_MAX, size + 1))}
        disabled={size >= CODE_FONT_MAX}
        aria-label={t('lesson.codeBigger')}
        title={t('lesson.codeBigger')}
        className={button}
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
