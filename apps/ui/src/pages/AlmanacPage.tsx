import { useState, useEffect, useLayoutEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigationType, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { AlmanacTopicFilter } from './AlmanacTopicFilter';
import { StoryMeta } from './StoryMeta';
import { fetchAlmanacIndex, fetchAlmanacExtras } from '../services/almanacService';
import type { AlmanacCard, AlmanacExtras } from '@cyberstars/shared/almanac';
import { dateKey } from '@cyberstars/shared/constants';
import './AlmanacPage.css';

// Deterministic per-day index so the featured read rotates once every 24h, the
// same pick for everyone on a given local day (mirrors the daily lesson/algo).
function dailyIndex(len: number): number {
  const seed = dateKey(new Date());
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  }
  return (h >>> 0) % len;
}

const TOPICS = [
  'all',
  'history',
  'oss',
  'legends',
  'security',
  'hardware',
  'internet',
  'space',
  'games',
  'ai',
] as const;

function Pagination({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  const { t } = useTranslation();
  const pages: (number | '…')[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '…') {
      pages.push('…');
    }
  }
  return (
    <nav className="almanac-pagination" aria-label={t('almanac.pages')}>
      <button
        className="pg-btn"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        aria-label={t('almanac.previousPage')}
      >
        ‹
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`e${i}`} className="pg-ellipsis">
            …
          </span>
        ) : (
          <button
            key={p}
            className={'pg-btn' + (p === page ? ' pg-active' : '')}
            onClick={() => onPage(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        ),
      )}
      <button
        className="pg-btn"
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
        aria-label={t('almanac.nextPage')}
      >
        ›
      </button>
    </nav>
  );
}

// Each card goes to the shorter column so far, one with a picture standing
// about twice as tall as one without
function inColumns(cards: AlmanacCard[]) {
  const columns = [0, 1].map(() => ({ height: 0, cards: [] as [AlmanacCard, number][] }));
  cards.forEach((card, i) => {
    const column = columns[columns[1].height < columns[0].height ? 1 : 0];
    column.cards.push([card, i]);
    column.height += card.photo ? 2 : 1;
  });
  return columns;
}

function StoryPhoto({ card, eager = false }: { card: AlmanacCard; eager?: boolean }) {
  if (!card.photo) return null;
  return (
    <img
      className="story-photo"
      src={card.photo.src}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      style={{ objectPosition: card.photo.focus }}
    />
  );
}

// How far down the list was when the reader left it, and which topic and page
// it showed
let leftAt: { list: string; y: number } | null = null;

