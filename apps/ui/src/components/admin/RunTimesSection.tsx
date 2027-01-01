import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SERVER_RANGES, type ServerRange } from '@cyberstars/shared/server';
import type { AdminRunTimesDTO, RunTime, RunTimesRow } from '@cyberstars/shared/runTimes';
import { courseLabel } from '../../constants/courses';
import { getRunTimes } from '../../services/adminService';
import { ServerRangeButtons } from './ServerRangeButtons';

type TimeField = 'wait' | 'compile' | 'run';

// Milliseconds under a second, seconds with a decimal from there on, never
// broken from its unit
function duration(ms: number, locale: string): string {
  if (ms < 1000) return `${ms}\u00a0ms`;
  return `${(ms / 1000).toLocaleString(locale, { maximumFractionDigits: 1 })}\u00a0s`;
}

// A time's average, over what 95% of the runs stayed under
function TimeCell({ time }: { time: RunTime | null }) {
  const { t, i18n } = useTranslation();
  return (
    <td className="py-1.5 pl-2 @2xl:pl-3 text-right align-top tabular-nums">
      {time ? (
        <>
          <div className="text-[var(--text)] whitespace-nowrap">
            {duration(time.avg, i18n.language)}
          </div>
          <div className="text-[11px] text-[var(--text3)]">
            {t('admin.runTimes.p95', { time: duration(time.p95, i18n.language) })}
          </div>
        </>
      ) : (
        <span className="text-[var(--text3)]">–</span>
      )}
    </td>
  );
}

// One line per language, all of them together first
function TimesTable({
  title,
  rows,
  columns,
}: {
  title: string;
  rows: RunTimesRow[];
  columns: { field: TimeField; label: string }[];
}) {
  const { t, i18n } = useTranslation();
  const id = useId();
  return (
    <div className="min-w-0">
      <h3 id={id} className="mt-0 mb-2 text-[12px] font-normal text-[var(--text3)]">
        {title}
      </h3>
      {rows.length === 0 ? (
        <span className="text-[12px] text-[var(--text3)]">{t('admin.noData')}</span>
      ) : (
        <div className="overflow-x-auto">
          <table aria-labelledby={id} className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="text-[11px] text-[var(--text3)]">
                <th className="py-1 text-left font-normal">{t('admin.runTimes.language')}</th>
                <th className="py-1 pl-2 @2xl:pl-3 text-right font-normal">
                  {t('admin.runTimes.count')}
                </th>
                {columns.map((c) => (
                  <th key={c.field} className="py-1 pl-2 @2xl:pl-3 text-right font-normal">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.language ?? ''} className="border-t border-[var(--border)]">
                  <th className="py-1.5 text-left align-top font-normal text-[var(--text2)]">
                    {row.language === null ? t('admin.runTimes.all') : courseLabel(row.language, t)}
                  </th>
                  <td className="py-1.5 pl-2 @2xl:pl-3 text-right align-top tabular-nums text-[var(--text)]">
                    {row.count.toLocaleString(i18n.language)}
                  </td>
                  {columns.map((c) => (
                    <TimeCell key={c.field} time={row[c.field]} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// How many times the students ran code over the last day, week or 30 days, and
// how long it took to compile and run. It loads on its own, as ServerSection.
export function RunTimesSection({ className, reload }: { className: string; reload: number }) {
  const { t } = useTranslation();
  const [range, setRange] = useState<ServerRange>(SERVER_RANGES[0]);
  const [data, setData] = useState<AdminRunTimesDTO | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // A slower answer for the range picked before mustn't land over this one
    let current = true;
    getRunTimes(range)
      .then((dto) => {
        if (!current) return;
        setData(dto);
        setFailed(false);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, [range, reload]);

  // Until the new range comes, the old one's numbers stay up, dimmed
  const loading = data !== null && data.range !== range;

  return (
    <section className={className}>
      <div className="flex flex-wrap items-center justify-between mb-1 gap-x-3 gap-y-2">
        <h2 className="text-[14px] font-semibold">{t('admin.runTimes.title')}</h2>
        <ServerRangeButtons range={range} onPick={setRange} />
      </div>
      <p className="mt-0 mb-4 text-[11px] text-[var(--text3)]">{t('admin.runTimes.hint')}</p>

      {failed && (
        <p role="alert" className="mt-0 mb-4 text-[12px] text-[var(--error)]">
          {t('admin.loadError')}
        </p>
      )}

      {data && (
        <div
          aria-busy={loading}
          className={`grid grid-cols-1 @4xl:grid-cols-[3fr_2fr] gap-8 transition-opacity ${loading ? 'opacity-50' : ''}`}
        >
          <TimesTable
            title={t('admin.runTimes.runs')}
            rows={data.runs}
            columns={[
              { field: 'wait', label: t('admin.runTimes.start') },
              { field: 'compile', label: t('admin.runTimes.compile') },
              { field: 'run', label: t('admin.runTimes.run') },
            ]}
          />
          <TimesTable
            title={t('admin.runTimes.tests')}
            rows={data.tests}
            columns={[
              { field: 'wait', label: t('admin.runTimes.line') },
              { field: 'run', label: t('admin.runTimes.verdict') },
            ]}
          />
        </div>
      )}
    </section>
  );
}
