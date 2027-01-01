import { useTranslation } from 'react-i18next';
import { SERVER_RANGES, type ServerRange } from '@cyberstars/shared/server';

// The last day, week or 30 days, for the Server and the run times cards
export function ServerRangeButtons({
  range,
  onPick,
}: {
  range: ServerRange;
  onPick: (range: ServerRange) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="flex gap-1" role="group" aria-label={t('admin.range')}>
      {SERVER_RANGES.map((r) => (
        <button
          key={r}
          onClick={() => onPick(r)}
          aria-pressed={range === r}
          className={`px-2.5 py-1 whitespace-nowrap rounded-[var(--radius-sm)] text-[12px] border cursor-pointer transition ${
            range === r
              ? 'border-[var(--accent)] text-[var(--text)]'
              : 'border-[var(--border)] text-[var(--text3)] hover:text-[var(--text2)]'
          }`}
        >
          {t(`admin.server.range${r}`)}
        </button>
      ))}
    </div>
  );
}
