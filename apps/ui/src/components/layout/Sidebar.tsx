import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  Braces,
  ChartNoAxesColumnIncreasing,
  ChevronsUpDown,
  FolderKanban,
  Gauge,
  House,
  Library,
  BookMarked,
  Lock,
  LifeBuoy,
  LogIn,
  LogOut,
  Mail,
  Orbit,
  ScrollText,
  Settings,
  ShieldCheck,
  Trophy,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { BrandMark } from '../ui/BrandMark';
import { GitHubMark } from '../ui/GitHubMark';
import { SOURCE_URL } from '../landing/links';
import { TutorFace } from '../tutor/TutorFace';
import { useAuth } from '../../context/AuthContext';
import { useMessages } from '../../context/MessagesContext';
import { useNotifications } from '../../context/NotificationContext';
import { useTutor } from '../../context/TutorContext';
import { useGamification } from '../../hooks/useGamification';
import { useAllProgress } from '../../context/ProgressContext';
import { FIRST_STEPS_LESSONS, LANIAKEA_COURSE } from '@cyberstars/shared/laniakea';
import { firstSteps } from '../laniakea/firstSteps';
import { isAdmin } from '@cyberstars/shared/auth';
import { canAccessFeature, PREVIEW_FEATURES } from '@cyberstars/shared/features';
import { NEW_TONE, coursesHaveNews, isMarkedNew } from '../../constants/newMarks';

// "wide" is a sidebar that was left open, unfolded only where there is room
// for it beside the page
export type SidebarState = 'open' | 'wide' | 'closed';

// Visibility is held back until the panel has slid away, so it leaves the tab
// order only once it is out of sight
const PANEL: Record<SidebarState, string> = {
  open: 'translate-x-0',
  wide: 'max-md:invisible max-md:-translate-x-full',
  closed: 'invisible -translate-x-full',
};

const ICON_SIZE = 16;

function isActive(pathname: string, path: string): boolean {
  if (path === '/') return pathname === '/';
  if (path === '/algorithms') {
    return pathname.startsWith('/algorithms') || pathname.startsWith('/lesson/algo');
  }
  if (path === '/courses') {
    return (
      pathname.startsWith('/courses') ||
      (pathname.startsWith('/lesson/') && !pathname.startsWith('/lesson/algo'))
    );
  }
  return pathname.startsWith(path);
}

const rowClass =
  'relative flex items-center gap-2.5 h-8 px-2.5 rounded-[var(--radius-sm)] text-[13px] transition-colors duration-150';

