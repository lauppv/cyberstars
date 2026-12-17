import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CPU_HIGH,
  CPU_HIGH_MINUTES,
  SERVER_RANGES,
  STALL_MS,
  type AdminServerDTO,
  type ServerRange,
} from '@cyberstars/shared/server';
import { getServerHealth } from '../../services/adminService';
import { ServerChart, type ServerField } from './ServerChart';

// How the server did over the last day, week or 30 days (CYB-148), measured by
// the API itself once a minute: what it counted, then a chart per measure. It
// loads on its own, as VisitorsSection does, so a range switch redoes only it.
export function ServerSection({ className, reload }: { className: string; reload: number }) {
  const { t } = useTranslation();
  const [range, setRange] = useState<ServerRange>(SERVER_RANGES[0]);
  const [data, setData] = useState<AdminServerDTO | null>(null);
  const [failed, setFailed] = useState(false);
  // The point picked on any chart, shown on all of them
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    // A slower answer for the range picked before mustn't land over this one
    let current = true;
    getServerHealth(range, reload > 0)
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

  const percent = (v: number) => `${v}%`;
  const charts: {
    field: ServerField;
    title: string;
    format: (v: number) => string;
    top?: number;
  }[] = data
    ? [
        { field: 'cpu', title: t('admin.server.cpu'), format: percent, top: 100 },
        { field: 'memory', title: t('admin.server.memory'), format: percent, top: 100 },
        {
          field: 'load',
          title: t('admin.server.load', { count: data.cores }),
          format: (v) => String(v),
        },
        { field: 'disk', title: t('admin.server.disk'), format: percent, top: 100 },
        {
          field: 'stallMs',
          title: t('admin.server.stall'),
          format: (v) => `${Math.round(v)} ms`,
        },
        {
          field: 'busyPeak',
          title: t('admin.server.busy', { max: data.maxBusy }),
          format: (v) => `${v}/${data.maxBusy}`,
        },
        { field: 'turnedAway', title: t('admin.server.turnedAway'), format: (v) => String(v) },
      ]
    : [];

  const counters = data
    ? [
        {
          label: t('admin.server.cpuHigh', { percent: CPU_HIGH, minutes: CPU_HIGH_MINUTES }),
          value: data.counters.cpuHigh,
        },
        {
          label: t('admin.server.stalls', { seconds: STALL_MS / 1000 }),
          value: data.counters.stalls,
        },
        { label: t('admin.server.downMinutes'), value: data.counters.downMinutes },
        { label: t('admin.server.starts'), value: data.counters.starts },
        { label: t('admin.server.turnedAwayCount'), value: data.counters.turnedAway },
        {
          label: t('admin.server.busyPeak'),
          value: `${data.counters.busyPeak}/${data.maxBusy}`,
        },
      ]
    : [];

  return (
    <section className={className}>
      <div className="flex items-center justify-between mb-1 gap-3">
        <h2 className="text-[14px] font-semibold">{t('admin.server.title')}</h2>
        <div className="flex gap-1" role="group" aria-label={t('admin.range')}>
          {SERVER_RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              aria-pressed={range === r}
              className={`px-2.5 py-1 rounded-[var(--radius-sm)] text-[12px] border cursor-pointer transition ${
                range === r
                  ? 'border-[var(--accent)] text-[var(--text)]'
                  : 'border-[var(--border)] text-[var(--text3)] hover:text-[var(--text2)]'
              }`}
            >
              {t(`admin.server.range${r}`)}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-0 mb-4 text-[11px] text-[var(--text3)]">{t('admin.server.hint')}</p>

      {failed && (
        <p role="alert" className="mt-0 mb-4 text-[12px] text-[var(--error)]">
          {t('admin.loadError')}
        </p>
      )}

      {!data ? (
        !failed && <span className="text-[12px] text-[var(--text3)]">{t('admin.noData')}</span>
      ) : (
        <div aria-busy={loading} className={`transition-opacity ${loading ? 'opacity-50' : ''}`}>
          <ul className="m-0 mb-5 p-0 list-none grid grid-cols-2 @xl:grid-cols-3 @4xl:grid-cols-6 gap-3">
            {counters.map(({ label, value }) => (
              <li
                key={label}
                className="px-3 py-2 rounded-[var(--radius-sm)] border border-[var(--border)]"
              >
                <div className="text-[20px] font-semibold tabular-nums text-[var(--text)]">
                  {value}
                </div>
                <div className="text-[11px] text-[var(--text3)]">{label}</div>
              </li>
            ))}
          </ul>

          {data.since === null ? (
            <p className="m-0 text-[12px] text-[var(--text3)]">{t('admin.server.noneYet')}</p>
          ) : (
            <>
              {data.starts.length > 0 && (
                <p className="mt-0 mb-3 text-[11px] text-[var(--text3)]">
                  {t('admin.server.startsHint')}
                </p>
              )}
              <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-6">
                {charts.map((c) => (
                  <ServerChart
                    key={c.field}
                    points={data.points}
                    field={c.field}
                    title={c.title}
                    format={c.format}
                    top={c.top}
                    starts={data.starts}
                    bucketMinutes={data.bucketMinutes}
                    active={active}
                    onActive={setActive}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
