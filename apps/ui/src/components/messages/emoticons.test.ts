import { describe, it, expect } from 'vitest';
import { emoticonsToEmoji } from './emoticons';

describe('emoticonsToEmoji', () => {
  it('turns each emoticon into its emoji', () => {
    expect(emoticonsToEmoji(':) :D :( ;) :P <3')).toBe('🙂 😄 🙁 😉 😛 ❤️');
  });

  it('changes one at the start, the end, or between spaces and new lines', () => {
    expect(emoticonsToEmoji(':) hi')).toBe('🙂 hi');
    expect(emoticonsToEmoji('thanks :D')).toBe('thanks 😄');
    expect(emoticonsToEmoji('ok\n:(\nsee you')).toBe('ok\n🙁\nsee you');
    expect(emoticonsToEmoji('a\t<3\tb')).toBe('a\t❤️\tb');
  });

  it('leaves one inside a word or touching other characters as typed', () => {
    for (const text of ['a:Docs', 'see:)', ':)!', ':))', ':DD', 'x<3y', '(:)', ':-)', ':p']) {
      expect(emoticonsToEmoji(text)).toBe(text);
    }
  });

  it('leaves links as typed', () => {
    for (const text of [
      'https://example.com/:D',
      'https://example.com/a:(b',
      'look at http://x.org/;)/page',
    ]) {
      expect(emoticonsToEmoji(text)).toBe(text);
    }
  });

  it('changes two in a row', () => {
    expect(emoticonsToEmoji(':) :)')).toBe('🙂 🙂');
  });

  it('leaves a message without emoticons alone', () => {
    expect(emoticonsToEmoji('')).toBe('');
    expect(emoticonsToEmoji('print("hi")')).toBe('print("hi")');
  });
});
