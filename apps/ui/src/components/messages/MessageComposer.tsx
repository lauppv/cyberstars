import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { useAutoGrow } from '../../hooks/useAutoGrow';

// The box grows with the text up to this, as the tutor's does, then scrolls
const BOX_MAX_PX = 160;

// onSend throws when the message wasn't sent; the thread says why through
// `error`. onTyping hears every change that leaves words in the box.
export function MessageComposer({
  onSend,
  onTyping,
  error,
}: {
  onSend: (content: string) => Promise<void>;
  onTyping?: () => void;
  error: string | null;
}) {
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const [sending, setSending] = useState(false);
  const boxRef = useRef<HTMLTextAreaElement>(null);
  useAutoGrow(boxRef, value, BOX_MAX_PX);

  const submit = async () => {
    const content = value.trim();
    if (!content || sending) return;
    setSending(true);
    try {
      await onSend(content);
      setValue('');
    } catch {
      /* keep the text so the user can retry */
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="border-t border-[var(--border)]">
      <form
        className="p-3"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        {/* The send button sits inside the box as an arrow, as in the tutor's panel */}
        <div className="relative">
          <textarea
            ref={boxRef}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (e.target.value.trim()) onTyping?.();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void submit();
              }
            }}
            rows={1}
            maxLength={2000}
            placeholder={t('messages.composerPlaceholder')}
            aria-label={t('messages.composerPlaceholder')}
            className="block w-full resize-none min-h-[44px] pl-4 pr-12 py-[11px] rounded-[22px] bg-[var(--glass)] border border-[var(--border)] text-[13.5px] leading-5 text-[var(--text)] placeholder:text-[var(--text3)] focus:outline-none focus:border-[var(--accent)]/60"
          />
          <button
            type="submit"
            disabled={!value.trim() || sending}
            title={t('messages.send')}
            aria-label={t('messages.send')}
            className="absolute right-1.5 bottom-1.5 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--btn-bg)] text-[var(--text)] border-none hover:bg-[var(--btn-bg-hover)] transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowUp size={17} strokeWidth={2} aria-hidden />
          </button>
        </div>
      </form>
      {error && (
        <p role="alert" className="px-3 pb-3 -mt-1 text-[12px] text-[var(--error)]">
          {error}
        </p>
      )}
    </div>
  );
}
