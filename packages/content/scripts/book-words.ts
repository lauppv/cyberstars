// The words of a chapter, to compare a converted book with its PDF: no word
// added, lost or changed. Both sides are cut into words the same way, so
// what only the layout decides doesn't count: where lines break, a word
// hyphenated at the end of a line, the dashes and bullets that open a list.
import type { Nodes, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

// Hyphens, dashes and bullets: a word broken at the end of a line keeps its
// hyphen in the PDF's plain text, and a list's bullet is its Markdown mark
const LAYOUT = /[-‐‑‒–—•●▪◦]/g;

const PHRASING = new Set([
  'text',
  'inlineCode',
  'emphasis',
  'strong',
  'delete',
  'link',
  'image',
  'html',
  'break',
  'footnoteReference',
]);

// The words of some text, in order: split at white space, with the layout's
// marks taken out and the letters in their compatible form (ﬁ is fi)
export function wordsOf(text: string): string[] {
  return text.normalize('NFKC').replace(LAYOUT, '').split(/\s+/).filter(Boolean);
}

// What the PDF's pages say, as pdftotext writes each: a word broken at
// the end of a line or a page is joined again
export function pdfWords(pages: string[]): string[] {
  const words: string[] = [];
  for (const page of pages) {
    const tokens = page
      .replace(/-\r?\n/g, '')
      .split(/\s+/)
      .filter(Boolean);
    // A word broken at the end of the page before
    if (tokens.length && /-$/.test(words.at(-1) ?? ''))
      words.push(words.pop()!.slice(0, -1) + tokens.shift()!);
    words.push(...tokens);
  }
  return wordsOf(words.join(' '));
}

// What a Markdown chapter says to a reader: its text, code, table cells,
// a picture's caption and a numbered list's numbers, without the marks
export function markdownWords(markdown: string): string[] {
  return wordsOf(readerText(markdown, false));
}

// The same text with its lines: a block and a listing's line each a line of
// their own, a paragraph's words on one
function readerText(markdown: string, lines: boolean): string {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown) as Root;
  const pieces: string[] = [];
  const apart = lines ? '\n' : ' ';
  const walk = (node: Nodes) => {
    if (node.type === 'image') {
      pieces.push(node.title ?? '');
      return;
    }
    // A line break, in a table's cell or a paragraph
    if (node.type === 'html' || node.type === 'break') {
      pieces.push(apart);
      return;
    }
    if (node.type === 'list' && node.ordered) {
      node.children.forEach((item, i) => {
        pieces.push(`${apart}${(node.start ?? 1) + i}. `);
        walk(item);
      });
      return;
    }
    // A note's mark is the reader's, its title the book's
    if (node.type === 'text') pieces.push(node.value.replace(/^\[![A-Z]+\]/, ''));
    else if (node.type === 'inlineCode') pieces.push(node.value);
    // A listing's line the page cut after a hyphen goes on as pdftotext
    // reads it, on the line below, past any blank line, which it leaves out
    else if (node.type === 'code')
      pieces.push(lines ? node.value : node.value.replace(/-\n[\n ]*/g, '-'));
    if (!('children' in node)) return;
    // Words and code inside a paragraph follow each other as written;
    // blocks are apart
    const inline = node.children.every((child) => PHRASING.has(child.type));
    for (const child of node.children) {
      walk(child);
      if (!inline) pieces.push(apart);
    }
  };
  walk(tree);
  return pieces.join('');
}

// Where pdftotext breaks a line inside a path (`/usr/` then `bin`, or `/`
// then `usr/bin`) and the chapter has a space there on one line, which the
// words alone can't tell: either way they are `/usr/` and `bin`. The PDF
// keeps no space at a line's end, so where the book had one is the
// converter's guess; this holds it to that guess
export function spacedPaths(pages: string[], markdown: string): string[] {
  const lines = readerText(markdown, true)
    .normalize('NFKC')
    .split('\n')
    .map((line) => ` ${line.replace(/\s+/g, ' ')} `);
  const found: string[] = [];
  for (const page of pages) {
    const rows = page
      .normalize('NFKC')
      .split(/\r?\n/)
      .map((row) => row.trim())
      .filter(Boolean);
    rows.forEach((row, i) => {
      const end = row.split(' ').at(-1)!;
      const start = rows[i + 1]?.split(' ')[0];
      if (!start || !(/\S\/$/.test(end) || (end === '/' && start.includes('/')))) return;
      const spaced = `${end} ${start}`;
      if (lines.some((line) => line.includes(` ${spaced}`))) found.push(spaced);
    });
  }
  return [...new Set(found)];
}

// How two lists of words differ, as counts: each word one side has more of.
// pdftotext drops a soft hyphen and writes its word as two, at times apart,
// so `split` names them (`fol lowing`), as the converter found them, and a
// word the expected side has in two halves counts as whole
export function wordDifference(
  expected: string[],
  actual: string[],
  split = new Set<string>(),
): { lost: Map<string, number>; added: Map<string, number> } {
  const count = (words: string[]) => {
    const counts = new Map<string, number>();
    for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
    return counts;
  };
  const want = count(expected);
  const have = count(actual);
  const lost = new Map<string, number>();
  const added = new Map<string, number>();
  for (const [word, n] of want)
    if (n > (have.get(word) ?? 0)) lost.set(word, n - (have.get(word) ?? 0));
  for (const [word, n] of have)
    if (n > (want.get(word) ?? 0)) added.set(word, n - (want.get(word) ?? 0));
  const take = (counts: Map<string, number>, word: string) => {
    const n = counts.get(word)! - 1;
    if (n) counts.set(word, n);
    else counts.delete(word);
  };
  for (const pair of split) {
    const [a, b] = pair.split(' ');
    while (lost.has(a) && lost.has(b) && added.has(a + b) && (a !== b || lost.get(a)! > 1)) {
      take(lost, a);
      take(lost, b);
      take(added, a + b);
    }
  }
  return { lost, added };
}
