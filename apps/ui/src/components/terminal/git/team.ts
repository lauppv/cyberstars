// The team the Git course's student joins: the people who build CyberStars in
// its story. Their commits carry these names (packages/content's setups write
// them, all @example.com), the lessons' ```message fences speak as them, and
// the first lesson's ```team fence shows them. Roles and countries are in the
// locales, under gitTeam.
export const GIT_TEAM = [
  { key: 'maya', name: 'Maya Thompson', country: 'us' },
  { key: 'oliver', name: 'Oliver Bennett', country: 'gb' },
  { key: 'camille', name: 'Camille Laurent', country: 'fr' },
  { key: 'lukas', name: 'Lukas Weber', country: 'de' },
  { key: 'sofia', name: 'Sofia Rossi', country: 'it' },
  { key: 'diego', name: 'Diego Herrera', country: 'es' },
] as const;

export type TeammateKey = (typeof GIT_TEAM)[number]['key'];

// Who a message is from: a teammate by first name, or the student as You
export type Speaker = TeammateKey | 'you';

export function speakerOf(firstName: string): Speaker | null {
  if (firstName === 'You') return 'you';
  return GIT_TEAM.find((m) => m.name.split(' ')[0] === firstName)?.key ?? null;
}
