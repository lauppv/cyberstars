import type { CodeLanguage } from './constants.js';
import type { Interest } from './interests.js';
import type { PlacementLevel } from './placement.js';

export type UserRole = 'USER' | 'MODERATOR' | 'ADMIN' | 'FOUNDER';

// Admin-level privilege. FOUNDER is a superset of ADMIN, so every admin-gated
// check must accept both. Use this instead of `role === 'ADMIN'` everywhere a
// capability (not the exact role) is what matters.
export function isAdmin(role: UserRole | undefined | null): boolean {
  return role === 'ADMIN' || role === 'FOUNDER';
}

// The team: moderators, admins and the founder. A student can't block them, so
// a word from the team about the rules always gets through.
export function isStaff(role: UserRole | undefined | null): boolean {
  return role === 'MODERATOR' || isAdmin(role);
}

// The roles an actor may give another account, empty when they can't change
// it: the founder gives any role but founder, a plain admin only User or
// Moderator and never to an admin, and nobody touches the founder. The server
// checks the same (admin.controller.ts updateUserRole).
export function assignableRoles(actor: UserRole | undefined | null, target: UserRole): UserRole[] {
  if (!isAdmin(actor) || target === 'FOUNDER') return [];
  if (actor === 'FOUNDER') return ['USER', 'MODERATOR', 'ADMIN'];
  return target === 'ADMIN' ? [] : ['USER', 'MODERATOR'];
}

export interface AuthenticatedUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
  bio: string | null;
  status: string | null;
  statusExpiresAt: string | null;
  pendingEmail: string | null;
  // Whether the email was proven to be the account's (CYB-135); until it is,
  // every page asks for it
  emailConfirmed: boolean;
  // A confirmation link was sent and waits; false for an account made before
  // links were sent, which has to ask for one
  confirmLinkSent: boolean;
  createdAt: string;
  showBio: boolean;
  showStats: boolean;
  showProgress: boolean;
  showConnections: boolean;
  // When the first-lesson tour was finished; null holds the account on it.
  onboardedAt: string | null;
  // From the landing page's placement test; null when it wasn't taken.
  placementLevel: PlacementLevel | null;
  // What they want to learn, from the screen after the tour; null until asked.
  interests: Interest[] | null;
  // The language picked last on a course taught in Python, Java and C, which
  // its lessons open in; null until one is picked.
  codeLanguage: CodeLanguage | null;
  // Messages show :) and :D as emoji; off, as typed. On for a new account.
  showEmoji: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  placementScore?: number;
  // the page's language, which the confirmation email is written in
  lang?: 'en' | 'ro';
}
