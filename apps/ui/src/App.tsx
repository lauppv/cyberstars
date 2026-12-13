import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CurriculumProvider } from './context/CurriculumContext';
import { ProgressProvider } from './context/ProgressContext';
import { NotificationProvider } from './context/NotificationContext';
import { UserSocketProvider } from './context/UserSocketContext';
import { MessagesProvider } from './context/MessagesContext';
import { GuestSignupPromptProvider } from './context/GuestSignupPromptContext';
import { UsageProvider } from './context/UsageContext';
import { TutorProvider } from './context/TutorContext';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { AppShell } from './components/layout/AppShell';
import { TourGate } from './components/tour/TourGate';
import { GuestGate } from './components/layout/GuestGate';
import { MaintenanceScreen } from './components/layout/MaintenanceScreen';
import { SessionEndedNotice } from './components/layout/SessionEndedNotice';
import { EmailConfirmBanner } from './components/layout/EmailConfirmBanner';
import { CONFIRM_EMAIL_PATH } from './constants/confirmEmail';
import { usePresence } from './hooks/usePresence';
import { usePageViews } from './hooks/usePageViews';
import { useGuestSteps } from './hooks/useGuestSteps';
import { HomePage } from './pages/HomePage';
import { langFromPath } from './i18n';
import { appPath, withBase } from './basePath';
import { isFeatureOff } from '@cyberstars/shared/features';

