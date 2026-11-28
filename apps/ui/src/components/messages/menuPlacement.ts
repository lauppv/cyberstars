// Room the menu keeps from the edge of what can be seen, and from the ⋮
const EDGE_PX = 8;
const GAP_PX = 4;

export type Place = { up: boolean; shift: number };

// Where the menu fits: below the ⋮ when there is room, above when there is
// room there instead, and else below, scrolled into sight (the thread grows
// downward to hold it, while above its top nothing can be scrolled to). Sideways
// it moves as little as keeps it inside. `bounds` is what can be seen: the
// thread's box within the window.
export function placeMenu(
  trigger: { top: number; bottom: number; left: number; right: number },
  menu: { width: number; height: number },
  bounds: { top: number; bottom: number; left: number; right: number },
  align: 'left' | 'right',
): Place & { fits: boolean } {
  const below = bounds.bottom - EDGE_PX - (trigger.bottom + GAP_PX);
  const above = trigger.top - GAP_PX - (bounds.top + EDGE_PX);
  const up = below < menu.height && above >= menu.height;
  const fits = up || below >= menu.height;

  const left = align === 'right' ? trigger.right - menu.width : trigger.left;
  const min = bounds.left + EDGE_PX;
  const max = bounds.right - EDGE_PX - menu.width;
  // Too narrow for it whole: its left edge stays in sight
  const shift = max < min ? min - left : Math.min(Math.max(left, min), max) - left;
  return { up, shift: Math.round(shift), fits };
}

// What can be seen of the element: the window, cut by every box around it
// that clips what spills out (the thread's scrolling box, the panel)
export function seenBounds(el: HTMLElement) {
  let top = 0;
  let left = 0;
  let bottom = window.innerHeight;
  let right = window.innerWidth;
  for (let node = el.parentElement; node; node = node.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(node);
    if (/(auto|scroll|hidden|clip)/.test(overflowX + overflowY)) {
      const r = node.getBoundingClientRect();
      top = Math.max(top, r.top);
      left = Math.max(left, r.left);
      bottom = Math.min(bottom, r.bottom);
      right = Math.min(right, r.right);
    }
  }
  return { top, left, bottom, right };
}
