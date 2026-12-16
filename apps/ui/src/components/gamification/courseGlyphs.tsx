import type { ReactNode } from 'react';
import { baseLanguage } from '@cyberstars/shared/constants';

// Course symbol, drawn in a 100x100 box centered on 0,0 with the stroke from the parent
// The Web Development card and the course under it share a glyph
const WEB_GLYPH = <path d="M-8 -12 L-18 0 L-8 12 M8 -12 L18 0 L8 12 M4 -16 L-4 16" />;

const GLYPHS: Record<string, ReactNode> = {
  python: (
    <>
      <path d="M-14 14 Q-14 2 0 2 Q14 2 14 -10" />
      <circle cx="14" cy="-12" r="4" fill="currentColor" stroke="none" />
      <path d="M18 -12 l4 -2 M18 -12 l4 2" />
    </>
  ),
  c: (
    <>
      <path d="M10.7 -4.2 L16.2 -2.9 L16.2 2.9 L10.7 4.2 L10.5 4.6 L13.5 9.4 L9.4 13.5 L4.6 10.5 L4.2 10.7 L2.9 16.2 L-2.9 16.2 L-4.2 10.7 L-4.6 10.5 L-9.4 13.5 L-13.5 9.4 L-10.5 4.6 L-10.7 4.2 L-16.2 2.9 L-16.2 -2.9 L-10.7 -4.2 L-10.5 -4.6 L-13.5 -9.4 L-9.4 -13.5 L-4.6 -10.5 L-4.2 -10.7 L-2.9 -16.2 L2.9 -16.2 L4.2 -10.7 L4.6 -10.5 L9.4 -13.5 L13.5 -9.4 L10.5 -4.6 Z" />
      <circle cx="0" cy="0" r="5" />
    </>
  ),
  java: (
    <>
      <path d="M-14 -3 H10 V5 A10 10 0 0 1 0 15 H-4 A10 10 0 0 1 -14 5 Z" />
      <path d="M10 0 H13 A5 5 0 0 1 13 10 H9" />
      <path d="M-6 -8 C-9 -12 -3 -14 -6 -18 M2 -8 C-1 -12 5 -14 2 -18" />
    </>
  ),
  linux: (
    <>
      <rect x="-18" y="-14" width="36" height="28" rx="4" />
      <path d="M-10 -5 L-4 0 L-10 5 M0 6 H10" />
    </>
  ),
  // Three lines, the outer two joining the middle one at different heights:
  // work on branches coming back together
  git: (
    <>
      <path d="M0 18 V-18 M-12 18 V8 C-12 0 0 0 0 -8 M12 18 V14 C12 8 0 8 0 2" />
      <circle cx="0" cy="-18" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="-12" cy="18" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="0" cy="18" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18" r="3.4" fill="currentColor" stroke="none" />
    </>
  ),
  // A chip with three pins on each side, its first pin marked
  embedded: (
    <>
      <rect x="-11" y="-15" width="22" height="30" rx="2" />
      <path d="M-11 -8 H-18 M-11 0 H-18 M-11 8 H-18 M11 -8 H18 M11 0 H18 M11 8 H18" />
      <circle cx="-5" cy="-9" r="2.2" fill="currentColor" stroke="none" />
    </>
  ),
  'trees-graphs': (
    <>
      <circle cx="0" cy="-12" r="5" />
      <circle cx="-12" cy="10" r="5" />
      <circle cx="12" cy="10" r="5" />
      <path d="M-2.5 -7.5 L-9.5 5.5 M2.5 -7.5 L9.5 5.5 M-7 10 H7" />
    </>
  ),
  web: WEB_GLYPH,
  'web-dev': WEB_GLYPH,
};

// Unknown courses get a star
const FALLBACK_GLYPH = (
  <path d="M0 -17 L5 -6 L16 -5 L8 3 L10 15 L0 9 L-10 15 L-8 3 L-16 -5 L-5 -6 Z" />
);

// algo-python draws python's symbol
export function courseGlyph(courseKey: string): ReactNode {
  return GLYPHS[baseLanguage(courseKey)] ?? FALLBACK_GLYPH;
}