// HomePage stays eager; it's the landing route, so splitting it would only add a
// spinner to the first paint. Every other route is code-split into its own chunk,
// fetched on navigation instead of shipping in the initial bundle. Pages use named
// exports, so each loader maps the named export onto the default lazy() expects.
const AuthPage = lazy(() => import('./pages/AuthPage').then((m) => ({ default: m.AuthPage })));
const PlacementPage = lazy(() =>
  import('./pages/PlacementPage').then((m) => ({ default: m.PlacementPage })),
);
const InterestsPage = lazy(() =>
  import('./pages/InterestsPage').then((m) => ({ default: m.InterestsPage })),
);
const CoursesPage = lazy(() =>
  import('./pages/CoursesPage').then((m) => ({ default: m.CoursesPage })),
);
const AlgorithmsPage = lazy(() =>
  import('./pages/AlgorithmsPage').then((m) => ({ default: m.AlgorithmsPage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ProjectPage = lazy(() =>
  import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })),
);
const LessonPage = lazy(() =>
  import('./pages/LessonPage').then((m) => ({ default: m.LessonPage })),
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const ForumPage = lazy(() => import('./pages/ForumPage').then((m) => ({ default: m.ForumPage })));
// Switched off, the forum's addresses fall to the not-found page
const forumOn = !isFeatureOff('forum');
const AlmanacPage = lazy(() =>
  import('./pages/AlmanacPage').then((m) => ({ default: m.AlmanacPage })),
);
const LaniakeaPage = lazy(() =>
  import('./pages/laniakea/LaniakeaPage').then((m) => ({ default: m.LaniakeaPage })),
);
const RulesPage = lazy(() => import('./pages/RulesPage').then((m) => ({ default: m.RulesPage })));
const UsagePage = lazy(() => import('./pages/UsagePage').then((m) => ({ default: m.UsagePage })));
const ProgressPage = lazy(() =>
  import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage })),
);
const SupportPage = lazy(() =>
  import('./pages/SupportPage').then((m) => ({ default: m.SupportPage })),
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const LeaderboardPage = lazy(() =>
  import('./pages/LeaderboardPage').then((m) => ({ default: m.LeaderboardPage })),
);
const MessagesPage = lazy(() =>
  import('./pages/MessagesPage').then((m) => ({ default: m.MessagesPage })),
);
const PublicProfilePage = lazy(() =>
  import('./pages/PublicProfilePage').then((m) => ({ default: m.PublicProfilePage })),
);
const ConfirmEmailPage = lazy(() =>
  import('./pages/ConfirmEmailPage').then((m) => ({ default: m.ConfirmEmailPage })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const ConnectionsPage = lazy(() =>
  import('./pages/ConnectionsPage').then((m) => ({ default: m.ConnectionsPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function PageViews() {
  usePageViews();
  useGuestSteps();
  return null;
}

function Presence() {
  const { user, isLoading } = useAuth();
  usePresence(isLoading ? undefined : (user?.id ?? null));
  return null;
}

// Romanian pages live under /ro. As the router's base it stays out of every
// route and link in the app, which keep working in both languages unchanged.
// A pull request's preview adds its folder in front (basePath.ts)
const basename =
  withBase(langFromPath(appPath(window.location.pathname)) === 'ro' ? '/ro' : '') || undefined;

function App() {
  return (
    <BrowserRouter basename={basename}>
      <MaintenanceScreen />
      <AuthProvider>
        <Presence />
        <SessionEndedNotice />
        <CurriculumProvider>
          <ProgressProvider>
            <UserSocketProvider>
              <NotificationProvider>
                <MessagesProvider>
                  <GuestSignupPromptProvider>
                    <UsageProvider>
                      <PageViews />
                      <EmailConfirmBanner />
                      <TutorProvider>
                        <AppShell>
                          <Suspense
                            fallback={
                              <div className="h-screen flex items-center justify-center bg-transparent">
                                <LoadingSpinner />
                              </div>
                            }
                          >
                            <GuestGate>
                              <TourGate>
                                <Routes>
                                  <Route path="/" element={<HomePage />} />
                                  <Route path="/getstarted" element={<AuthPage />} />
                                  <Route path="/placement" element={<PlacementPage />} />
                                  <Route path="/interests" element={<InterestsPage />} />
                                  <Route path="/courses" element={<CoursesPage />} />
                                  <Route path="/courses/:course" element={<CoursesPage />} />
                                  <Route path="/algorithms" element={<AlgorithmsPage />} />
                                  <Route path="/algorithms/:lang" element={<AlgorithmsPage />} />
                                  <Route path="/projects" element={<ProjectsPage />} />
                                  <Route path="/projects/:language" element={<ProjectsPage />} />
                                  <Route
                                    path="/projects/:language/:slug"
                                    element={<ProjectPage />}
                                  />
                                  <Route
                                    path="/lesson/:category/:lesson"
                                    element={<LessonPage />}
                                  />
                                  <Route path="/profile" element={<ProfilePage />} />
                                  {forumOn && (
                                    <>
                                      <Route path="/forum" element={<ForumPage />} />
                                      <Route
                                        path="/forum/c/:categorySlug"
                                        element={<ForumPage />}
                                      />
                                      <Route path="/forum/t/:threadId" element={<ForumPage />} />
                                    </>
                                  )}
                                  <Route path="/almanac" element={<AlmanacPage />} />
                                  <Route path="/almanac/:slug" element={<AlmanacPage />} />
                                  <Route path="/laniakea" element={<LaniakeaPage />} />
                                  <Route path="/rules" element={<RulesPage />} />
                                  <Route path="/usage" element={<UsagePage />} />
                                  <Route path="/progress" element={<ProgressPage />} />
                                  <Route path="/support" element={<SupportPage />} />
                                  <Route path="/admin" element={<AdminPage />} />
                                  <Route path="/leaderboard" element={<LeaderboardPage />} />
                                  <Route path="/messages" element={<MessagesPage />} />
                                  <Route path="/u/:userId" element={<PublicProfilePage />} />
                                  <Route path="/settings" element={<SettingsPage />} />
                                  <Route path={CONFIRM_EMAIL_PATH} element={<ConfirmEmailPage />} />
                                  <Route path="/connections" element={<ConnectionsPage />} />
                                  <Route path="*" element={<NotFoundPage />} />
                                </Routes>
                              </TourGate>
                            </GuestGate>
                          </Suspense>
                        </AppShell>
                      </TutorProvider>
                    </UsageProvider>
                  </GuestSignupPromptProvider>
                </MessagesProvider>
              </NotificationProvider>
            </UserSocketProvider>
          </ProgressProvider>
        </CurriculumProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
