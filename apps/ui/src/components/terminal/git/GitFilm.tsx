import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CommitGraph } from './CommitGraph';
import { describePicture } from './describePicture';
import { newIn, type Film, type PlacesStep } from './parseFilm';

// A Git lesson's film (```repo or ```places): the repository step by step,
// each step with its caption and the command that made it, turned with
// Previous and Next. Nothing is saved.

const BUTTON =
  'flex items-center gap-1 px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-[13px] font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-[var(--border)] disabled:hover:text-[var(--text)] transition cursor-pointer';

const PLACES = ['folder', 'staged', 'history'] as const;

function Places({ step, before }: { step: PlacesStep; before?: PlacesStep }) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-3 gap-2" data-places>
      {PLACES.map((place) => {
        const fresh = newIn(before?.[place], step[place]);
        return (
          <div
            key={place}
            className="flex flex-col gap-1.5 min-w-0 p-2 rounded-[var(--radius)] bg-[var(--panel-bg)] border border-[var(--border)] min-h-[110px]"
          >
            <p className="text-[12px] font-semibold text-[var(--text3)]">{t(`gitFilm.${place}`)}</p>
            <ul className="list-none p-0 m-0 flex flex-col gap-1">
              {step[place].map((name) => (
                <li
                  key={name}
                  data-new={fresh.has(name) || undefined}
                  className={`px-2 py-0.5 rounded-[var(--radius-sm)] text-[12.5px] font-mono truncate border transition-colors ${
                    fresh.has(name)
                      ? 'border-[var(--accent)] text-[var(--text)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]'
                      : 'border-[var(--border)] text-[var(--text2)]'
                  }`}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function placesInWords(step: PlacesStep, t: (key: string) => string): string {
  return PLACES.map(
    (place) => `${t(`gitFilm.${place}`)}: ${step[place].join(', ') || t('gitFilm.empty')}.`,
  ).join(' ');
}

export function GitFilm({ film }: { film: Film }) {
  const { t } = useTranslation();
  const [at, setAt] = useState(0);
  const last = film.steps.length - 1;
  const step = film.steps[at];

  return (
    <section className="my-4 panel rounded p-3 flex flex-col gap-3 font-sans whitespace-normal [&_p]:m-0!">
      <p className="section-label">
        {t(film.kind === 'repo' ? 'gitFilm.repoTitle' : 'gitFilm.placesTitle')}
      </p>
      {step.command && (
        <code className="block font-mono text-[13px] px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--panel-bg)] text-[var(--text)]">
          $ {step.command}
        </code>
      )}
      {film.kind === 'repo' ? (
        <div className="min-w-0 overflow-hidden">
          <span className="sr-only">{describePicture(film.steps[at].picture, t)}</span>
          <div aria-hidden>
            <CommitGraph
              commits={film.steps[at].picture.commits}
              labels={film.steps[at].picture.labels}
              head={film.steps[at].picture.head}
              compact
              picture
            />
          </div>
        </div>
      ) : (
        <>
          <span className="sr-only">{placesInWords(film.steps[at], t)}</span>
          <div aria-hidden>
            <Places step={film.steps[at]} before={at ? film.steps[at - 1] : undefined} />
          </div>
        </>
      )}
      <p aria-live="polite" className="text-[var(--text)] min-h-[3em]">
        {step.caption}
      </p>
      <div className="flex items-center gap-2">
        <button type="button" className={BUTTON} disabled={at === 0} onClick={() => setAt(at - 1)}>
          <ChevronLeft size={14} aria-hidden />
          {t('gitFilm.previous')}
        </button>
        <span className="text-[13px] text-[var(--text3)] tabular-nums">
          {t('gitFilm.step', { at: at + 1, of: last + 1 })}
        </span>
        <button
          type="button"
          className={BUTTON}
          disabled={at === last}
          onClick={() => setAt(at + 1)}
        >
          {t('gitFilm.next')}
          <ChevronRight size={14} aria-hidden />
        </button>
      </div>
    </section>
  );
}
