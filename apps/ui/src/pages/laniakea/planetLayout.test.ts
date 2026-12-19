import { describe, it, expect } from 'vitest';
import { lessons } from '@cyberstars/content/curriculum';
import { LANIAKEA_COURSE, planetLessons } from '@cyberstars/shared/laniakea';
import { hashOf, layoutPlanets, seededRandom } from './planetLayout';
import { BLACK_HOLES, DYSON_SPHERES, QUASARS } from './scene/wonders';

// The game's planets as the page lays them out: First steps, then a planet for
// each lesson after it.
const SLUGS = planetLessons(
  lessons
    .filter((l) => l.courseKey === LANIAKEA_COURSE)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((l) => l.slug),
).map((p) => p.slug);

const distance = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

describe('layoutPlanets', () => {
  const spots = layoutPlanets(SLUGS, 13);

  it('gives every planet of the course a place, in the order it was given', () => {
    expect(SLUGS.length).toBeGreaterThan(100);
    expect(spots.map((s) => s.slug)).toEqual(SLUGS);
  });

  it('puts the first planet straight ahead of the start', () => {
    expect(spots[0].position).toEqual([0, 0, -1600]);
  });

  it('keeps the planets apart, and the others clear of the start', () => {
    for (let i = 0; i < spots.length; i++) {
      for (let j = i + 1; j < spots.length; j++) {
        const gap = distance(spots[i].position, spots[j].position);
        expect(gap).toBeGreaterThanOrEqual(spots[i].radius + spots[j].radius + 1400);
      }
    }
    for (const s of spots.slice(1)) {
      expect(distance(s.position, [0, 0, 0])).toBeGreaterThanOrEqual(1500 + s.radius);
    }
  });

  it('scatters them over a flat disc, not along the lessons', () => {
    for (const s of spots.slice(1)) {
      expect(distance([s.position[0], 0, s.position[2]], [0, 0, -3400])).toBeLessThanOrEqual(11500);
      expect(Math.abs(s.position[1])).toBeLessThanOrEqual(1800);
    }
    // a lesson's planet is mostly not next to the one before it
    const steps = spots.slice(1).map((s, i) => distance(s.position, spots[i].position));
    const near = steps.filter((d) => d < 2500).length;
    expect(near).toBeLessThan(steps.length / 4);
  });

  it('keeps every planet well clear of the black holes, quasars and Dyson spheres', () => {
    const wonders = [...BLACK_HOLES.map(([at]) => at), ...QUASARS, ...DYSON_SPHERES];
    for (const s of spots) {
      for (const at of wonders) expect(distance(s.position, at)).toBeGreaterThan(3000);
    }
  });

  it('lays out the same planets the same way every time', () => {
    expect(layoutPlanets(SLUGS, 13)).toEqual(spots);
    expect(spots.every((s) => s.look >= 0 && s.look < 13)).toBe(true);
    expect(spots.every((s) => s.radius >= 70 && s.radius < 200)).toBe(true);
  });

  it('moves at most a few planets when a lesson is added', () => {
    const before = new Map(spots.map((s) => [s.slug, s.position]));
    for (const added of ['string-padding', 'walrus', 'type-hints', 'match-case']) {
      const slugs = [...SLUGS.slice(0, 40), added, ...SLUGS.slice(40)];
      const after = layoutPlanets(slugs, 13);
      const moved = after.filter(
        (s) => s.slug !== added && distance(s.position, before.get(s.slug)!) > 0,
      );
      expect(moved.length).toBeLessThanOrEqual(3);
    }
  });

  it('finds room further out when the disc is full', () => {
    const many = Array.from({ length: 400 }, (_, i) => `lesson-${i}`);
    const crowded = layoutPlanets(many, 13);
    expect(crowded).toHaveLength(400);
    for (let i = 0; i < crowded.length; i++) {
      for (let j = i + 1; j < crowded.length; j++) {
        const gap = distance(crowded[i].position, crowded[j].position);
        expect(gap).toBeGreaterThanOrEqual(crowded[i].radius + crowded[j].radius + 800);
      }
    }
  });

  it('lays out nothing for no lessons', () => {
    expect(layoutPlanets([], 13)).toEqual([]);
  });
});

describe('hashOf', () => {
  it('gives a word the same number every time and other words others', () => {
    expect(hashOf('print')).toBe(hashOf('print'));
    expect(hashOf('print')).not.toBe(hashOf('lists'));
  });
});

describe('seededRandom', () => {
  it('gives the same numbers in [0, 1) for the same seed', () => {
    const a = seededRandom(7);
    const b = seededRandom(7);
    const first: number[] = Array.from({ length: 5 }, () => a());
    expect(Array.from({ length: 5 }, () => b())).toEqual(first);
    expect(first.every((n) => n >= 0 && n < 1)).toBe(true);
  });
});
