import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Avatar } from '../components/ui/Avatar';
import { EmailBadge } from '../components/ui/EmailBadge';
import { RankCrown } from '../components/gamification/RankCrown';
import { CROWNS } from '../components/gamification/crowns';
import { useAuth } from '../context/AuthContext';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer } from '../components/layout/PageContainer';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { Segmented } from '../components/ui/Segmented';
import { canAccessFeature } from '@cyberstars/shared/features';
import { assignableRoles, isStaff, type UserRole } from '@cyberstars/shared/auth';
import { useCurriculum } from '../context/CurriculumContext';
import { ActivityHeatmap } from '../components/gamification/ActivityHeatmap';
import { bucketByLocalDay } from '../components/gamification/heatmap-utils';
import { Badge } from '../components/gamification/Badge';
import { badgeLabel, badgeDescription } from '../components/gamification/badgeMeta';
import { courseTitle } from '../constants/courses';
import * as userService from '../services/userService';
import * as connectionsService from '../services/connectionsService';
import * as blocksService from '../services/blocksService';
import * as adminService from '../services/adminService';
import { BlockDialog } from '../components/messages/ConfirmDialog';
import { useMessages } from '../context/MessagesContext';
import { ApiClientError } from '../services/apiClient';
import type { PublicProfile } from '@cyberstars/shared/profile';
import { badgeId, type BadgeRef } from '@cyberstars/shared/badges';
import type { ConnectionRelation } from '@cyberstars/shared/connections';
import type { Course } from '@cyberstars/shared/lesson';

// Resolve a course's completed slugs to lesson titles (via the loaded
// curriculum), ordered by the lesson's position in the course. Falls back to the
// raw slug for anything the curriculum doesn't know about.
function completedLessonTitles(course: Course | undefined, slugs: string[]): string[] {
  if (!course) return slugs;
  const bySlug = new Map(course.lessons.map((l) => [l.slug, l]));
  return slugs
    .map((slug) => bySlug.get(slug) ?? { slug, title: slug, sortOrder: Number.MAX_SAFE_INTEGER })
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((l) => l.title);
}

