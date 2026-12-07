import type { ReactNode } from 'react';
import { Navigate, matchPath, useLocation } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { CONFIRM_EMAIL_PATH } from '../../constants/confirmEmail';
import { isFeatureOff } from '@cyberstars/shared/features';
import { FORUM_PATHS } from '@cyberstars/shared/routes';

// The only pages a guest can open: the welcome page, the placement test,
// sign-in, the courses, algorithm challenges and projects they can run code in
// (their runs share one guest budget), the Almanac, and the page the email
// confirmation link opens, often on another device. Every other page, a new
// one included, takes an account.
const GUEST_PATHS = [
  '/',
  '/getstarted',
  '/placement',
  '/courses',
  '/courses/:course',
  '/algorithms',
  '/algorithms/:lang',
  '/lesson/:category/:lesson',
  '/projects',
  '/projects/:language',
  '/projects/:language/:slug',
  '/almanac',
  '/almanac/:slug',
  CONFIRM_EMAIL_PATH,
];

// A switched-off feature's pages are not found, for a guest as for a student,
// so they open (the router shows the not-found page) rather than ask to sign in
function offPaths(): string[] {
  return isFeatureOff('forum') ? FORUM_PATHS : [];
}

// Sends a guest from any other page to sign-in, which brings them back once
// they log in. Until the app knows who is signed in it shows nothing there, so
// a student who reloads isn't sent away and a guest never sees the page.
export function GuestGate({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const { pathname, search } = useLocation();
  if (user || [...GUEST_PATHS, ...offPaths()].some((path) => matchPath(path, pathname))) {
    return <>{children}</>;
  }
  if (isLoading) return null;
  return <Navigate to="/getstarted" replace state={{ from: pathname + search }} />;
}