// A part's symbol is the page the student builds in it
const PART_GLYPHS: Record<string, ReactNode> = {
  'station-home': <path d="M-16 -1 L0 -15 L16 -1 M-11 -5 V15 H11 V-5 M-4 15 V5 H4 V15" />,
  'crew-directory': (
    <>
      <circle cx="-6" cy="-6" r="5.5" />
      <path d="M-17 14 A11 11 0 0 1 5 14" />
      <circle cx="10" cy="-9" r="4.5" />
      <path d="M7 2 A9 9 0 0 1 19 11" />
    </>
  ),
  'flight-schedule': (
    <>
      <rect x="-17" y="-14" width="34" height="28" rx="3" />
      <path d="M-17 -5 H17 M-17 4 H17 M-6 -14 V14" />
    </>
  ),
  'boarding-form': (
    <>
      <rect x="-14" y="-17" width="28" height="34" rx="3" />
      <path d="M-7 -9 H7 M-7 -2 H7 M-7 8 L-4 11 L2 4 M6 9 H8" />
    </>
  ),
  'station-wiki': (
    <path d="M0 -10 C-6 -15 -13 -15 -18 -13 V13 C-13 11 -6 11 0 15 C6 11 13 11 18 13 V-13 C13 -15 6 -15 0 -10 Z M0 -10 V15" />
  ),
  'mission-dashboard': (
    <>
      <path d="M-16 8 A16 16 0 0 1 16 8 M-11 -3 L-8 -1 M0 -8 V-5 M11 -3 L8 -1 M0 8 L7 -3" />
      <circle cx="0" cy="8" r="2.5" fill="currentColor" stroke="none" />
    </>
  ),
  'settings-and-themes': (
    <>
      <path d="M-17 -9 H17 M-17 0 H17 M-17 9 H17" />
      <circle cx="-7" cy="-9" r="3.5" fill="var(--surface)" />
      <circle cx="8" cy="0" r="3.5" fill="var(--surface)" />
      <circle cx="-2" cy="9" r="3.5" fill="var(--surface)" />
    </>
  ),
  'starship-tracker': (
    <>
      <circle cx="0" cy="0" r="16" />
      <circle cx="0" cy="0" r="8" />
      <path d="M0 0 L11.3 -11.3" />
      <circle cx="-6" cy="6" r="2.5" fill="currentColor" stroke="none" />
    </>
  ),
  'tidy-code': <path d="M-10 -15 H-17 V15 H-10 M10 -15 H17 V15 H10 M-8 -6 H8 M-8 1 H4 M-8 8 H8" />,
  // Linux: what the intruder does in each part
  inside: (
    <>
      <rect x="-16" y="-16" width="32" height="13" rx="2" />
      <rect x="-16" y="3" width="32" height="13" rx="2" />
      <path d="M-10 -9.5 H0 M-10 9.5 H0" />
      <circle cx="10" cy="-9.5" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="10" cy="9.5" r="1.8" fill="currentColor" stroke="none" />
    </>
  ),
  files: <path d="M-17 -12 H-5 L-1 -7 H17 V14 H-17 Z M-17 -2 H17" />,
  reading: (
    <>
      <path d="M-18 0 C-10 -12 10 -12 18 0 C10 12 -10 12 -18 0 Z" />
      <circle cx="0" cy="0" r="5" />
    </>
  ),
  hunt: (
    <>
      <circle cx="-4" cy="-4" r="11" />
      <path d="M4 4 L16 16" />
    </>
  ),
  pipes: (
    <>
      <rect x="-18" y="-6" width="10" height="12" rx="2" />
      <rect x="8" y="-6" width="10" height="12" rx="2" />
      <path d="M-8 0 H6 M2 -4 L6 0 L2 4" />
    </>
  ),
  text: <path d="M-16 -12 H16 M-16 -4 H8 M-16 4 H0 M-16 12 H-8 M12 -2 V14 M8 10 L12 14 L16 10" />,
  doors: (
    <>
      <rect x="-13" y="-3" width="26" height="19" rx="3" />
      <path d="M-8 -3 V-8 A8 8 0 0 1 8 -8 V-3 M0 4 V9" />
    </>
  ),
  'first-tool': (
    <>
      <rect x="-15" y="-15" width="30" height="30" rx="3" />
      <path d="M-8 -6 L-3 -1 L-8 4 M0 5 H8" />
    </>
  ),
  watchdog: <path d="M-18 2 H-9 L-5 -10 L1 14 L5 2 H18" />,
  archives: <path d="M-18 -14 H18 V-7 H-18 Z M-16 -7 V14 H16 V-7 M-5 -1 H5" />,
  toolkit: (
    <>
      <rect x="-17" y="-5" width="34" height="19" rx="2" />
      <path d="M-7 -5 V-11 H7 V-5 M-17 4 H17" />
    </>
  ),
  // Git: what the student does to the history in each part
  'first-repository': (
    <>
      <path d="M0 -8 V-4 M0 4 V8" />
      <circle cx="0" cy="-12" r="4" />
      <circle cx="0" cy="0" r="4" />
      <circle cx="0" cy="12" r="4" />
    </>
  ),
  history: (
    <>
      <circle cx="-4" cy="-4" r="10" />
      <path d="M3.5 3.5 L14 14 M-9 -4 H1" />
    </>
  ),
  'broke-something': <path d="M-12 -6 H6 A9 9 0 0 1 6 12 H-6 M-6 -12 L-12 -6 L-6 0" />,
  branches: (
    <>
      <path d="M-8 16 V-16 M-8 6 C-8 -2 8 -2 8 -10" />
      <circle cx="8" cy="-13" r="3.4" fill="currentColor" stroke="none" />
    </>
  ),
  teamwork: <path d="M-7 14 V-14 M-13 -8 L-7 -14 L-1 -8 M7 -14 V14 M1 8 L7 14 L13 8" />,
  rescue: (
    <>
      <circle cx="0" cy="0" r="16" />
      <circle cx="0" cy="0" r="7" />
      <path d="M-11.3 -11.3 L-5 -5 M11.3 -11.3 L5 -5 M-11.3 11.3 L-5 5 M11.3 11.3 L5 5" />
    </>
  ),
  setup: (
    <>
      <circle cx="0" cy="0" r="7" />
      <path d="M0 -16 V-10 M0 10 V16 M-16 0 H-10 M10 0 H16 M-11.3 -11.3 L-7 -7 M7 7 L11.3 11.3 M-11.3 11.3 L-7 7 M7 -7 L11.3 -11.3" />
    </>
  ),
  releases: (
    <>
      <path d="M-15 -12 H3 L15 0 L3 12 H-15 Z" />
      <circle cx="-8" cy="0" r="2.5" />
    </>
  ),
  'final-project': <path d="M-10 17 V-16 H12 L6 -9 L12 -2 H-10" />,
  // Embedded Programming: what the rover learns in each part
  'signs-of-life': (
    <>
      <path d="M-6 8 V5 C-15 -2 -11 -16 0 -16 C11 -16 15 -2 6 5 V8 Z M-5 13 H5" />
    </>
  ),
  buttons: (
    <>
      <path d="M-17 13 H17 M-12 13 V5 H12 V13 M-6 5 V0 H6 V5 M0 -17 V-6 M-4 -10 L0 -6 L4 -10" />
    </>
  ),
  wheels: (
    <>
      <circle cx="0" cy="0" r="16" />
      <circle cx="0" cy="0" r="5" />
      <path d="M0 -16 V-5 M0 5 V16 M-16 0 H-5 M5 0 H16" />
    </>
  ),
  'seeing-rocks': (
    <>
      <path d="M-17 -6 V6 M-11 -7 A10 10 0 0 1 -11 7 M-5 -12 A17 17 0 0 1 -5 12" />
      <path d="M6 12 L9 0 L15 -2 L19 12 Z" />
    </>
  ),
  'light-heat-battery': (
    <>
      <rect x="-17" y="-9" width="30" height="18" rx="3" />
      <path d="M17 -3 V3 M0 -6 L-5 1 H1 L-4 7" />
    </>
  ),
  'two-things-at-once': (
    <>
      <path d="M-17 -8 H13 M8 -13 L13 -8 L8 -3 M-17 8 H13 M8 3 L13 8 L8 13" />
    </>
  ),
  'never-miss-a-signal': <path d="M-18 8 H-10 V-9 H-2 V8 H6 V-9 H14 V8 H18 M2 16 L6 12 L10 16" />,
  'talking-to-base': (
    <>
      <path d="M-17 -14 H6 V1 H-7 L-12 6 V1 H-17 Z M11 -5 H17 V10 H13 V15 L8 10 H-2 V6" />
    </>
  ),
  'staying-on-course': (
    <>
      <circle cx="0" cy="0" r="16" />
      <path d="M0 -10 L5 8 L0 4 L-5 8 Z" />
    </>
  ),
  'surviving-the-night': (
    <path d="M6 -16 A16 16 0 1 0 16 8 A13 13 0 0 1 6 -16 Z M10 -8 H16 L10 0 H16" />
  ),
  'the-long-drive': (
    <>
      <path d="M-14 15 C-14 2 10 8 10 -5" />
      <path d="M10 -5 V-17 L18 -13 L10 -9" />
      <circle cx="-14" cy="15" r="2.5" fill="currentColor" stroke="none" />
    </>
  ),
};

export function partGlyph(partKey: string): ReactNode {
  return PART_GLYPHS[partKey] ?? FALLBACK_GLYPH;
}
