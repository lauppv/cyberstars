import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BrandMark } from '../ui/BrandMark';
import { LICENSE_URL, SOURCE_URL } from './links';
import { scrollToSection } from './scrollToSection';

const footLink =
  'p-0 bg-transparent border-none cursor-pointer text-[13px] text-[var(--text2)] hover:text-[var(--text)] no-underline transition';

// Sections of this page, each by its id and the heading it opens on
// The site's public sections, real links so a search engine follows them from
// the home page to every course, challenge, project and article. The projects
// are in English only, so the Romanian page leaves them out (as StaticPages does)
const PAGES = [
  ['/courses', 'nav.courses'],
  ['/algorithms', 'nav.algorithms'],
  ['/projects', 'nav.projects'],
  ['/almanac', 'nav.almanac'],
] as const;

const SECTIONS = [
  ['how', 'landing.how.title'],
  ['features', 'landing.features.title'],
  ['faq', 'landing.faq.title'],
] as const;

export function LandingFooter() {
  const { t, i18n } = useTranslation();
  const pages = PAGES.filter(([to]) => to !== '/projects' || i18n.language !== 'ro');
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
        <Link to="/" className="flex items-center gap-2 text-[var(--text)] no-underline">
          <BrandMark size={20} />
          <span className="font-semibold text-[14px]">CyberStars</span>
        </Link>
        <nav
          aria-label={t('landing.footer.label')}
          className="flex flex-wrap gap-x-5 gap-y-2 sm:ml-auto"
        >
          {pages.map(([to, label]) => (
            <Link key={to} to={to} className={footLink}>
              {t(label)}
            </Link>
          ))}
          {SECTIONS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => scrollToSection(id)} className={footLink}>
              {t(label)}
            </button>
          ))}
          <a href={SOURCE_URL} target="_blank" rel="noreferrer" className={footLink}>
            {t('landing.footer.source')}
          </a>
          <a href={LICENSE_URL} target="_blank" rel="noreferrer" className={footLink}>
            {t('landing.footer.license')}
          </a>
        </nav>
      </div>
    </footer>
  );
}
