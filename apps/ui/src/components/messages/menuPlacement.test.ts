import { describe, it, expect } from 'vitest';
import { placeMenu } from './menuPlacement';

// The thread seen from 60px to 660px down and 0 to 800px across; the menu is
// 224 by 150; the ⋮ is 24px square
const bounds = { top: 60, bottom: 660, left: 0, right: 800 };
const menu = { width: 224, height: 150 };
const trigger = (top: number, left = 500) => ({
  top,
  bottom: top + 24,
  left,
  right: left + 24,
});

describe('placeMenu', () => {
  it('opens below the ⋮ when there is room', () => {
    expect(placeMenu(trigger(300), menu, bounds, 'right')).toEqual({
      up: false,
      shift: 0,
      fits: true,
    });
  });

  it('opens above for the last messages, where there is no room below', () => {
    expect(placeMenu(trigger(600), menu, bounds, 'right')).toMatchObject({ up: true, fits: true });
  });

  it('stays below for the first messages, where there is no room above either', () => {
    expect(placeMenu(trigger(70), menu, bounds, 'right')).toMatchObject({ up: false, fits: true });
  });

  it('stays below, to be scrolled into sight, when neither side has room', () => {
    const short = { ...bounds, bottom: 260 };
    expect(placeMenu(trigger(140), menu, short, 'right')).toMatchObject({
      up: false,
      fits: false,
    });
  });

  it('counts the gap and the edge, so a menu that only just fits below still opens there', () => {
    // 660 - 8 - (bottom + 4) = 150 exactly
    expect(placeMenu(trigger(474), menu, bounds, 'right')).toMatchObject({ up: false });
    expect(placeMenu(trigger(475), menu, bounds, 'right')).toMatchObject({ up: true });
  });

  it('moves right when, aligned to the right of the ⋮, it would leave the thread on the left', () => {
    // Left edge at 124 - 224 = -100; it must start at 8
    expect(placeMenu(trigger(300, 100), menu, bounds, 'right').shift).toBe(108);
  });

  it('moves left when, aligned to the left of the ⋮, it would leave the thread on the right', () => {
    // Right edge at 700 + 224 = 924; it must end at 792
    expect(placeMenu(trigger(300, 700), menu, bounds, 'left').shift).toBe(-132);
  });

  it('keeps its left edge in sight in a thread narrower than itself', () => {
    // Its left edge would be at 174 - 224 = -50; it starts at 20 + 8 instead
    const narrow = { ...bounds, left: 20, right: 200 };
    expect(placeMenu(trigger(300, 150), menu, narrow, 'right').shift).toBe(78);
  });
});
