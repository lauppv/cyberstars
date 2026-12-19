// Where each planet of the game sits, worked out from the lessons alone, so it
// is the same on every visit and every device. The first planet sits straight
// ahead of the ship's start; the others are scattered at random over a flat
// disc, like a galaxy seen from the side, each drawn from its own lesson, so a
// lesson added later moves at most the few planets it happens to fall near.

export type Vec3 = [number, number, number];

// How many looks the planet catalogue has (scene/planets.ts).
export const LOOK_COUNT = 13;

// How close to a planet's surface the ship has to be to land on it.
export const REACH = 700;

export interface PlanetSpot {
  slug: string;
  position: Vec3;
  radius: number;
  // Which look of the planet catalogue it wears.
  look: number;
}

// The first planet sits this far ahead of the start. The others are scattered
// over a disc of DISC_RADIUS around DISC_CENTER, DISC_HEIGHT above or below it
// in the middle and less toward the rim, never closer than START_CLEAR to the
// start, and with GAP at least between two planets' surfaces. The disc stays
// clear of the black holes, quasars and Dyson spheres (scene/wonders.ts).
const FIRST_AHEAD = 1600;
const DISC_CENTER: Vec3 = [0, 0, -3400];
const DISC_RADIUS = 11500;
const DISC_HEIGHT = 1800;
const START_CLEAR = 1500;
const GAP = 1400;
// A planet with no room after this many tries looks a little further out.
const TRIES = 400;

// A small stable number from a word, so a lesson always gets the same look.
export function hashOf(word: string): number {
  let h = 2166136261;
  for (let i = 0; i < word.length; i++) {
    h ^= word.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// A repeatable stream of numbers in [0, 1) from a seed.
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sizeOf(slug: string, looks: number): Pick<PlanetSpot, 'radius' | 'look'> {
  const h = hashOf(slug);
  return { radius: 70 + (h % 130), look: h % looks };
}

const distance = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

export function layoutPlanets(slugs: string[], looks: number): PlanetSpot[] {
  if (!slugs.length) return [];
  const [first, ...rest] = slugs;
  const placed: PlanetSpot[] = [
    { slug: first, position: [0, 0, -FIRST_AHEAD], ...sizeOf(first, looks) },
  ];
  // The others take their places in the order of their hash, not the lessons',
  // so a lesson put in between doesn't shift the ones after it.
  const order = [...rest].sort((a, b) => hashOf(a) - hashOf(b) || (a < b ? -1 : 1));
  for (const slug of order) {
    const size = sizeOf(slug, looks);
    const rand = seededRandom(hashOf(`place:${slug}`));
    for (let tries = 0; ; tries++) {
      const rim = DISC_RADIUS * (1 + Math.floor(tries / TRIES) * 0.1);
      const out = rim * Math.sqrt(rand());
      const angle = 2 * Math.PI * rand();
      const lift = (2 * rand() - 1) * DISC_HEIGHT * (1 - 0.6 * Math.min(1, out / DISC_RADIUS));
      const position: Vec3 = [
        DISC_CENTER[0] + out * Math.sin(angle),
        Math.round(DISC_CENTER[1] + lift),
        DISC_CENTER[2] + out * Math.cos(angle),
      ];
      if (distance(position, [0, 0, 0]) < START_CLEAR + size.radius) continue;
      if (placed.every((p) => distance(p.position, position) >= p.radius + size.radius + GAP)) {
        placed.push({ slug, position, ...size });
        break;
      }
    }
  }
  const bySlug = new Map(placed.map((p) => [p.slug, p]));
  return slugs.map((slug) => bySlug.get(slug)!);
}
