import { blocksOf, keepsWithNext, measure, paginate } from '../../components/books/pagination';

// The room a page has: the text's box, padding included
export interface PageBox {
  width: number;
  height: number;
}

// How many pages each chapter takes in a box of that size, counted once a
// visit: the page numbers run through the whole book (x/300), and a page
// differs between a phone and a laptop
const counted = new Map<string, number>();

const keyOf = (book: string, chapter: string, box: PageBox) =>
  `${book}/${chapter}@${box.width}x${box.height}`;

export function pagesOf(book: string, chapter: string, box: PageBox): number | undefined {
  return counted.get(keyOf(book, chapter, box));
}

export function rememberPages(book: string, chapter: string, box: PageBox, pages: number) {
  counted.set(keyOf(book, chapter, box), pages);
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
