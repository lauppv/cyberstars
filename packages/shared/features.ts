import { featureRule, type OffFlags, type PreviewFlags } from '@cyberstars-framework/access/rules';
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
  | 'forum';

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
  gitCourse: true,
  // The Embedded Programming course (EMBEDDED_COURSE_KEY): while in preview
  // its card opens for admins and the founder only, it is listed nowhere else
  // (isClosedCourse), and its build route (#750) answers them only
  embeddedCourse: true,
  projects: false,
  forum: false,
};

// Features switched off for everyone, admins and dev included: the UI shows no
// trace of them (no locked row, no "Coming soon") and their routes answer 404.
// The code, tables and tests stay, so turning one back on is a single edit:
// flip its value to `false`.
export const OFF_FEATURES: OffFlags<FeatureKey> = {
  // Hidden until there are enough students for it to feel alive (#622)
  forum: true,
};

export function isFeatureOff(feature: FeatureKey): boolean {
  return OFF_FEATURES[feature] === true;
}

// Shared access rule (the access package's, over CyberStars' features and its
// admins and founder), used identically by the server (isProd = NODE_ENV ===
// 'production') and the client (isProd = import.meta.env.PROD) so UI gating and
// API gating can never disagree.
export const canAccessFeature = featureRule<FeatureKey, UserRole>({
  preview: PREVIEW_FEATURES,
  off: OFF_FEATURES,
  isAdmin,
});
