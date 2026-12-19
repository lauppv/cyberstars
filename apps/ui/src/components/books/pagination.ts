// A chapter is read in pages the size of the screen. The text is drawn once,
// whole; its blocks (a paragraph, a heading, a listing, a table, a figure, a
// note, each item of a list on the page's top level) are measured where they
// stand and shared out between pages, and the page shown hides the others.
// A block is never cut in two: one taller than a page gets a page of its own,
// which scrolls.

// A block's top and bottom, in px from the top of the text
export interface BlockBox {
  top: number;
  bottom: number;
}

// The blocks a page shows, from `start` up to but not including `end`
export interface Page {
  start: number;
  end: number;
}

// Shares the blocks out between pages as tall as `height`, each page taking
// every block that still fits under its first one's top, at least one. A
// block that keeps with the next one (a heading) never ends a page it
// doesn't fill alone, so it opens the next one with its text.
export function paginate(
  boxes: readonly BlockBox[],
  height: number,
  keepWithNext: readonly boolean[] = [],
): Page[] {
  const pages: Page[] = [];
  let start = 0;
  while (start < boxes.length) {
    const top = boxes[start].top;
    let end = start + 1;
    while (end < boxes.length && boxes[end].bottom - top <= height) end++;
    while (end < boxes.length && end - 1 > start && keepWithNext[end - 1]) end--;
    pages.push({ start, end });
    start = end;
  }
  return pages;
}

// The page that shows a block; the last for one past the end, 0 with none
export function pageOf(pages: readonly Page[], block: number): number {
  const found = pages.findIndex((page) => block >= page.start && block < page.end);
  return found === -1 ? Math.max(0, pages.length - 1) : found;
}

// The blocks of a text: its top-level elements, a list's items standing for
// the list, so a long list runs on over pages. A numbered list's items keep
// their numbers when the ones before them are on another page.
export function blocksOf(text: HTMLElement): HTMLElement[] {
  const blocks: HTMLElement[] = [];
  for (const child of Array.from(text.children) as HTMLElement[]) {
    const items = Array.from(child.children).filter((item) => item.tagName === 'LI');
    if ((child.tagName === 'UL' || child.tagName === 'OL') && items.length > 1) {
      const first = child instanceof HTMLOListElement ? child.start : 1;
      items.forEach((item, i) => {
        if (child.tagName === 'OL') (item as HTMLLIElement).value = first + i;
        blocks.push(item as HTMLElement);
      });
    } else {
      blocks.push(child);
    }
  }
  return blocks;
}

// Where each block stands, measured with every block shown
export function measure(text: HTMLElement, blocks: readonly HTMLElement[]): BlockBox[] {
  for (const block of blocks) showBlock(block, true);
  const origin = text.getBoundingClientRect().top - text.scrollTop;
  return blocks.map((block) => {
    const box = block.getBoundingClientRect();
    return { top: box.top - origin, bottom: box.bottom - origin };
  });
}

function showBlock(block: HTMLElement, shown: boolean) {
  block.hidden = !shown;
  block.style.marginTop = '';
  const list = block.tagName === 'LI' ? block.parentElement : null;
  if (list) {
    list.style.marginTop = '';
    if (shown) list.hidden = false;
  }
}

// Shows a page's blocks and hides the rest; a list with none of its items
// shown hides too, and the page's first block starts at its top
export function showPage(blocks: readonly HTMLElement[], page: Page | undefined) {
  const lists = new Map<HTMLElement, boolean>();
  blocks.forEach((block, i) => {
    const shown = page !== undefined && i >= page.start && i < page.end;
    showBlock(block, shown);
    const list = block.tagName === 'LI' ? block.parentElement : null;
    if (list) lists.set(list, (lists.get(list) ?? false) || shown);
  });
  for (const [list, shown] of lists) list.hidden = !shown;
  const first = page ? blocks[page.start] : undefined;
  if (first) {
    first.style.marginTop = '0';
    if (first.tagName === 'LI' && first.parentElement) first.parentElement.style.marginTop = '0';
  }
}

// A heading stays on the page of the text under it
export function keepsWithNext(block: HTMLElement): boolean {
  return /^H[1-6]$/.test(block.tagName);
}

// The block a section's id lies in, -1 when the text has no such id
export function blockOfId(blocks: readonly HTMLElement[], id: string): number {
  const selector = `[id="${id.replace(/["\\]/g, '\\$&')}"]`;
  return blocks.findIndex((block) => block.id === id || block.querySelector(selector) !== null);
}

// The blocks a section takes, for a look at it beside the page: from the
// heading with that id to the next heading of its level or above, the block
// holding the id for anything else (a picture, a footnote), every block
// without an id or for one the text doesn't have
export function sectionOf(blocks: readonly HTMLElement[], id: string | undefined): Page {
  const all = { start: 0, end: blocks.length };
  if (id === undefined) return all;
  const start = blockOfId(blocks, id);
  if (start === -1) return all;
  const level = headingLevel(blocks[start]);
  if (level === null || blocks[start].id !== id) return { start, end: start + 1 };
  let end = start + 1;
  while (end < blocks.length && (headingLevel(blocks[end]) ?? 7) > level) end++;
  return { start, end };
}

function headingLevel(block: HTMLElement): number | null {
  const match = /^H([1-6])$/.exec(block.tagName);
  return match ? Number(match[1]) : null;
}
