import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Copy, X } from 'lucide-react';

// How long the button says it copied, or couldn't
const COPY_NOTE_MS = 2000;

// A button that copies a block of code, in the block's top right corner (its
// parent is `.code-copy-host`). `text` is read on the click, so it copies the
// block as it is then.
export function CopyButton({ text }: { text: () => string }) {
  const { t } = useTranslation();
  const [note, setNote] = useState<'copied' | 'failed' | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text());
      copied = true;
    } catch {
      // No clipboard (a page not served over https) or the browser said no
    }
    setNote(copied ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(null), COPY_NOTE_MS);
  };

  const label =
    note === 'copied'
      ? t('code.copied')
      : note === 'failed'
        ? t('code.copyFailed')
        : t('code.copy');
  const Icon = note === 'copied' ? Check : note === 'failed' ? X : Copy;
  return (
    <>
      <button
        type="button"
        className={`code-copy ${note ? `code-copy-${note}` : ''}`}
        onClick={() => void copy()}
        aria-label={label}
        title={label}
      >
        <Icon size={14} aria-hidden="true" />
      </button>
      <span className="sr-only" role="status">
        {note ? label : ''}
      </span>
    </>
  );
}