export function AlmanacPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  // The topic and the page are in the address, so the way back from an article
  // leads to the same place in the list
  const [params, setParams] = useSearchParams();
  const { search, state } = useLocation();
  // Only a way back (the browser's, or an article's own links) returns to the
  // card; the Almanac opened anew starts at its top
  const goesBack = useNavigationType() === 'POP' || !!(state as { back?: boolean } | null)?.back;
  const [returnTo] = useState(() => (goesBack && leftAt?.list === search ? leftAt.y : null));
  const asked = params.get('topic') ?? 'all';
  const filter = (TOPICS as readonly string[]).includes(asked) ? asked : 'all';
  // A pick moves the filter between the read of the day and the list's head
  const [topicPicked, setTopicPicked] = useState(false);
  const [factIdx, setFactIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [cards, setCards] = useState<AlmanacCard[] | null>(null);
  const [extras, setExtras] = useState<AlmanacExtras | null>(null);

  useEffect(() => {
    fetchAlmanacIndex(lang)
      .then(setCards)
      .catch(() => setCards([]));
    fetchAlmanacExtras(lang)
      .then(setExtras)
      .catch(() => setExtras({ funFacts: [], quotes: [] }));
  }, [lang]);

  useLayoutEffect(
    () => () => {
      leftAt = { list: search, y: window.scrollY };
    },
    [search],
  );

  // The page is tall enough to scroll only once the cards are on it
  const ready = !!cards && !!extras;
  useLayoutEffect(() => {
    if (ready && returnTo !== null) window.scrollTo(0, returnTo);
  }, [ready, returnTo]);

  const show = (topic: string, p: number) => {
    const next = new URLSearchParams();
    if (topic !== 'all') next.set('topic', topic);
    if (p > 1) next.set('page', String(p));
    setParams(next);
  };

  const handlePage = (p: number) => {
    show(filter, p);
    document
      .querySelector('.almanac-articles')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!cards || !extras) return <PageLoading />;

  const PER_PAGE = 10;
  // The read of the day has the large picture, so it is picked among those with one
  const pictured = cards.filter((c) => c.photo);
  const picks = pictured.length ? pictured : cards;
  const featured = filter === 'all' && picks.length ? picks[dailyIndex(picks.length)] : null;
  const filtered = featured
    ? cards.filter((c) => c.slug !== featured.slug)
    : cards.filter((c) => filter === 'all' || c.cat === filter);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const page = Math.min(Math.max(1, Math.floor(Number(params.get('page'))) || 1), totalPages || 1);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const fact = extras.funFacts[factIdx];
  const quote = extras.quotes[quoteIdx];

  const nextFact = () => setFactIdx((factIdx + 1) % extras.funFacts.length);
  const prevFact = () =>
    setFactIdx((factIdx - 1 + extras.funFacts.length) % extras.funFacts.length);
  const nextQuote = () => setQuoteIdx((quoteIdx + 1) % extras.quotes.length);
  const prevQuote = () => setQuoteIdx((quoteIdx - 1 + extras.quotes.length) % extras.quotes.length);

  const topicFilter = (
    <AlmanacTopicFilter
      topics={TOPICS}
      value={filter}
      onChange={(topic) => {
        show(topic, 1);
        setTopicPicked(true);
      }}
      focusOnMount={topicPicked}
    />
  );

  const card = (a: AlmanacCard, i: number) => (
    // In a narrow room the two columns become one, back in the list's own order
    <article className="almanac-article panel card-glow" key={a.slug} style={{ order: i }}>
      <StoryPhoto card={a} />
      <div className="article-body">
        <StoryMeta card={a} />
        <h3 className="article-title">
          <Link className="story-link" to={`/almanac/${a.slug}`} state={{ list: search }}>
            {a.title}
          </Link>
        </h3>
        <p className="article-excerpt">{a.excerpt}</p>
      </div>
    </article>
  );

  return (
    <>
      <Topbar />
      <PageContainer>
        {featured && (
          <div className="almanac-hero-wrap">
            <article className="almanac-hero panel card-glow">
              <StoryPhoto card={featured} eager />
              <div className="hero-content">
                <div className="hero-cat">{t('almanac.featured')}</div>
                <h2 className="hero-title">
                  <Link
                    className="story-link"
                    to={`/almanac/${featured.slug}`}
                    state={{ list: search }}
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p className="hero-excerpt">{featured.excerpt}</p>
                <StoryMeta card={featured} />
              </div>
            </article>
            {/* Beside the read of the day, outside the card that opens it */}
            {topicFilter}
          </div>
        )}

        <div className="almanac-grid">
          <div>
            <div className="section-head">
              <div className="section-title">
                <h2>{t('almanac.latestReads')}</h2>
                {/* Without the read of the day, on a topic, the filter stays here */}
                {!featured && topicFilter}
              </div>
              <div className="meta">
                {filtered.length}{' '}
                {filter === 'all'
                  ? t('almanac.articles', { count: filtered.length })
                  : t('almanac.inThisTopic')}
                {totalPages > 1 && (
                  <>
                    {' '}
                    · {t('almanac.page')} {page}/{totalPages}
                  </>
                )}
              </div>
            </div>
            {/* Two columns that each run on their own, so a card with a picture
                leaves no hole beside it */}
            <div className="almanac-articles">
              {inColumns(paginated).map((column, side) => (
                <div className="article-column" key={side}>
                  {column.cards.map(([a, i]) => card(a, i))}
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <Pagination page={page} totalPages={totalPages} onPage={handlePage} />
            )}
          </div>

          <aside className="almanac-sidebar">
            <SideCard
              title={t('almanac.funFact')}
              prev={t('almanac.prevFact')}
              next={t('almanac.nextFact')}
              onPrev={prevFact}
              onNext={nextFact}
              count={`${factIdx + 1} / ${extras.funFacts.length}`}
            >
              <p className="side-text">{fact?.text}</p>
              <p className="side-source">{fact?.src}</p>
            </SideCard>
            <SideCard
              title={t('almanac.quotes')}
              prev={t('almanac.prevQuote')}
              next={t('almanac.nextQuote')}
              onPrev={prevQuote}
              onNext={nextQuote}
              count={`${quoteIdx + 1} / ${extras.quotes.length}`}
            >
              <blockquote className="side-text">{quote?.text}</blockquote>
              <p className="side-source">
                <strong>{quote?.author}</strong>
                {quote?.context && <> · {quote.context}</>}
              </p>
            </SideCard>
          </aside>
        </div>
      </PageContainer>
    </>
  );
}

// One fact or quote at a time, with the arrows and the count in its head
function SideCard({
  title,
  prev,
  next,
  onPrev,
  onNext,
  count,
  children,
}: {
  title: string;
  prev: string;
  next: string;
  onPrev: () => void;
  onNext: () => void;
  count: string;
  children: ReactNode;
}) {
  return (
    <section className="side-card panel">
      <div className="card-head">
        <h3>{title}</h3>
        <span className="card-counter">{count}</span>
        <button className="card-arrow" onClick={onPrev} aria-label={prev}>
          <ChevronLeft size={15} aria-hidden="true" />
        </button>
        <button className="card-arrow" onClick={onNext} aria-label={next}>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
      {children}
    </section>
  );
}
