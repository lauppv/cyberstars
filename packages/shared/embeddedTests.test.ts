import { describe, it, expect } from 'vitest';
import { embeddedFailureText } from './embeddedTests.js';

describe('embeddedFailureText', () => {
  it("says a visible check's label with what it wanted and what the run did", () => {
    const failure = {
      kind: 'check' as const,
      label: 'The LED blinks once a second.',
      expected: 'HIGH every 1 s',
      found: 'never HIGH',
    };
    expect(embeddedFailureText(failure)).toBe(
      'The LED blinks once a second. Expected: HIGH every 1 s. Found: never HIGH.',
    );
    expect(
      embeddedFailureText({
        ...failure,
        label: 'LED-ul clipește o dată pe secundă',
        expected: 'HIGH la fiecare 1 s',
        found: 'niciodată HIGH',
        lang: 'ro',
      }),
    ).toBe(
      'LED-ul clipește o dată pe secundă. Așteptat: HIGH la fiecare 1 s. Găsit: niciodată HIGH.',
    );
  });

  it('gives away nothing of a hidden case', () => {
    expect(embeddedFailureText({ kind: 'check', hidden: true })).toMatch(/^A hidden test failed/);
    expect(embeddedFailureText({ kind: 'check', hidden: true, lang: 'ro' })).toMatch(
      /^Un test ascuns a picat/,
    );
  });

  it('says a run too busy to read changed its pins too often, hidden or not', () => {
    expect(embeddedFailureText({ kind: 'busy' })).toMatch(/changed too often/);
    expect(embeddedFailureText({ kind: 'busy', hidden: true, lang: 'ro' })).toMatch(/prea des/);
  });
});
