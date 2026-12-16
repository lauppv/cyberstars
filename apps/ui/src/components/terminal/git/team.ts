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

// The people at base in the Embedded Programming course's story, who write to
// the student in its lessons' ```message fences: Ines built the rover's
// electronics, Omar plans where it drives. Their roles are with the team's.
export const BASE_CREW = [
  { key: 'ines', name: 'Ines Duarte' },
  { key: 'omar', name: 'Omar Haddad' },
] as const;

export type TeammateKey = (typeof GIT_TEAM)[number]['key'] | (typeof BASE_CREW)[number]['key'];

const EVERYONE: readonly { key: TeammateKey; name: string }[] = [...GIT_TEAM, ...BASE_CREW];

// Who a message is from: a teammate by first name, or the student as You
export type Speaker = TeammateKey | 'you';

export function speakerOf(firstName: string): Speaker | null {
  if (firstName === 'You') return 'you';
  return EVERYONE.find((m) => m.name.split(' ')[0] === firstName)?.key ?? null;
}

export function fullNameOf(key: TeammateKey): string {
  return EVERYONE.find((m) => m.key === key)!.name;
}
