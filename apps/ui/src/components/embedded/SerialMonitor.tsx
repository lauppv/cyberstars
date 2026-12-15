import { useLayoutEffect, useRef, useState } from 'react';
import { MESSAGE_MAX_CHARS } from '@cyberstars/embedded-sim/scenario';
import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import type { BuildError } from '@cyberstars/shared/embeddedBuild';

// What an embedded lesson's run prints over serial, as it prints it (#753),
// in the place a code lesson shows its output. The runner keeps only the
// newest characters (SERIAL_KEEP), so a sketch printing forever keeps the
// page usable; the monitor follows the end unless the student scrolled up to
// read, and says when the oldest lines were dropped. While the run goes, a
// line typed under it goes to the sketch as base sends one, with a newline
// after it, as the Arduino IDE's monitor sends it.

/** Within this many pixels of the end counts as at the end */
const AT_END = 24;

export function SerialMonitor({
  text,
  cut,
  onSend,
}: {
  text: string;
  cut: boolean;
  /** Sends a line to the run, false when it can't go; left out while no run goes */
  onSend?: (line: string) => boolean;
}) {
  const { t } = useTranslation();
  const ref = useRef<HTMLPreElement>(null);
  const following = useRef(true);
  const [line, setLine] = useState('');
  const [refused, setRefused] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && following.current) el.scrollTop = el.scrollHeight;
  }, [text]);

  return (
    <section className="flex-1 min-h-0 flex flex-col gap-1.5" aria-label={t('embeddedRun.serial')}>
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="section-label m-0">{t('embeddedRun.serial')}</h3>
        {cut && (
          <span className="text-[11px] text-[var(--text3)]">{t('embeddedRun.serialCut')}</span>
        )}
      </div>
      <pre
        ref={ref}
        data-serial
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          following.current = el.scrollHeight - el.scrollTop - el.clientHeight <= AT_END;
        }}
        className="flex-1 min-h-[3rem] m-0 overflow-auto rounded-[var(--radius-sm)] bg-[rgba(13,17,23,0.4)] px-3 py-2 font-mono text-[13px] leading-relaxed text-[var(--text)] whitespace-pre-wrap break-words"
      >
        {text || <span className="text-[var(--text3)]">{t('embeddedRun.serialEmpty')}</span>}
      </pre>
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!onSend) return;
          const sent = onSend(line);
          setRefused(!sent);
          if (sent) setLine('');
        }}
      >
        <input
          data-serial-input
          value={line}
          maxLength={MESSAGE_MAX_CHARS}
          disabled={!onSend}
          aria-label={t('embeddedRun.sendLabel')}
          aria-invalid={refused}
          placeholder={t(onSend ? 'embeddedRun.sendPlaceholder' : 'embeddedRun.sendIdle')}
          onChange={(event) => {
            setLine(event.target.value);
            setRefused(false);
          }}
          className="flex-1 min-w-0 rounded-[var(--radius-sm)] bg-[var(--surface2)] border border-[var(--border)] px-2 py-1 font-mono text-[13px] disabled:opacity-60"
        />
        <button
          type="submit"
          className="btn btn-secondary btn-sm"
          disabled={!onSend}
          aria-label={t('embeddedRun.send')}
          title={t('embeddedRun.send')}
        >
          <ArrowUp size={14} strokeWidth={2} aria-hidden />
        </button>
      </form>
      {refused && (
        <p role="alert" className="m-0 text-[11px] text-[var(--error)]">
          {t('embeddedRun.sendRefused')}
        </p>
      )}
    </section>
  );
}

/** A sketch that didn't build: each error on its line, as the editor marks them */
export function BuildErrors({ errors }: { errors: BuildError[] }) {
  const { t } = useTranslation();
  return (
    <section role="alert" className="flex-1 min-h-0 overflow-auto flex flex-col gap-1.5">
      <h3 className="m-0 text-[13px] font-semibold text-[var(--error)]">
        {t('embeddedRun.buildFailed')}
      </h3>
      <ul className="m-0 p-0 list-none flex flex-col gap-1 font-mono text-[13px] text-[var(--error)]">
        {errors.map((error, i) => (
          <li key={i} className="whitespace-pre-wrap break-words">
            {error.line ? t('embeddedRun.errorLine', { line: error.line }) : ''}
            {error.message}
          </li>
        ))}
      </ul>
    </section>
  );
}
