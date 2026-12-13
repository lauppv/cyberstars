import { planetChapters, type LaniakeaPlanet } from '@cyberstars/shared/laniakea';
import { isOwned } from './planetStatus';

// A constellation is a chapter of the course drawn in the sky: its planets
// joined by lines in the lessons' order. It is complete once every planet of
// it is the student's.
export interface Constellation {
  // The planet of the recap that closes the chapter, which names it.
  slug: string;
  planets: string[];
  owned: number;
  complete: boolean;
}

export function constellationsOf(planets: LaniakeaPlanet[]): Constellation[] {
  const mine = new Set(planets.filter(isOwned).map((p) => p.slug));
  return planetChapters(planets.map((p) => p.slug)).map((chapter) => {
    const owned = chapter.planets.filter((slug) => mine.has(slug)).length;
    return { ...chapter, owned, complete: owned === chapter.planets.length };
  });
}

// The constellation each planet is in.
export function constellationByPlanet(list: Constellation[]): Map<string, Constellation> {
  const out = new Map<string, Constellation>();
  for (const c of list) for (const slug of c.planets) out.set(slug, c);
  return out;
}

// A chapter's name is its recap's title without the word before the colon:
// "Recap: Ticket Booth" gives "Ticket Booth".
export function constellationName(recapTitle: string): string {
  const at = recapTitle.indexOf(': ');
  return at < 0 ? recapTitle : recapTitle.slice(at + 2);
}

// A line between two planets next to each other in a constellation: `path`
// while one of them is still to conquer, `held` between two of the student's,
// and `complete` once the whole constellation is theirs.
export type LineKind = 'path' | 'held' | 'complete';

export interface StarLine {
  from: string;
  to: string;
  kind: LineKind;
}

// The lines to draw. A constellation shows from its first planet conquered,
// so the sky starts empty and a line always leads on from a planet of the
// student's chapter.
export function starLines(list: Constellation[], planets: LaniakeaPlanet[]): StarLine[] {
  const mine = new Set(planets.filter(isOwned).map((p) => p.slug));
  const lines: StarLine[] = [];
  for (const c of list) {
    if (c.owned === 0) continue;
    for (let i = 1; i < c.planets.length; i++) {
      const from = c.planets[i - 1];
      const to = c.planets[i];
      const kind = c.complete ? 'complete' : mine.has(from) && mine.has(to) ? 'held' : 'path';
      lines.push({ from, to, kind });
    }
  }
  return lines;
}
