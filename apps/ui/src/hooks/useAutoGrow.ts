import { useLayoutEffect, type RefObject } from 'react';

// Share of the window a growing box may take at most, so on a short screen (a
// phone with its keyboard up) it never pushes out what it belongs to
const WINDOW_SHARE = 0.4;

// A textarea as tall as its text, one line at a time, up to `maxPx` (or 40% of
// the window, if that is less); past it, the text scrolls inside. Measured again
// when the text changes, when the box gets wider or narrower (lines wrap
// differently) and when the window changes size.
export function useAutoGrow(
  ref: RefObject<HTMLTextAreaElement | null>,
  value: string,
  maxPx: number,
): void {
  useLayoutEffect(() => {
    const box = ref.current;
    if (box) fit(box, maxPx);
  }, [ref, value, maxPx]);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    let width = box.clientWidth;
    let frame = 0;
    const refit = () => {
      frame = 0;
      fit(box, maxPx);
    };
    const later = () => {
      if (!frame) frame = requestAnimationFrame(refit);
    };
    // Only a new width needs a new height; the height it sets itself must not
    // start another round
    const resized =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (box.clientWidth === width) return;
            width = box.clientWidth;
            later();
          })
        : null;
    resized?.observe(box);
    window.addEventListener('resize', later);
    return () => {
      cancelAnimationFrame(frame);
      resized?.disconnect();
      window.removeEventListener('resize', later);
    };
  }, [ref, maxPx]);
}

function fit(box: HTMLTextAreaElement, maxPx: number) {
  const max = Math.min(maxPx, Math.floor(window.innerHeight * WINDOW_SHARE));
  // To measure, the box drops to one line for a moment. Its wrapper keeps its
  // height meanwhile, so nothing around it moves: otherwise a thread scrolled to
  // the bottom gets taller for that moment, the browser (Firefox) pulls its
  // scroll up, and it stays up once the box is tall again
  const wrapper = box.parentElement;
  if (wrapper) wrapper.style.minHeight = `${wrapper.offsetHeight}px`;
  box.style.height = 'auto';
  const borders = box.offsetHeight - box.clientHeight;
  const height = box.scrollHeight + borders;
  box.style.height = `${Math.min(height, max)}px`;
  if (wrapper) wrapper.style.minHeight = '';
  // A scrollbar only once the text is taller than the box
  box.style.overflowY = height > max ? 'auto' : 'hidden';
}
