import { featureRule, type PreviewFlags } from '@cyberstars-framework/access/rules';
import { isAdmin, type UserRole } from './auth.js';

export type FeatureKey =
  | 'leaderboard'
  | 'messaging'
  | 'notifications'
  | 'connections'
  | 'tutorChat'
  | 'webDevelopment'
  | 'gitCourse'
  | 'embeddedCourse'
  | 'projects'
  | 'books';

// Features that are "preview": live in the code, but on production only ADMINs
// can reach them; everyone else sees a "Coming Soon" treatment and the routes
// answer 404. On dev (isProd === false) they are open to everyone so the whole
// team can build and test them. To launch a feature publicly, flip its value to
// `false`, a single edit, no refactor.
export const PREVIEW_FEATURES: PreviewFlags<FeatureKey> = {
  leaderboard: false,
  messaging: false,
  notifications: false,
  connections: false,
  tutorChat: false,
  // The Web Development card and its courses (WEB_COURSE_KEYS): while in
  // preview the card opens for admins and the founder only, and the courses
  // are listed nowhere else (isClosedCourse)
  webDevelopment: false,
  // The Git course (GIT_COURSE_KEY): while in preview its card opens for
  // admins and the founder only, and it is listed nowhere else
  // (isClosedCourse)
  gitCourse: false,
  // The Embedded Programming course (EMBEDDED_COURSE_KEY): while in preview
  // its card opens for admins and the founder only, it is listed nowhere else
  // (isClosedCourse), and its build route (#750) answers them only
  embeddedCourse: false,
  projects: false,
  // The Books (/books, #827): while in preview the sidebar row and the pages
  // open for admins and the founder only; the book of a course in preview
  // stays hidden like the course (isClosedCourse)
  books: false,
};

// Shared access rule (the access package's, over CyberStars' features and its
// admins and founder), used identically by the server (isProd = NODE_ENV ===
// 'production') and the client (isProd = import.meta.env.PROD) so UI gating and
// API gating can never disagree.
export const canAccessFeature = featureRule<FeatureKey, UserRole>({
  preview: PREVIEW_FEATURES,
  isAdmin,
});
