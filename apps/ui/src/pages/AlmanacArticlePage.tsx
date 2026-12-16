import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Library } from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { EmptyState } from '../components/ui/EmptyState';
import { StoryMeta } from './StoryMeta';
import { fetchAlmanacArticle } from '../services/almanacService';
import type { AlmanacArticle } from '@cyberstars/shared/almanac';
import './AlmanacPage.css';

export function AlmanacArticlePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  const { slug = '' } = useParams<{ slug: string }>();
  // Where in the list the reader came from: its topic and page
  const list = (useLocation().state as { list?: string } | null)?.list ?? '';
  const [loaded, setLoaded] = useState<{ slug: string; story: AlmanacArticle | null } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    let current = true;
    fetchAlmanacArticle(slug, lang)
      .then((story) => current && setLoaded({ slug, story }))
      .catch(() => current && setLoaded({ slug, story: null }));
    return () => {
      current = false;
    };
  }, [slug, lang]);

  // One loaded for an earlier address stays off the page
  if (loaded?.slug !== slug) return <PageLoading />;

  const { story } = loaded;
  const back = (
    <Link className="story-back" to={`/almanac${list}`} state={{ back: true }}>
      <ArrowLeft size={14} aria-hidden="true" />
      {t('almanac.back')}
    </Link>
  );

  if (!story) {
    return (
      <>
        <Topbar />
        <PageContainer width="narrow">
          <EmptyState icon={Library} title={t('almanac.notFound')} action={back} />
        </PageContainer>
      </>
    );
  }

  const { photo } = story;
  return (
    <>
      <Topbar
        breadcrumb={{
          course: t('nav.almanac'),
          courseHref: `/almanac${list}`,
          courseState: { back: true },
          lesson: story.title,
        }}
      />
      <PageContainer width="narrow">
        <article className="story">
          <StoryMeta card={story} />
          <h1 className="story-title">{story.title}</h1>
          {photo && (
            <figure className="story-figure">
              <img src={photo.src} alt={photo.alt} />
              <figcaption>
                {photo.alt}. {t('almanac.photo')}:{' '}
                <a href={photo.source} target="_blank" rel="noreferrer">
                  {photo.credit}
                </a>
                ,{' '}
                {photo.licenseUrl ? (
                  <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                    {photo.license}
                  </a>
                ) : (
                  photo.license
                )}
              </figcaption>
            </figure>
          )}
          <div className="story-text">
            {story.fullText.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          {back}
        </article>
      </PageContainer>
    </>
  );
}
