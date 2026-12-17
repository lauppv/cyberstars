import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer } from '../components/layout/PageContainer';
import { SetCard } from '../components/sets/SetCard';
import { ProjectDrawer } from '../components/sets/ProjectDrawer';
import { SetGrid } from '../components/sets/SetGrid';
import { useProjectSets } from '../components/sets/projectSets';
import { LoadError } from '../components/ui/LoadError';
import { courseLabel } from '../constants/courses';
import { useAuth } from '../context/AuthContext';
import { progressPct } from '@cyberstars/shared/constants';
import { canAccessFeature } from '@cyberstars/shared/features';
import { NotFoundPage } from './NotFoundPage';

// A card per language, as Algorithms has one per challenge set;
// /projects/:language opens that language's projects in the drawer over them.
// Only passing its judge finishes a project; ticks are the student's own notes.
export function ProjectsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { language } = useParams<{ language?: string }>();
  const allowed = canAccessFeature('projects', user?.role, import.meta.env.PROD);
  const { byLanguage, tracked, failed, retry } = useProjectSets(allowed);
  const close = useCallback(() => navigate('/projects'), [navigate]);

  const open = language ? byLanguage.find((l) => l.language === language) : undefined;
  // A language with no projects, /projects/rust, is a page that doesn't exist
  if (!allowed || (language && !open)) return <NotFoundPage />;

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
      <Topbar />

      <PageContainer width="full">
        <SetGrid
          remember="projects"
          notice={
            failed && !open && <LoadError text={t('projects.checksFailed')} onRetry={retry} />
          }
        >
          {byLanguage.map((l) => {
            const count = l.projects.length;
            // The one to go on with: a project started and not finished, else
            // the first not finished
            const next =
              l.projects.find((p) => p.done > 0 && !p.finished) ??
              l.projects.find((p) => !p.finished);
            return (
              <SetCard
                key={l.language}
                setKey={l.language}
                title={courseLabel(l.language, t)}
                description={t(`projects.desc.${l.language}`)}
                count={t('projects.count', { count })}
                progress={
                  tracked && l.ticked > 0
                    ? {
                        pct: progressPct(l.finished, count),
                        label: t('projects.finished', { done: l.finished, total: count }),
                      }
                    : undefined
                }
                // Every project finished: the bar stays, the button opens the list
                onContinue={
                  next ? () => navigate(`/projects/${l.language}/${next.slug}`) : undefined
                }
                onOpen={() => navigate(`/projects/${l.language}`)}
                openLabel={t('projects.viewProjects')}
              />
            );
          })}
        </SetGrid>
      </PageContainer>

      {open && (
        <ProjectDrawer
          key={open.language}
          set={open}
          tracked={tracked}
          failed={failed}
          onRetry={retry}
          onClose={close}
        />
      )}
    </div>
  );
}
