import { describe, it, expect } from 'vitest';
import { testPlanet } from './testPlanets';
import {
  constellationByPlanet,
  constellationName,
  constellationsOf,
  starLines,
} from './constellations';

// Two chapters of three planets and a project after the last recap; the first
// chapter is all the student's, the second has its first planet only
const planets = [
  testPlanet({ slug: 'print', level: 3 }),
  testPlanet({ slug: 'if-else', level: 1 }),
  testPlanet({ slug: 'recap-conditionals', level: 8 }),
  testPlanet({ slug: 'for', level: 1 }),
  testPlanet({ slug: 'while' }),
  testPlanet({ slug: 'recap-logic', lessonDone: false }),
  testPlanet({ slug: 'project-quiz', level: 1 }),
];

describe('constellationsOf', () => {
  it("counts the planets of each chapter that are the student's", () => {
    expect(constellationsOf(planets)).toEqual([
      {
        slug: 'recap-conditionals',
        planets: ['print', 'if-else', 'recap-conditionals'],
        owned: 3,
        complete: true,
      },
      { slug: 'recap-logic', planets: ['for', 'while', 'recap-logic'], owned: 1, complete: false },
    ]);
  });

  it('finds the constellation of a planet, and none for one after the last recap', () => {
    const by = constellationByPlanet(constellationsOf(planets));
    expect(by.get('while')?.slug).toBe('recap-logic');
    expect(by.get('project-quiz')).toBeUndefined();
  });
});

describe('constellationName', () => {
  it('drops the word before the colon, in either language', () => {
    expect(constellationName('Recap: Ticket Booth')).toBe('Ticket Booth');
    expect(constellationName('Recapitulare: Casa de bilete')).toBe('Casa de bilete');
    expect(constellationName('Ticket Booth')).toBe('Ticket Booth');
  });
});

describe('starLines', () => {
  it('joins a complete constellation, and a started one as far as it is held', () => {
    expect(starLines(constellationsOf(planets), planets)).toEqual([
      { from: 'print', to: 'if-else', kind: 'complete' },
      { from: 'if-else', to: 'recap-conditionals', kind: 'complete' },
      { from: 'for', to: 'while', kind: 'path' },
      { from: 'while', to: 'recap-logic', kind: 'path' },
    ]);
  });

  it("marks the line between two planets of the student's in a constellation still open", () => {
    const more = planets.map((p) => (p.slug === 'while' ? { ...p, level: 1 } : p));
    expect(starLines(constellationsOf(more), more)[2]).toEqual({
      from: 'for',
      to: 'while',
      kind: 'held',
    });
  });

  it('draws nothing of a constellation with no planet conquered', () => {
    const fresh = planets.map((p) => ({ ...p, level: 0 }));
    expect(starLines(constellationsOf(fresh), fresh)).toEqual([]);
  });
});
