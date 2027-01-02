import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Award, ArrowUp } from 'lucide-react';
import {
  FOREVER_LEVEL,
  type LaniakeaPlanet,
  type QuizAnswer,
  type QuizReply,
  type RecapAnswerResult,
  type RecapView,
} from '@cyberstars/shared/laniakea';
import * as laniakeaService from '../../services/laniakeaService';
import { constellationName } from './constellations';
import { statusOf } from './planetStatus';
import { statusText } from './waitText';
import { TestDialog, type TestProgress } from './QuizDialog';

// Where a planet of the recap stands once both its answers are in.
interface Decided {
  planet: LaniakeaPlanet;
  grew: boolean;
}

// The places of a planet's questions in the recap.
function placesOf(view: RecapView, slug: string): number[] {
  return view.questions.flatMap((q, i) => (q.planet === slug ? [i] : []));
}

// The recap, told as growth: one test over the planets ready to grow, a few
// questions about each, mixed. A planet grows as soon as all its answers are
// in and right; any other stays ready, and nothing ends the test early.
export function RecapDialog({
  landed,
  planets,
  titles,
  lang,
  now,
  ready,
  onPlanet,
  onStale,
  onClose,
}: {
  // The planet the student landed on to start it, none from the board.
  landed: string | null;
  planets: Map<string, LaniakeaPlanet>;
  titles: Map<string, string>;
  lang: 'en' | 'ro';
  now: number;
  // The planets ready to grow right now, for another test after this one.
  ready: number;
  // A planet of the recap got its last answer: where it stands now.
  onPlanet: (planet: LaniakeaPlanet, grew: boolean) => void;
  // The recap picked up has grown planets this page may not have heard of.
  // Kept the same from one render to the next, or the recap opens again.
  onStale: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [decided, setDecided] = useState(new Map<string, Decided>());
  const name = useCallback((slug: string) => titles.get(slug) ?? slug, [titles]);

  const start = useCallback(
    (again: boolean) =>
      laniakeaService.startRecap(lang, again ? null : landed).then((view) => {
        setDecided(new Map());
        if (view.grown.length > 0) onStale();
        return view;
      }),
    [lang, landed, onStale],
  );

  const answer = (view: RecapView, index: number, reply: QuizReply) =>
    laniakeaService.answerRecap(view.key, index, reply).then((result) => {
      const planet = result.planet;
      if (planet) {
        setDecided((old) => new Map(old).set(planet.slug, { planet, grew: result.grew }));
        onPlanet(planet, result.grew);
      }
      return result;
    });

  // A planet grew in this recap: now, or before it was picked up again.
  const grew = (view: RecapView, slug: string) =>
    decided.get(slug)?.grew ?? view.grown.includes(slug);

  return (
    <TestDialog<RecapView, RecapAnswerResult>
      title={(view) =>
        view
          ? view.planets.length === 1
            ? name(view.planets[0])
            : t('laniakea.recap.title', { count: view.planets.length })
          : t('laniakea.quiz.recap')
      }
      label={() => t('laniakea.quiz.recap')}
      titles={titles}
      start={start}
      answer={answer}
      head={(progress) => <Chips {...progress} name={name} grew={(s) => grew(progress.view, s)} />}
      note={(_, result) =>
        result.planet && (
          <p
            className={`m-0 mt-0.5 text-[13px] font-semibold ${result.grew ? 'lnk-teal' : 'lnk-dim'}`}
          >
            {result.grew
              ? result.planet.level >= FOREVER_LEVEL
                ? t('laniakea.recap.forever', { planet: name(result.planet.slug) })
                : t('laniakea.recap.grew', {
                    planet: name(result.planet.slug),
                    level: result.planet.level,
                    total: FOREVER_LEVEL,
                  })
              : t('laniakea.recap.stays', { planet: name(result.planet.slug) })}
          </p>
        )
      }
      about={(view, index) => {
        const { planet, owner } = view.questions[index];
        return { planet: name(planet), path: owner ?? planet };
      }}
      outcome={({ view, answers }) => (
        <Outcome
          view={view}
          answers={answers}
          name={name}
          now={now}
          planetOf={(slug) => decided.get(slug)?.planet ?? planets.get(slug)}
          grew={(slug) => grew(view, slug)}
        />
      )}
      another={() => (ready > 0 ? t('laniakea.recap.another') : null)}
      onClose={onClose}
    />
  );
}

// The planets the recap is about, each with a cell for every question asked
// about it; the one the question on screen is about stands out. A chip has
// little room, so a chapter's recap goes by its constellation's name.
function Chips({
  view,
  answers,
  shown,
  name,
  grew,
}: TestProgress<RecapView> & {
  name: (slug: string) => string;
  grew: (slug: string) => boolean;
}) {
  const asked = view.questions[shown]?.planet;
  return (
    <ul className="lnk-chips">
      {view.planets.map((slug) => (
        <li
          key={slug}
          className={`lnk-chip ${slug === asked ? 'lnk-now' : ''} ${grew(slug) ? 'lnk-grew' : ''}`}
          aria-current={slug === asked ? 'true' : undefined}
          title={name(slug)}
        >
          <span className="lnk-chip-name">
            {grew(slug) && <ArrowUp size={12} className="lnk-teal shrink-0" aria-hidden="true" />}
            <span className="truncate">{constellationName(name(slug))}</span>
          </span>
          <span className="lnk-progress" aria-hidden="true">
            {placesOf(view, slug).map((i) => (
              <span
                key={i}
                className={
                  answers[i]
                    ? answers[i].correct
                      ? 'lnk-right'
                      : 'lnk-wrong'
                    : i === shown
                      ? 'lnk-now'
                      : undefined
                }
              />
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Outcome({
  view,
  answers,
  name,
  now,
  planetOf,
  grew,
}: {
  view: RecapView;
  answers: QuizAnswer[];
  name: (slug: string) => string;
  now: number;
  planetOf: (slug: string) => LaniakeaPlanet | undefined;
  grew: (slug: string) => boolean;
}) {
  const { t } = useTranslation();
  const total = view.planets.length;
  const grown = view.planets.filter(grew);
  const kept = grown.filter((slug) => (planetOf(slug)?.level ?? 0) >= FOREVER_LEVEL);

  let heading: string;
  if (grown.length === total) heading = t('laniakea.recap.allGrew', { count: total });
  else if (grown.length === 0) heading = t('laniakea.recap.noneGrew');
  else heading = t('laniakea.recap.someGrew', { count: grown.length, total });

  // What a planet's line says: how far it grew, or how many answers were right
  const line = (slug: string) => {
    const planet = planetOf(slug);
    const places = placesOf(view, slug);
    const right = places.filter((i) => answers[i]?.correct).length;
    if (!grew(slug) && right < places.length) {
      return t('laniakea.recap.staysRow', { right, total: places.length });
    }
    if (!planet) return '';
    const status = statusOf(planet, now);
    const words = statusText(t, planet, status, now);
    if (status !== 'owned') return words;
    return `${t('laniakea.step', { level: planet.level, total: FOREVER_LEVEL })} · ${words}`;
  };

  return (
    <div className="mt-5" role="status">
      <h3 className="m-0 text-[20px] font-bold">{heading}</h3>
      <ul className="lnk-recap-rows">
        {view.planets.map((slug) => (
          <li key={slug} className={grew(slug) ? 'lnk-grew' : undefined}>
            <span className="font-semibold">{name(slug)}</span>
            <span className={grew(slug) ? 'lnk-teal' : 'lnk-dim'}>{line(slug)}</span>
          </li>
        ))}
      </ul>
      {kept.map((slug) => (
        <p key={slug} className="mt-3 mb-0 text-[14px] lnk-gold flex items-start gap-2">
          <Award size={18} className="shrink-0 mt-0.5" />
          {t('laniakea.recap.foreverBody', { planet: name(slug) })}
        </p>
      ))}
      {grown.length < total && (
        <p className="mt-3 mb-0 text-[13px] lnk-dim">{t('laniakea.recap.why')}</p>
      )}
    </div>
  );
}
