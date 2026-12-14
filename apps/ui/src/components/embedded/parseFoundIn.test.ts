import { describe, it, expect } from 'vitest';
import { parseFoundIn } from './parseFoundIn';

describe('parseFoundIn', () => {
  it('reads its words, joined, and each use with its picture', () => {
    expect(
      parseFoundIn(
        'The same sensor sits in machines\nthat must not bump into things.\n\n- car: Parking sensors.\n-  drone:Keeps its height.\n',
      ),
    ).toEqual({
      foundIn: {
        text: 'The same sensor sits in machines that must not bump into things.',
        uses: [
          { icon: 'car', text: 'Parking sensors.' },
          { icon: 'drone', text: 'Keeps its height.' },
        ],
      },
    });
  });

  it.each([
    ['', 'it needs a line or two before its uses'],
    ['- car: Parking sensors.', 'it needs a line or two before its uses'],
    ['One.\nTwo.\nThree.\n- car: x', 'it has more than 2 lines before its uses'],
    [`${'a'.repeat(281)}\n- car: x`, 'its words are longer than 280 characters'],
    ['Words.', 'it needs 1 to 3 uses'],
    ['Words.\n- car: a\n- bus: b\n- tv: c\n- fan: d', 'it needs 1 to 3 uses'],
    ['Words.\n- car: a\nMore words.', 'its words come before its uses'],
    ['Words.\n-car: a', '"-car: a" must read as "- car: words"'],
    ['Words.\n- spaceship: a', "spaceship isn't a picture it knows (see FOUND_IN_ICONS)"],
    ['Words.\n- car: a\n- car: b', 'car is there twice'],
    ['Words.\n- car:', 'the car use has no words'],
    [`Words.\n- car: ${'a'.repeat(161)}`, 'the car use is longer than 160 characters'],
  ])('names what is wrong with %j', (source, problem) => {
    expect(parseFoundIn(source)).toEqual({ problem });
  });
});
