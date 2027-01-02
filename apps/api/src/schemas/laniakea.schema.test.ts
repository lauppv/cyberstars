import { describe, it, expect } from 'vitest';
import { answerQuizSchema } from './laniakea.schema.js';

describe('answerQuizSchema', () => {
  it("takes an option's or a line's place, or a text typed", () => {
    for (const reply of [0, 3, 12, 'Hello', '']) {
      expect(answerQuizSchema.safeParse({ index: 0, reply }).success).toBe(true);
    }
  });

  it('takes the choice a page from before sends', () => {
    expect(answerQuizSchema.safeParse({ index: 9, choice: 3 }).success).toBe(true);
  });

  it("leaves a question's place to the test, whatever its length", () => {
    for (const index of [5, 9, 40]) {
      expect(answerQuizSchema.safeParse({ index, reply: 0 }).success).toBe(true);
    }
  });

  it('refuses an answer without a reply, or one out of bounds', () => {
    for (const body of [
      { index: 0 },
      { index: -1, reply: 0 },
      { index: 1.5, reply: 0 },
      { index: 0, reply: -1 },
      { index: 0, reply: 1.5 },
      { index: 0, reply: 201 },
      { index: 0, reply: 'x'.repeat(501) },
      { index: 0, reply: true },
      { index: 0, choice: 4 },
    ]) {
      expect(answerQuizSchema.safeParse(body).success).toBe(false);
    }
  });
});
