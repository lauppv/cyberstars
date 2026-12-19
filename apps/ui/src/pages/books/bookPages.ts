import { blocksOf, keepsWithNext, measure, paginate } from '../../components/books/pagination';

// The room a page has: the text's box, padding included
export interface PageBox {
  width: number;
  height: number;
}

// How many pages each chapter takes in a box of that size, counted once a
// visit: the page numbers run through the whole book (x/300), and a page
// differs between a phone and a laptop. Only the last few sizes are kept (a
// phone turned, the tutor opened and closed), not every one a window dragged
// wider went through
const SIZES_KEPT = 4;
const counted = new Map<string, Map<string, number>>();

const sizeOf = (box: PageBox) => `${box.width}x${box.height}`;

export function pagesOf(book: string, chapter: string, box: PageBox): number | undefined {
  return counted.get(sizeOf(box))?.get(`${book}/${chapter}`);
}

export function rememberPages(book: string, chapter: string, box: PageBox, pages: number) {
  const size = sizeOf(box);
  let chapters = counted.get(size);
  if (chapters) {
    // The size used last is the newest
    counted.delete(size);
  } else {
    chapters = new Map();
    if (counted.size >= SIZES_KEPT) counted.delete(counted.keys().next().value!);
  }
  counted.set(size, chapters);
  chapters.set(`${book}/${chapter}`, pages);
}

// Only for the tests: forget every chapter counted
export function forgetPages() {
  counted.clear();
}

// The pages a text takes, made as the reader makes them
export function countPages(text: HTMLElement): number {
  const blocks = blocksOf(text);
  const style = getComputedStyle(text);
  const height =
    text.clientHeight -
    parseFloat(style.paddingTop || '0') -
    parseFloat(style.paddingBottom || '0');
  return Math.max(
    1,
    paginate(measure(text, blocks), height > 0 ? height : Infinity, blocks.map(keepsWithNext))
      .length,
  );
}
