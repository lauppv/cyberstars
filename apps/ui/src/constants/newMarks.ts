import { PREVIEW_FEATURES, type FeatureKey } from '@cyberstars/shared/features';
import { isClosedCourse } from '@cyberstars/shared/constants';

// What the app marks New for a while after it launches: Web Development (its
// card on Courses and the sidebar's Courses row), Projects (its row), a
// course behind a feature (its card on Courses) and a feature the landing page
// lists. Taking a key out takes its marks away
const MARKED_NEW: readonly FeatureKey[] = ['gitCourse'];

// New only once launched: while in preview it says Coming soon instead
export function isMarkedNew(feature: FeatureKey): boolean {
  return MARKED_NEW.includes(feature) && !PREVIEW_FEATURES[feature];
}

// Courses that got new lessons, marked on their card on Courses for a while
// with "New lessons": Linux, rebuilt as a story (#602). Taking a key out
// takes its mark away
const NEW_LESSONS: readonly string[] = ['linux'];

export function hasNewLessons(courseKey: string): boolean {
  return NEW_LESSONS.includes(courseKey) && !isClosedCourse(courseKey);
}

// The yellow every New mark shares: a card's pill, a sidebar row's tag
export const NEW_TONE = 'bg-[#facc15] text-[#1a1a1a]';