function CompletedCourses({ courses }: { courses: { courseKey: string; lessons: string[] }[] }) {
  const { t } = useTranslation();
  const { courses: curriculum } = useCurriculum();
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div className="py-4 border-b border-[var(--border)]">
      <div className="text-[11px] text-[var(--text3)] tracking-[0.5px] uppercase mb-2">
        {t('publicProfile.completedCourses')}
      </div>
      <div className="flex flex-col gap-1.5">
        {courses.map(({ courseKey, lessons }) => {
          const isOpen = expanded.has(courseKey);
          const titles = isOpen
            ? completedLessonTitles(
                curriculum.find((c) => c.key === courseKey),
                lessons,
              )
            : [];
          return (
            <div key={courseKey}>
              <button
                onClick={() => toggle(courseKey)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--accent)]/10 hover:bg-[var(--accent)]/20 transition cursor-pointer text-left"
              >
                <span className="text-[13px] font-semibold text-[var(--text)] flex-1 min-w-0 truncate">
                  {courseTitle(courseKey)}
                </span>
                <span className="text-[11px] tabular-nums text-[var(--text3)]">
                  {lessons.length}
                </span>
                <span
                  className={`text-[10px] text-[var(--text3)] transition-transform ${isOpen ? 'rotate-90' : ''}`}
                >
                  ▶
                </span>
              </button>
              {isOpen && (
                <ul className="mt-1 mb-1 pl-8 pr-2 flex flex-col gap-0.5">
                  {titles.map((title, i) => (
                    <li
                      key={i}
                      className="text-[12px] text-[var(--text2)] flex items-baseline gap-1.5"
                    >
                      <span className="text-[var(--accent)] text-[10px]">✓</span>
                      <span className="min-w-0 break-words">{title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PublicProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { user, isLoading: authLoading } = useAuth();
  const { courses: curriculum } = useCurriculum();
  // A part badge is named by its part, the others by their course or project language
  const badgeName = (b: BadgeRef) =>
    b.kind === 'part'
      ? (curriculum.flatMap((c) => c.parts ?? []).find((p) => p.key === b.key)?.title ?? b.key)
      : courseTitle(b.key);
  // Logged-in only (no guests): profiles ride the leaderboard gate.
  const canAccess = !!user && canAccessFeature('leaderboard', user.role, import.meta.env.PROD);
  // Messaging needs an identity: without the user check a logged-out visitor
  // would see a Send Message button whose request can only 401.
  const canMessage = !!user && canAccessFeature('messaging', user.role, import.meta.env.PROD);
  const canConnect = canAccessFeature('connections', user?.role, import.meta.env.PROD);

  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<'notFound' | 'generic' | null>(null);
  const [relation, setRelation] = useState<ConnectionRelation>('none');
  const [connecting, setConnecting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const { refresh: refreshInbox } = useMessages();
  const [blockedByMe, setBlockedByMe] = useState(false);
  const [confirmingBlock, setConfirmingBlock] = useState(false);
  const [unblocking, setUnblocking] = useState(false);
  const [changingRole, setChangingRole] = useState(false);

  // Client-side guard is UX only; the API is server-authoritative.
  useEffect(() => {
    if (authLoading) return;
    if (!canAccess) navigate('/');
  }, [authLoading, canAccess, navigate]);

  useEffect(() => {
    if (authLoading || !canAccess) return;
    const id = Number(userId);
    if (!Number.isInteger(id) || id <= 0) {
      setError('notFound'); // eslint-disable-line react-hooks/set-state-in-effect
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActionError(null);
    userService
      .getPublicProfile(id)
      .then((p) => {
        if (!cancelled) {
          setProfile(p);
          setRelation(p.connectionRelation);
          setBlockedByMe(p.blockedByMe);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const status = (err as { status?: number }).status;
        setError(status === 404 ? 'notFound' : 'generic');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [userId, authLoading, canAccess]);

  // Opens a draft; the conversation is created only by the first message
  const startConversation = () => {
    if (!profile) return;
    const { userId: id, name, avatarUrl, staff } = profile;
    navigate('/messages', { state: { draftWith: { id, name, avatarUrl, staff } } });
  };

  const sendConnectionRequest = async () => {
    if (!profile) return;
    setConnecting(true);
    setActionError(null);
    try {
      await connectionsService.sendRequest(profile.userId);
      setRelation('pending_outgoing');
    } catch (err) {
      setActionError(
        err instanceof Error && err.message ? err.message : t('common.somethingWrong'),
      );
      // 409: the two are already connected or a request is pending, maybe one
      // the other person sent, so ask which instead of guessing
      if (err instanceof ApiClientError && err.status === 409) {
        const fresh = await userService.getPublicProfile(profile.userId).catch(() => null);
        if (fresh) setRelation(fresh.connectionRelation);
      }
    } finally {
      setConnecting(false);
    }
  };

  // The block also ended any connection or request between the two
  const block = async () => {
    if (!profile) return;
    await blocksService.block(profile.userId);
    setConfirmingBlock(false);
    setBlockedByMe(true);
    setRelation('none');
    setActionError(null);
    refreshInbox(); // their conversation leaves the inbox
  };

  const unblock = async () => {
    if (!profile) return;
    setUnblocking(true);
    setActionError(null);
    try {
      await blocksService.unblock(profile.userId);
      setBlockedByMe(false);
      refreshInbox(); // their conversation comes back
    } catch (err) {
      setActionError(
        err instanceof Error && err.message ? err.message : t('common.somethingWrong'),
      );
    } finally {
      setUnblocking(false);
    }
  };

  // An admin changes someone's role here; the server checks it again
  const roles = profile && !profile.isSelf ? assignableRoles(user?.role, profile.role) : [];
  const changeRole = async (role: UserRole) => {
    if (!profile || changingRole || role === profile.role) return;
    setChangingRole(true);
    setActionError(null);
    try {
      await adminService.updateUserRole(profile.userId, role);
      setProfile({ ...profile, role, staff: isStaff(role) });
    } catch (err) {
      setActionError(
        err instanceof Error && err.message ? err.message : t('common.somethingWrong'),
      );
    } finally {
      setChangingRole(false);
    }
  };

  const activityCounts = useMemo(
    () => bucketByLocalDay(profile?.activity ?? []),
    [profile?.activity],
  );

  const memberSinceLabel = profile
    ? new Date(profile.memberSince).toLocaleDateString(i18n.resolvedLanguage ?? 'en', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const statCells: { key: string; value: React.ReactNode; label: string }[] = [];
  if (profile?.stats) {
    statCells.push({
      key: 'lessons',
      value: profile.stats.lessonsDone,
      label: t('profile.lessonsDone'),
    });
    statCells.push({
      key: 'courses',
      value: profile.stats.activeCourses,
      label: t('profile.activeCourses'),
    });
  }
  if (profile?.progress) {
    statCells.push({ key: 'badges', value: profile.progress.badges, label: t('profile.badges') });
  }
  if (profile?.stats) {
    statCells.push({
      key: 'streak',
      value: <>{profile.stats.streak}</>,
      label: t('profile.streak'),
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
      <Topbar />
      <PageContainer width="narrow">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <LoadingSpinner />
          </div>
        ) : error || !profile ? (
          <div className="text-center text-[var(--text3)] py-16">
            {t(error === 'notFound' ? 'publicProfile.notFound' : 'publicProfile.error')}
          </div>
        ) : (
          <div className="w-full max-w-[520px] rounded-[var(--radius)] panel px-6 py-6">
            {/* Header */}
            <div className="flex items-center gap-5 pb-5 border-b border-[var(--border)]">
              <div className="relative flex-shrink-0">
                <Avatar url={profile.avatarUrl} userId={profile.userId} size={80} />
                <EmailBadge confirmed={profile.emailConfirmed} />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-[22px] font-bold tracking-[-0.3px] truncate">{profile.name}</h1>
                {memberSinceLabel && (
                  <p className="text-[11px] text-[var(--text3)] mt-0.5">
                    {t('profile.memberSince', { date: memberSinceLabel })}
                  </p>
                )}
                {profile.status && (
                  <p className="text-[11px] text-[var(--accent)] mt-1">{profile.status}</p>
                )}
              </div>
              {/* A top ten place wears its leaderboard crown; rank is null at 0 XP or with progress hidden */}
              {profile.progress?.rank != null && profile.progress.rank <= CROWNS.length && (
                <span
                  className="flex-shrink-0"
                  title={t('leaderboard.place', { rank: profile.progress.rank })}
                  data-testid="profile-crown"
                >
                  <RankCrown rank={profile.progress.rank} />
                </span>
              )}
            </div>

            {profile.bio && (
              <p className="py-4 border-b border-[var(--border)] text-[13px] text-[var(--text2)] whitespace-pre-wrap break-words">
                {profile.bio}
              </p>
            )}

            {/* Level & XP */}
            {profile.progress && (
              <div className="py-4 border-b border-[var(--border)] flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-[15px] font-bold text-[var(--accent)]">
                    {t('level.label', { n: profile.progress.level })}
                  </span>
                  <span className="text-[13px] font-semibold text-[var(--text)]">
                    {t(profile.progress.titleKey)}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[12px] text-[var(--text3)] tabular-nums">
                  {profile.progress.rank != null && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[var(--border)] bg-[var(--accent)]/10 text-[var(--accent)] font-semibold"
                      title={t('publicProfile.rank', { n: profile.progress.rank })}
                    >
                      #{profile.progress.rank}
                    </span>
                  )}
                  <span>
                    {profile.progress.totalXp} {t('profile.xp')}
                  </span>
                </div>
              </div>
            )}

            {/* Stat grid: cells depend on which sections are visible */}
            {statCells.length > 0 && (
              <div
                className="grid border-b border-[var(--border)]"
                style={{ gridTemplateColumns: `repeat(${statCells.length}, minmax(0, 1fr))` }}
              >
                {statCells.map((cell, i) => (
                  <div
                    key={cell.key}
                    className={`py-4 text-center ${i > 0 ? 'border-l border-[var(--border)]' : ''}`}
                  >
                    <div className="text-[24px] font-bold">{cell.value}</div>
                    <div className="text-[11px] text-[var(--text3)] tracking-[0.5px] mt-0.5">
                      {cell.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Earned badges */}
            {profile.progress && profile.progress.badgeList.length > 0 && (
              <div className="py-4 border-b border-[var(--border)]">
                <div className="text-[11px] text-[var(--text3)] tracking-[0.5px] uppercase mb-2">
                  {t('profile.badges')}
                </div>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-2.5">
                  {profile.progress.badgeList.map((b) => (
                    <Badge
                      key={badgeId(b)}
                      badge={b}
                      label={badgeLabel(t, b, badgeName(b))}
                      earned
                      description={badgeDescription(t, b, badgeName(b))}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Completed courses: expandable per-course lesson lists */}
            {profile.stats && profile.stats.courses.length > 0 && (
              <CompletedCourses courses={profile.stats.courses} />
            )}

            {/* Activity heatmap */}
            {profile.activity && (
              <div className="py-4 border-b border-[var(--border)]">
                <ActivityHeatmap activityCounts={activityCounts} />
              </div>
            )}

            {/* Connections */}
            {profile.connections && profile.connections.count > 0 && (
              <div className="py-4 border-b border-[var(--border)]">
                <div className="text-[11px] text-[var(--text3)] tracking-[0.5px] uppercase mb-2">
                  {t('connections.title')}{' '}
                  <span className="text-[var(--accent)] tabular-nums">
                    ({profile.connections.count})
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {profile.connections.users.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => navigate(`/u/${c.id}`)}
                      className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--accent)]/10 hover:bg-[var(--accent)]/20 transition cursor-pointer text-left"
                    >
                      <Avatar url={c.avatarUrl} userId={c.id} size={24} />
                      <span className="text-[13px] font-semibold text-[var(--text)] truncate">
                        {c.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Role: only for an admin, who may change it */}
            {roles.length > 0 && (
              <div className="py-4 border-b border-[var(--border)] flex items-center justify-between gap-3">
                <span className="text-[11px] text-[var(--text3)] tracking-[0.5px] uppercase">
                  {t('publicProfile.role')}
                </span>
                <Segmented
                  value={profile.role}
                  options={roles}
                  onChange={changeRole}
                  optionLabel={(r) => t(`forum.roles.${r}`)}
                  ariaLabel={t('publicProfile.role')}
                />
              </div>
            )}

            {/* Actions */}
            <div className="pt-5 flex items-center gap-3">
              {profile.isSelf ? (
                <>
                  <button onClick={() => navigate('/profile')} className="btn btn-primary">
                    {t('publicProfile.editProfile')}
                  </button>
                  <button onClick={() => navigate('/settings')} className="btn btn-secondary">
                    {t('publicProfile.settings')}
                  </button>
                </>
              ) : blockedByMe ? (
                <button onClick={unblock} disabled={unblocking} className="btn btn-secondary">
                  {t('block.unblock')}
                </button>
              ) : (
                <>
                  {canMessage && (
                    <button onClick={startConversation} className="btn btn-primary">
                      {t('publicProfile.sendMessage')}
                    </button>
                  )}
                  {canConnect && relation === 'none' && (
                    <button
                      onClick={sendConnectionRequest}
                      disabled={connecting}
                      className="btn btn-secondary"
                    >
                      {t('publicProfile.connect')}
                    </button>
                  )}
                  {canConnect && relation === 'pending_outgoing' && (
                    <span className="px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--text3)] text-[13px] font-semibold">
                      {t('publicProfile.requestSent')}
                    </span>
                  )}
                  {canConnect && relation === 'pending_incoming' && (
                    <button onClick={() => navigate('/connections')} className="btn btn-secondary">
                      {t('publicProfile.respondRequest')}
                    </button>
                  )}
                  {canConnect && relation === 'connected' && (
                    <span className="px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--accent)]/10 text-[var(--accent)] text-[13px] font-semibold">
                      {t('publicProfile.connected')} ✓
                    </span>
                  )}
                  {!profile.staff && (
                    <button
                      onClick={() => setConfirmingBlock(true)}
                      className="ml-auto text-[12px] text-[var(--text3)] hover:text-[var(--error)] bg-transparent border-none cursor-pointer"
                    >
                      {t('block.block')}
                    </button>
                  )}
                </>
              )}
            </div>
            {confirmingBlock && (
              <BlockDialog
                name={profile.name}
                onConfirm={block}
                onClose={() => setConfirmingBlock(false)}
              />
            )}
            {actionError && (
              <p role="alert" className="pt-3 text-[12px] text-[var(--error)]">
                {actionError}
              </p>
            )}
          </div>
        )}
      </PageContainer>
    </div>
  );
}
