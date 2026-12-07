import { isFeatureOff, PREVIEW_FEATURES } from './features.js';

// The projects' pages are pre-rendered once Projects is launched; back in
// preview they'd be app-only again
const PROJECT_PATHS = ['/projects', '/projects/:language', '/projects/:language/:slug'];

// The forum's pages, a 404 like any unknown address while it is switched off
export const FORUM_PATHS = ['/forum', '/forum/c/:categorySlug', '/forum/t/:threadId'];

// The app's pages that only make sense inside the app: sign-in, the account,
// the community and the rest. They have no pre-rendered page and stay out of
// search results; the server sends them the app, and any address that's
// neither one of these nor a pre-rendered public page gets a 404.
// Written without the /ro prefix, which the server strips first.
export const APP_ONLY_PATHS = [
  '/getstarted',
  '/placement',
  '/interests',
  '/profile',
  '/settings',
  // where the email confirmation link lands, with its token
  '/confirm-email',
  '/usage',
  '/progress',
  '/rules',
  '/support',
  '/laniakea',
  ...(PREVIEW_FEATURES.projects ? PROJECT_PATHS : []),
  '/admin',
  // The web courses' card: a list of courses, each with its own pre-rendered page
  '/courses/web',
  '/leaderboard',
  '/messages',
  '/connections',
  ...(isFeatureOff('forum') ? [] : FORUM_PATHS),
  '/u/:userId',
];

export function isAppOnlyPath(pathname: string): boolean {
  const parts = pathname.split('/');
  return APP_ONLY_PATHS.some((pattern) => {
    const segments = pattern.split('/');
    return (
      segments.length === parts.length &&
      segments.every((seg, i) => (seg.startsWith(':') ? parts[i] !== '' : seg === parts[i]))
    );
  });
}