function NavItem({
  to,
  icon: Icon,
  label,
  badge,
  note,
  tag,
  onNavigate,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
  // A small mark at the end of the row, such as Beta
  tag?: ReactNode;
  badge?: number;
  // A few words under the label, such as what still opens it: at the end of
  // the row they left the label no room next to a tag
  note?: string;
  onNavigate: () => void;
}) {
  const { pathname } = useLocation();
  const active = isActive(pathname, to);
  return (
    <Link
      to={to}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`${rowClass} no-underline ${note ? 'h-auto py-1.5' : ''} ${
        active
          ? 'bg-[var(--surface2)] text-[var(--text)]'
          : 'text-[var(--text2)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
      }`}
    >
      <Icon size={ICON_SIZE} strokeWidth={1.75} className="flex-shrink-0 opacity-80" />
      {note ? (
        <span className="flex flex-col min-w-0">
          <span className="truncate">{label}</span>
          <span className="flex items-center gap-1 text-[10px] text-[var(--text3)] whitespace-nowrap">
            <Lock size={10} strokeWidth={2} />
            {note}
          </span>
        </span>
      ) : (
        <span className="truncate">{label}</span>
      )}
      {tag}
      {badge != null && badge > 0 && (
        <span
          className={`${tag ? '' : 'ml-auto'} min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[10px] font-semibold leading-[18px] text-center tabular-nums`}
        >
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </Link>
  );
}

// Opens and closes the tutor's panel beside the page, so it is a button, not a link
function TutorItem({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useTranslation();
  const tutor = useTutor();
  const open = tutor?.open ?? false;
  return (
    <button
      type="button"
      aria-pressed={open}
      onClick={() => {
        tutor?.toggle();
        onNavigate();
      }}
      className={`${rowClass} w-full text-left border-none cursor-pointer ${
        open
          ? 'bg-[var(--surface2)] text-[var(--text)]'
          : 'bg-transparent text-[var(--text2)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
      }`}
    >
      <TutorFace size={ICON_SIZE} strokeWidth={1.75} className="flex-shrink-0 opacity-80" />
      <span className="truncate">{t('tutor.title')}</span>
    </button>
  );
}

// Laniakea opens after the first Python lessons, First steps; until then its row
// says how many are left, and the page itself says what the game is.
function LaniakeaItem({ badge, onNavigate }: { badge: number; onNavigate: () => void }) {
  const { t } = useTranslation();
  const { progressMap, isLoading } = useAllProgress();
  const { done } = firstSteps(progressMap[LANIAKEA_COURSE]?.lessons ?? []);
  const left = FIRST_STEPS_LESSONS - done;
  return (
    <NavItem
      to="/laniakea"
      icon={Orbit}
      label={t('nav.laniakea')}
      tag={<Tag hint={t('laniakea.betaHint')}>{t('common.beta')}</Tag>}
      note={!isLoading && left > 0 ? t('sidebar.laniakeaLeft', { count: left }) : undefined}
      badge={badge}
      onNavigate={onNavigate}
    />
  );
}

// A preview feature that is not open to this person yet. It keeps its place in
// the list so people know it is coming, but leads nowhere
function LockedItem({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  const { t } = useTranslation();
  return (
    <div
      className={`${rowClass} text-[var(--text3)] cursor-default`}
      title={t('common.comingSoonHint')}
      aria-disabled="true"
    >
      <Icon size={ICON_SIZE} strokeWidth={1.75} className="flex-shrink-0 opacity-60" />
      <span className="truncate">{label}</span>
      <ComingSoonTag />
    </div>
  );
}

// Beta and Coming soon share one look, at the end of the row (New has its own)
function Tag({ hint, children }: { hint?: string; children: ReactNode }) {
  return (
    <span
      title={hint}
      className="ml-auto text-[10px] px-1.5 py-px rounded border border-[var(--border)]"
    >
      {children}
    </span>
  );
}

function ComingSoonTag() {
  const { t } = useTranslation();
  return <Tag>{t('common.comingSoon')}</Tag>;
}

// What just launched, in the yellow of every New (constants/newMarks.ts)
function NewTag() {
  const { t } = useTranslation();
  return (
    <span className={`ml-auto text-[10px] font-bold px-1.5 py-px rounded ${NEW_TONE}`}>
      {t('common.new')}
    </span>
  );
}

// Groups are set apart by a line, with no title
function Section({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-px mt-2 pt-2 border-t border-[var(--border)] first:mt-0 first:pt-0 first:border-t-0">
      {children}
    </div>
  );
}

function UserMenu({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { xp } = useGamification();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!user) return null;

  const go = (path: string) => {
    setOpen(false);
    onNavigate();
    navigate(path);
  };

  const items: { icon: LucideIcon; label: string; path: string; show?: boolean }[] = [
    { icon: User, label: t('topbar.profile'), path: '/profile' },
    { icon: Gauge, label: t('usage.title'), path: '/usage' },
    { icon: ScrollText, label: t('topbar.rules'), path: '/rules' },
    { icon: ShieldCheck, label: t('topbar.admin'), path: '/admin', show: isAdmin(user.role) },
  ];

  return (
    <div className="relative" ref={ref}>
      {open && (
        <div
          role="menu"
          className="absolute bottom-full left-0 right-0 mb-1 py-1 bg-[var(--popover)] border border-[var(--border)] rounded-[var(--radius)] shadow-[0_8px_24px_#0006] z-10 fade-in-up"
        >
          <div className="px-3 py-2 text-[11px] text-[var(--text3)] truncate">{user.email}</div>
          {items
            .filter((item) => item.show !== false)
            .map((item) => (
              <button
                key={item.path}
                role="menuitem"
                onClick={() => go(item.path)}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 text-left text-[13px] text-[var(--text)] bg-transparent border-none hover:bg-[var(--surface2)] transition cursor-pointer"
              >
                <item.icon size={ICON_SIZE} strokeWidth={1.75} className="text-[var(--text3)]" />
                {item.label}
              </button>
            ))}
          <div className="my-1 border-t border-[var(--border)]" />
          <button
            role="menuitem"
            onClick={async () => {
              setOpen(false);
              try {
                await logout();
              } finally {
                navigate('/getstarted');
              }
            }}
            className="w-full flex items-center gap-2.5 px-3 py-1.5 text-left text-[13px] text-[var(--text)] bg-transparent border-none hover:bg-[var(--surface2)] transition cursor-pointer"
          >
            <LogOut size={ICON_SIZE} strokeWidth={1.75} className="text-[var(--text3)]" />
            {t('topbar.signOut')}
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-[var(--radius-sm)] bg-transparent border-none hover:bg-[var(--surface)] transition cursor-pointer text-left"
      >
        <Avatar url={user.avatarUrl} userId={user.id} size={26} />
        <span className="flex flex-col min-w-0 flex-1">
          <span className="text-[13px] text-[var(--text)] truncate">{user.name}</span>
          <span className="text-[11px] text-[var(--text3)] truncate" title={t(xp.titleKey)}>
            {t('level.short', { n: xp.level })} · {xp.xpIntoLevel}/{xp.xpForLevelSpan} XP
          </span>
        </span>
        <ChevronsUpDown size={14} className="text-[var(--text3)] flex-shrink-0" />
      </button>
    </div>
  );
}

export function Sidebar({
  state,
  floating = false,
  onNavigate,
}: {
  state: SidebarState;
  // Floating, it lies over dev mode's window (z-60) and the backdrop beside it
  floating?: boolean;
  onNavigate: () => void;
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { enabled: messagesEnabled, totalUnread } = useMessages();
  // What each row has unread; announcements and polls stay in the bell
  const { sections } = useNotifications();
  const isProd = import.meta.env.PROD;

  return (
    <aside
      aria-label={t('sidebar.label')}
      className={`fixed inset-y-0 left-0 ${floating ? 'z-[70]' : 'z-50'} w-[240px] flex flex-col bg-[var(--bg2)] border-r border-[var(--border)] transition-[transform,visibility] duration-200 ${PANEL[state]}`}
    >
      <div className="flex items-center h-12 px-4 flex-shrink-0">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center no-underline text-[var(--text)]"
        >
          <BrandMark className="[--mark:16px]" />
        </Link>
        <a
          href={SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('sidebar.source')}
          title={t('sidebar.source')}
          className="ml-auto flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)] text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition"
        >
          <GitHubMark />
        </a>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-2">
        <Section>
          {user && (
            <NavItem to="/" icon={House} label={t('nav.dashboard')} onNavigate={onNavigate} />
          )}
          <NavItem
            to="/courses"
            icon={BookOpen}
            label={t('nav.courses')}
            tag={coursesHaveNews() ? <NewTag /> : undefined}
            onNavigate={onNavigate}
          />
          <NavItem
            to="/algorithms"
            icon={Braces}
            label={t('nav.algorithms')}
            onNavigate={onNavigate}
          />
          {/* New for a while once launched; in preview Coming soon, opening
              only to whoever the feature rule lets in */}
          {canAccessFeature('projects', user?.role, isProd) ? (
            <NavItem
              to="/projects"
              icon={FolderKanban}
              label={t('nav.projects')}
              tag={
                isMarkedNew('projects') ? (
                  <NewTag />
                ) : PREVIEW_FEATURES.projects ? (
                  <ComingSoonTag />
                ) : undefined
              }
              onNavigate={onNavigate}
            />
          ) : (
            <LockedItem icon={FolderKanban} label={t('nav.projects')} />
          )}
          {user && (
            <NavItem
              to="/progress"
              icon={ChartNoAxesColumnIncreasing}
              label={t('nav.progress')}
              onNavigate={onNavigate}
            />
          )}
        </Section>

        <Section>
          <NavItem to="/almanac" icon={Library} label={t('nav.almanac')} onNavigate={onNavigate} />
          {/* New for a while once launched; in preview Coming soon, so students
              see it is on its way, opening only to whoever the feature rule
              lets in */}
          {canAccessFeature('books', user?.role, isProd) ? (
            <NavItem
              to="/books"
              icon={BookMarked}
              label={t('nav.books')}
              tag={
                isMarkedNew('books') ? (
                  <NewTag />
                ) : PREVIEW_FEATURES.books ? (
                  <ComingSoonTag />
                ) : undefined
              }
              onNavigate={onNavigate}
            />
          ) : (
            <LockedItem icon={BookMarked} label={t('nav.books')} />
          )}
          {user && <LaniakeaItem badge={sections.laniakea} onNavigate={onNavigate} />}
          {user &&
            (canAccessFeature('leaderboard', user.role, isProd) ? (
              <NavItem
                to="/leaderboard"
                icon={Trophy}
                label={t('nav.leaderboard')}
                onNavigate={onNavigate}
              />
            ) : (
              <LockedItem icon={Trophy} label={t('nav.leaderboard')} />
            ))}
        </Section>

        {user && (
          <Section>
            {messagesEnabled ? (
              <NavItem
                to="/messages"
                icon={Mail}
                label={t('messages.title')}
                badge={totalUnread}
                onNavigate={onNavigate}
              />
            ) : (
              <LockedItem icon={Mail} label={t('messages.title')} />
            )}
            {canAccessFeature('connections', user.role, isProd) ? (
              <NavItem
                to="/connections"
                icon={Users}
                label={t('connections.title')}
                badge={sections.connections}
                onNavigate={onNavigate}
              />
            ) : (
              <LockedItem icon={Users} label={t('connections.title')} />
            )}
          </Section>
        )}

        {user && (
          <Section>
            {canAccessFeature('tutorChat', user.role, isProd) ? (
              <TutorItem onNavigate={onNavigate} />
            ) : (
              <LockedItem icon={TutorFace} label={t('tutor.title')} />
            )}
          </Section>
        )}
      </nav>

      <div className="flex flex-col gap-px px-2 pt-2 pb-2 border-t border-[var(--border)] flex-shrink-0">
        {user ? (
          <>
            <NavItem
              to="/support"
              icon={LifeBuoy}
              label={t('topbar.support')}
              badge={sections.support.length}
              onNavigate={onNavigate}
            />
            <NavItem
              to="/settings"
              icon={Settings}
              label={t('topbar.settings')}
              onNavigate={onNavigate}
            />
            <div className="mt-1">
              <UserMenu onNavigate={onNavigate} />
            </div>
          </>
        ) : (
          <NavItem
            to="/getstarted"
            icon={LogIn}
            label={t('topbar.signIn')}
            onNavigate={onNavigate}
          />
        )}
      </div>
    </aside>
  );
}
