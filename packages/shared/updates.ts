// The dashboard's Updates: what's new on CyberStars, written from the admin page

// How many days an update shows, the day it goes up among them
export const UPDATE_DAYS = 14;
export const UPDATE_TITLE_MAX_LENGTH = 80;
export const UPDATE_TEXT_MAX_LENGTH = 1000;

// The marks an update can have. Their names are kept in the database, so one
// in use can't be taken out or renamed without a migration
export const UPDATE_ICONS = [
  'star',
  'course',
  'challenge',
  'project',
  'terminal',
  'web',
  'planet',
  'story',
  'tutor',
  'message',
  'search',
  'look',
  'trophy',
  'account',
  'fix',
] as const;
export type UpdateIcon = (typeof UPDATE_ICONS)[number];

// And the colours of the tile it sits on
export const UPDATE_COLORS = [
  '#7baddb',
  '#3b82f6',
  '#6C5CE7',
  '#EC4899',
  '#F05032',
  '#E76F00',
  '#FCC624',
  '#3FB950',
  '#14B8A6',
  '#A8B9CC',
] as const;
export type UpdateColor = (typeof UPDATE_COLORS)[number];

// What an admin writes; the text is split into paragraphs on a blank line
export interface UpdateInput {
  day: string; // YYYY-MM-DD, the day it goes up
  icon: UpdateIcon;
  color: UpdateColor;
  title: { en: string; ro: string };
  text: { en: string; ro: string };
}

export interface UpdateDTO extends UpdateInput {
  id: number;
}

// One in the admin page's list: still to come, on the dashboard now, or past its days
export interface AdminUpdateDTO extends UpdateDTO {
  status: 'scheduled' | 'live' | 'over';
}
