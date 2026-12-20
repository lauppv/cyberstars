// Converts The Linux Command Line, Seventh Internet Edition (25.12A), by
// William Shotts, into a book of books/the-linux-command-line/ (#831). Run
// it again whenever the book changes:
//
//   npm run books:the-linux-command-line -w @cyberstars/content [-- --pdf <file>]
//
// The PDF is the book's only source. It is tagged, made with LibreOffice, so
// the converter reads its structure, not the place of the letters on the
// page: the headings give the chapters and sections, the book's own styles
// name its prompts, code, notes and boxes ("BOOK Prompt", "BOOK Note",
// "BOOK Boxout ..."), and tables, lists and figures are marked as such. The
// running heads and page numbers are no part of that structure, and the
// hyphens that split a word at the end of a line are marked as soft, so all
// of them go. The italic and bold of the text stay. The licence is CC
// BY-NC-ND: the text is not edited, only put in the book format (CLAUDE.md,
// Books). Before it writes anything it
// compares each chapter's words with pdftotext's of the same pages, so it
// needs poppler's pdftotext, and it refuses a chapter that adds, loses or
// changes a word. Running it again on the same PDF changes no file.
import { execFileSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { headingText } from '../books.js';
import { markdownWords, pdfWords, spacedPaths, wordDifference, wordsOf } from './book-words.js';
import { readStructTree, type StructElement, type StructKid } from './pdf-structure.js';
import { clearBook } from './bookConvert.js';

const PDF_FILE = 'TLCL-25.12A.pdf';
const PDF_DOWNLOAD = `https://downloads.sourceforge.net/project/linuxcommand/TLCL/25.12/${PDF_FILE}`;
const PDF_PAGE = `https://sourceforge.net/projects/linuxcommand/files/TLCL/25.12/${PDF_FILE}`;
const PDF_SHA256 = 'c6c564db237ea1d5f5758c5a0df5d8c804041ef483585259687d04d9ecf2cd05';
// The book's page: it has no page per chapter
const BOOK_PAGE = 'https://linuxcommand.org/tlcl.php';
const PICTURES = 'pictures';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'the-linux-command-line');

// Each lesson that shows "Read more in the book": the lesson, the chapter's
// number and the heading of the section that explains the same idea, as the
// book writes it; a chapter alone where the whole chapter does
const LESSON_LINKS: [lesson: string, chapter: number, section?: string][] = [
  ['what-is-terminal', 1, 'Terminal Emulators'],
  ['df-du', 1, 'Try Some Simple Commands'],
  ['tree-paths', 2, 'Understanding the Filesystem Tree'],
  ['pwd', 2, 'The Current Working Directory'],
  ['ls', 2, 'Listing the Contents of a Directory'],
  ['cd', 2, 'Changing the Current Working Directory'],
  ['ls-options', 3, 'More Fun with ls'],
  ['which-file', 3, 'Determining a File’s Type with file'],
  ['less', 3, 'Viewing File Contents with less'],
  ['wildcards', 4, 'Wildcards'],
  ['mkdir', 4, 'mkdir – Create Directories'],
  ['cp', 4, 'cp – Copy Files and Directories'],
  ['mv', 4, 'mv – Move and Rename Files'],
  ['rm', 4, 'rm – Remove Files and Directories'],
  ['rm-dir', 4, 'rm – Remove Files and Directories'],
  ['links', 4, 'ln – Create Links'],
  ['getting-help', 5, 'Getting a Command’s Documentation'],
  ['aliases', 5, 'Creating Our Own Commands with alias'],
  ['redirect-out', 6, 'Redirecting Standard Output'],
  ['redirect-append', 6, 'Redirecting Standard Output'],
  ['stderr', 6, 'Redirecting Standard Error'],
  ['redirect-in', 6, 'Redirecting Standard Input'],
  ['cat', 6, 'cat – Concatenate Files'],
  ['cat-options', 6, 'cat – Concatenate Files'],
  ['pipe', 6, 'Pipelines'],
  ['pipelines', 6, 'Filters'],
  ['wc', 6, 'wc – Print Line, Word, and Byte Counts'],
  ['grep', 6, 'grep – Print Lines Matching a Pattern'],
  ['head', 6, 'head / tail – Print First / Last Part of Files'],
  ['tail', 6, 'head / tail – Print First / Last Part of Files'],
  ['command-substitution', 7, 'Command Substitution'],
  ['quotes', 7, 'Quoting'],
  ['date-history', 8, 'Using History'],
  ['whoami-id', 9, 'Users, Group Members, and Everybody Else'],
  ['permissions-intro', 9, 'Reading, Writing, and Executing'],
  ['chmod-symbolic', 9, 'chmod – Change File Mode'],
  ['chmod-numeric', 9, 'chmod – Change File Mode'],
  ['ps', 10, 'Viewing Processes'],
  ['top', 10, 'Viewing Processes Dynamically with top'],
  ['kill', 10, 'Sending Signals to Processes with kill'],
  ['env-path', 11, 'What is Stored in the Environment?'],
  ['checksums', 15, 'Verifying Data'],
  ['find', 17, 'find – Find Files the Hard Way'],
  ['find-filters', 17, 'Tests'],
  ['find-actions', 17, 'Predefined Actions'],
  ['xargs', 17, 'xargs'],
  // touch has no section of its own: where the book first uses it
  ['touch', 17, 'A Return to the Playground'],
  ['gzip', 18, 'gzip'],
  ['tar-create', 18, 'tar'],
  ['tar-extract', 18, 'tar'],
  ['grep-regex', 19, 'What are Regular Expressions?'],
  ['grep-options', 19, 'grep'],
  ['sort', 20, 'sort'],
  ['sort-options', 20, 'sort'],
  ['uniq', 20, 'uniq'],
  ['cut', 20, 'cut'],
  ['diff', 20, 'diff'],
  ['decode', 20, 'tr'],
  ['sed', 20, 'sed'],
  ['first-script', 24, 'How to Write a Shell Script'],
  ['script-run', 24, 'Executable Permissions'],
  ['variables', 25, 'Variables and Constants'],
  ['functions', 26, 'Shell Functions'],
  ['exit-codes', 27, 'Exit Status'],
  ['if-test', 27, 'Using test'],
  ['while-read', 29, 'Reading Files with Loops'],
  ['script-errors', 30],
  ['script-arguments', 32, 'Accessing the Command Line'],
  ['for-loop', 33, 'for: Traditional Shell Form'],
];

// --- The PDF's text, by marked content ---

// A run of letters on a page, where pdf.js puts it
interface Glyphs {
  str: string;
  page: number;
  x: number;
  y: number;
  width: number;
  // The marks of the book's italic or bold text, as Markdown writes them
  emphasis: string;
}

interface PdfText {
  // The text of each marked content, by `<page object>:<mcid>`
  content: Map<string, Glyphs[]>;
  // Each page's number in the book, by its object number
  pageNumber: Map<number, number>;
  // Where each page's text is, between its running head and its number,
  // in points from the top of the page, for pdftotext to read only that
  // (a page of contents may hold no band clear of them: `mixed`)
  bands: { top: number; bottom: number; mixed: boolean }[];
  // Each figure's picture, by the page it is on
  pictures: Map<number, Buffer>;
}

// The text's italic and bold, in the book's serif letters: headings, the
// heads of tables and code have letters of their own
function emphasisOf(font: string): string {
  const style = /\+LiberationSerif(?:-(Bold|Italic|BoldItalic))?$/.exec(font);
  return { Italic: '*', Bold: '**', BoldItalic: '***' }[style?.[1] ?? ''] ?? '';
}

async function readText(pdf: Buffer): Promise<PdfText> {
  const doc = await getDocument({
    data: new Uint8Array(pdf),
    verbosity: 0,
    fontExtraProperties: true,
  }).promise;
  const content = new Map<string, Glyphs[]>();
  const pageNumber = new Map<number, number>();
  const bands: PdfText['bands'] = [{ top: 0, bottom: 0, mixed: false }];
  const pictures = new Map<number, Buffer>();
  for (let number = 1; number <= doc.numPages; number++) {
    const page = await doc.getPage(number);
    pageNumber.set(page.ref!.num, number);
    // The fonts come with the page's drawing
    const operators = await page.getOperatorList();
    const text = await page.getTextContent({ includeMarkedContent: true });
    // The marked contents open at this point, innermost last
    const open: string[] = [];
    const height = page.view[3];
    // Where the text is, and where the heads and numbers are, from the top
    const body = { top: Infinity, bottom: -Infinity, left: Infinity };
    const heads: number[] = [];
    for (const item of text.items) {
      if ('type' in item) {
        if (item.type === 'endMarkedContent') open.pop();
        // pdf.js gives a marked content's tag, which its types leave out
        else
          open.push((item as { tag?: string }).tag === 'Artifact' ? 'Artifact' : (item.id ?? ''));
        continue;
      }
      if (open.includes('Artifact')) {
        if (item.str.trim())
          heads.push(height - item.transform[5], height - item.transform[5] - item.height);
        continue;
      }
      if (item.str.trim()) {
        body.top = Math.min(body.top, height - item.transform[5] - item.height);
        body.bottom = Math.max(body.bottom, height - item.transform[5]);
        body.left = Math.min(body.left, item.transform[4]);
      }
      const id = [...open].reverse().find(Boolean);
      if (!id) {
        if (item.str.trim())
          throw new Error(`page ${number}: "${item.str}" is in no marked content`);
        continue;
      }
      const mcid = /^p(\d+)R_mc(\d+)$/.exec(id);
      if (!mcid) throw new Error(`page ${number}: a marked content named "${id}"`);
      const key = `${mcid[1]}:${mcid[2]}`;
      if (!content.has(key)) content.set(key, []);
      content.get(key)!.push({
        str: item.str,
        page: number,
        x: item.transform[4],
        y: item.transform[5],
        width: item.width,
        emphasis: emphasisOf((page.commonObjs.get(item.fontName) as { name: string }).name),
      });
    }
    const margin = MARGIN + (number % 2 ? ODD_PAGE_SHIFT : 0);
    if (body.left < margin - 0.5)
      throw new Error(`page ${number}: text left of the margin, at ${body.left}`);
    // A letter's lowest part hangs below its line
    const band = { top: Math.floor(body.top - 1), bottom: Math.ceil(body.bottom + 4) };
    bands.push({ ...band, mixed: heads.some((y) => y > band.top && y < band.bottom) });
    for (let i = 0; i < operators.fnArray.length; i++) {
      if (operators.fnArray[i] !== OPS.paintImageXObject) continue;
      const id = operators.argsArray[i][0] as string;
      const image = await new Promise<Picture>((resolve) => page.objs.get(id, resolve));
      if (pictures.has(number)) throw new Error(`page ${number} has two pictures`);
      pictures.set(number, png(image));
    }
  }
  return { content, pageNumber, bands, pictures };
}

// A picture's pixels as pdf.js gives them: RGB (kind 2) or RGBA (3)
interface Picture {
  width: number;
  height: number;
  kind: number;
  data: Uint8ClampedArray;
}

// A picture as PNG
function png(image: Picture) {
  const channels = image.kind === 3 ? 4 : image.kind === 2 ? 3 : 0;
  if (!channels) throw new Error(`a picture of kind ${image.kind}`);
  const row = image.width * channels;
  const raw = Buffer.alloc((row + 1) * image.height);
  for (let y = 0; y < image.height; y++) {
    Buffer.from(image.data.buffer, image.data.byteOffset + y * row, row).copy(
      raw,
      y * (row + 1) + 1,
    );
  }
  const chunk = (type: string, data: Buffer) => {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(zlib.crc32(body));
    return Buffer.concat([length, body, crc]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(image.width, 0);
  header.writeUInt32BE(image.height, 4);
  header[8] = 8;
  header[9] = channels === 4 ? 6 : 2;
  return Buffer.concat([
    Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// --- From the structure to Markdown ---

const element = (kid: StructKid | undefined): StructElement | undefined =>
  kid?.kind === 'element' ? kid : undefined;

// The book's code: a prompt with what the computer answers, a listing, or,
// inside a paragraph, a command or a file's name
const CODE = new Set(['BOOK Prompt', 'BOOK Teletype', 'Teletype', 'BOOK Teletype Inverted']);
const PARAGRAPH = new Set([
  'BOOK Text Body',
  'Text body',
  'Standard',
  'BOOK Table Contents',
  'Table Contents',
  'BOOK Table Heading',
]);
const SOFT_HYPHEN = '\u00ad';
// How far apart two lines' letters are at least, up and down: less is a
// letter raised or lowered on its line
const LINE = 4;
// How far apart two lines of a listing are, in points
const CODE_LINE = 13.05;

// The text of an even page starts 72pt from its left edge, an odd page's
// 108pt (`readText` checks it)
const MARGIN = 72.1;
const ODD_PAGE_SHIFT = 36;
// How wide the text is, from its left edge
const TEXT_WIDTH = 468;

class Converter {
  // The words a soft hyphen split at the end of a line, as pdftotext writes
  // them: the two halves with a space between
  split = new Set<string>();
  // The chapter's listing lines the page cut (`LISTING_CUTS`), each with
  // the times it was found
  cuts = new Map<string, number>();

  constructor(private text: PdfText) {}

  // Every run of letters an element holds, in order
  glyphs(node: StructElement): Glyphs[] {
    return node.kids.flatMap((kid) => {
      if (kid.kind === 'content') return this.text.content.get(`${kid.page}:${kid.mcid}`) ?? [];
      if (kid.kind === 'element') return kid.actualText === SOFT_HYPHEN ? [] : this.glyphs(kid);
      return [];
    });
  }

  // Whether an element starts on the page before another, or higher on the
  // same page
  precedes(a: StructElement, b: StructElement): boolean {
    const [first, second] = [a, b].map((node) => this.glyphs(node).find((g) => g.str.trim())!);
    return first.page < second.page || (first.page === second.page && first.y > second.y);
  }

  // A run of lists' items. LibreOffice's tree can split one of the book's
  // lists in two and put the second's items after the first's, where the
  // page has them among them: such lists are one again, their items in the
  // page's order
  listItems(lists: StructElement[]): StructElement[][] {
    const groups: StructElement[][] = [];
    for (const list of lists) {
      const items = list.kids.map(element) as StructElement[];
      const last = groups.at(-1)?.at(-1);
      if (last && items.some((item) => this.precedes(item, last))) groups.at(-1)!.push(...items);
      else groups.push(items);
    }
    return groups.map((items) =>
      [...items].sort((a, b) => (this.precedes(a, b) ? -1 : this.precedes(b, a) ? 1 : 0)),
    );
  }

  // The pages an element is on
  pages(node: StructElement): number[] {
    return this.glyphs(node).map((g) => g.page);
  }

  // A paragraph's words as Markdown, its code in backticks and its italic
  // and bold marked: a line's end is a space, unless a soft hyphen or a
  // word's own hyphen ends it, or it cuts an address, a path or an option
  inline(node: StructElement): string {
    type Piece = { text: string; code: boolean; emphasis: string };
    const pieces: Piece[] = [];
    const add = (text: string, code: boolean, emphasis: string) => {
      const last = pieces.at(-1);
      if (code) emphasis = '';
      if (last && last.code === code && last.emphasis === emphasis) last.text += text;
      else pieces.push({ text, code, emphasis });
    };
    // A soft hyphen ends the line it is on; the last letters placed, to
    // tell where a line ends: a new page, or a new line on the page
    let soft = false;
    let last: Glyphs | undefined;
    const walk = (el: StructElement, code: boolean, link: boolean) => {
      for (const kid of el.kids) {
        if (kid.kind === 'object') continue;
        if (kid.kind === 'element') {
          if (kid.actualText === SOFT_HYPHEN) {
            soft = true;
            continue;
          }
          if (kid.role === 'Figure' || kid.role === 'Div') continue;
          walk(kid, code || CODE.has(kid.role), link || kid.role === 'Link');
          continue;
        }
        for (const g of this.text.content.get(`${kid.page}:${kid.mcid}`) ?? []) {
          if (!g.str) continue;
          if (last && (last.page !== g.page || Math.abs(last.y - g.y) > LINE)) {
            const before = pieces.map((p) => p.text).join('');
            // An address a line cuts goes on without a space: the line ends
            // in one, and a link that starts no address of its own goes on
            // (a `www.` after a bare `https://` is the same one). The book
            // makes a link of the address's second half only
            const own =
              /^https?:\/\//.test(g.str) || (/^www\./.test(g.str) && !before.endsWith('://'));
            const address = link && /(https?:\/\/|www\.)\S*$/.test(before) && !own;
            // A path the line cuts goes on too: the line ends in a slash
            // after a letter, or in a slash alone before the rest of a path
            // (`/` then `usr/bin`). So does an option in code (`--` then
            // `regex`), where a dash in the prose is a word of its own
            const path = /\S\/$/.test(before) || (/(^|\s)\/$/.test(before) && /^\S*\//.test(g.str));
            const option = pieces.at(-1)!.code && /\S-$/.test(before);
            // pdftotext writes the address or the path as two words, as it
            // does a word a soft hyphen split
            if (soft || ((address || path) && !/-$/.test(before)))
              add(SOFT_HYPHEN, code, last.emphasis);
            else if (!address && !option && !/[\p{L}\p{N}]-$/u.test(before))
              add(' ', code, last.emphasis);
          }
          add(g.str, code, g.emphasis);
          soft = false;
          last = g;
        }
      }
    };
    walk(node, CODE.has(node.role), node.role === 'Link');
    // Each word a soft hyphen split, for the word check: pdftotext writes it
    // as two words
    for (const word of pieces
      .map((p) => p.text)
      .join('')
      .match(/\S*\u00ad\S*/g) ?? []) {
      const [before, after] = word.split(SOFT_HYPHEN).map(wordsOf);
      if (before.length && after.length) this.split.add(`${before.at(-1)} ${after[0]}`);
    }
    for (const piece of pieces) piece.text = piece.text.replaceAll(SOFT_HYPHEN, '');
    // Spaces at the edges of code and of italic or bold words belong to the
    // words around them
    const out: string[] = [];
    for (const piece of pieces) {
      const text = piece.text.replace(/\s+/g, ' ');
      if (!piece.code && !piece.emphasis) {
        out.push(escapeText(text));
        continue;
      }
      const lead = /^ */.exec(text)![0];
      const trail = / *$/.exec(text.slice(lead.length))![0];
      const words = text.slice(lead.length, text.length - trail.length);
      // A bold full stop is a full stop
      const emphasis = /[\p{L}\p{N}]/u.test(words) ? piece.emphasis : '';
      const marked = piece.code ? codeSpan(words) : emphasis + escapeText(words) + emphasis;
      out.push(lead, words ? marked : '', trail);
    }
    return out.join('').replace(/ +/g, ' ').trim();
  }

  // A block of code, its lines and columns as printed: the book's
  // typewriter letters are all one width, so a letter's place on the page
  // gives its column, and a tab's room becomes spaces. With `wraps`, a line
  // that ends less than eight letters short of the text's right edge ran
  // out of room: the book's own breaks come well before it. The PDF says
  // nothing of the space the page cut on, so each such line must be one
  // `LISTING_CUTS` names
  codeLines(nodes: StructElement[], wraps = false): string[] {
    const glyphs = nodes.flatMap((node) => this.glyphs(node));
    const lines: Glyphs[][] = [];
    for (const g of glyphs) {
      const line = lines.at(-1);
      const last = line?.at(-1);
      if (last && last.page === g.page && Math.abs(last.y - g.y) < 1) line!.push(g);
      else lines.push([g]);
    }
    const widths = glyphs.filter((g) => g.str.trim()).map((g) => g.width / g.str.length);
    if (!widths.length)
      throw new Error(`a block of code with no letters: ${glyphs.map((g) => g.str).join('')}`);
    widths.sort((a, b) => a - b);
    const letter = widths[Math.floor(widths.length / 2)];
    // An odd page's text starts further right, so a listing that goes on to
    // the next page keeps its columns
    const x = (g: Glyphs) => g.x - (g.page % 2 ? ODD_PAGE_SHIFT : 0);
    const left = Math.min(...lines.map((line) => Math.min(...line.map(x))));
    const text = (line: Glyphs[]) => {
      let out = '';
      for (const g of [...line].sort((a, b) => a.x - b.x)) {
        if (!g.str) continue;
        const column = Math.round((x(g) - left) / letter);
        if (column > out.length) out = out.padEnd(column);
        out += g.str;
      }
      return out.trimEnd();
    };
    // A blank line of the listing holds no letters: the room it leaves
    // between two lines on a page says it is there. One on a page break
    // leaves no room to see
    const out: string[] = [];
    let wrapped = false;
    lines.forEach((line, i) => {
      const above = lines[i - 1];
      const cut = above && this.cut(out.at(-1)!, text(line).trimStart());
      if (cut !== undefined) {
        out.push(`${out.pop()}${cut}${text(line).trimStart()}`);
      } else if (wrapped) {
        throw new Error(
          `a line of code the page cut, which LISTING_CUTS doesn't name: "${out.at(-1)}↵${text(line).trimStart()}"`,
        );
      } else {
        if (above?.[0].page === line[0].page) {
          const steps = Math.round((above[0].y - line[0].y) / CODE_LINE);
          for (let n = 1; n < steps; n++) out.push('');
        }
        out.push(text(line));
      }
      const end = Math.max(...line.map((g) => x(g) + g.width));
      wrapped = wraps && end > MARGIN + TEXT_WIDTH - 8 * letter;
    });
    return out.filter((line, i, all) => line || (i > 0 && i < all.length - 1));
  }

  // How a listing's line the page cut goes on: with the space the cut
  // stood on, if any. A word it cut is one again, where pdftotext writes
  // two, so the word check knows it as it does a word a soft hyphen split
  cut(before: string, after: string): string | undefined {
    for (const [cut, found] of this.cuts) {
      const [end, start] = cut.split('↵');
      if (!before.endsWith(end.trimEnd()) || !after.startsWith(start)) continue;
      this.cuts.set(cut, found + 1);
      if (end.endsWith(' ')) return ' ';
      const [last, first] = [wordsOf(before).at(-1), wordsOf(after)[0]];
      if (last && first) this.split.add(`${last} ${first}`);
      return '';
    }
    return undefined;
  }

  // A paragraph of code alone that runs over several lines: its lines as
  // the book breaks them, which code inside a paragraph would join
  codeParagraph(node: StructElement, wraps = true): string[] | undefined {
    const onlyCode = (el: StructElement): boolean =>
      CODE.has(el.role) ||
      el.kids.every((kid) => {
        if (kid.kind === 'content')
          return (this.text.content.get(`${kid.page}:${kid.mcid}`) ?? []).every(
            (g) => !g.str.trim(),
          );
        if (kid.kind === 'element')
          return kid.role !== 'Figure' && kid.role !== 'Div' && onlyCode(kid);
        return true;
      });
    if (!onlyCode(node) || !this.glyphs(node).some((g) => g.str.trim())) return undefined;
    const lines = this.codeLines([node], wraps);
    return lines.length > 1 ? lines : undefined;
  }

  // A cell's or a list item's text on one line: its paragraphs and lines
  // joined by <br>, code in backticks
  cellText(cell: StructElement): string {
    const lines: string[] = [];
    for (const kid of cell.kids) {
      const el = element(kid);
      if (!el) {
        throw new Error(`text loose in a ${cell.role}`);
      }
      if (el.role === 'L') {
        for (const item of el.kids.map(element)) {
          const [label, body] = (item?.kids ?? []).map(element);
          lines.push(`${this.inline(label!)} ${this.cellText(body!)}`);
        }
      } else if (CODE.has(el.role)) {
        lines.push(...this.codeLines([el]).map((line) => (line.trim() ? codeSpan(line) : '')));
      } else if (el.role === 'Div') {
        lines.push(...el.kids.map(element).map((k) => this.cellText(k!)));
      } else if (
        PARAGRAPH.has(el.role) ||
        el.role === 'Span' ||
        el.role === 'BOOK Boxout Text Body'
      ) {
        // A paragraph of code alone keeps the book's lines (one form of an
        // expression a line), but a cell is narrow: a line it cut is named
        // in LISTING_CUTS, as a listing's is. Words run on over its lines
        const code = this.codeParagraph(el, false);
        if (code)
          lines.push(...code.filter((line) => line.trim()).map((line) => codeSpan(line.trim())));
        else lines.push(this.inline(el));
      } else {
        throw new Error(`a ${el.role} in a table's cell`);
      }
    }
    return lines.join('<br>').replace(/\|/g, '\\|');
  }

  // A table as GitHub writes one: a cell spread over several columns or
  // rows leaves the others empty, and a first row of headings is the head
  table(table: StructElement): string {
    const rows = table.kids.map(element).filter((row): row is StructElement => row?.role === 'TR');
    if (rows.length !== table.kids.length) throw new Error('a table holds more than rows');
    const span = (cell: StructElement, name: 'ColSpan' | 'RowSpan') => {
      for (const a of cell.attributes) if (typeof a[name] === 'number') return a[name] as number;
      return 1;
    };
    // LibreOffice spreads every cell of some tables over two columns
    const cells = rows.flatMap((row) => row.kids.map(element));
    const unit = cells.every((cell) => span(cell!, 'ColSpan') === 2) ? 2 : 1;
    const grid: (string | undefined)[][] = rows.map(() => []);
    rows.forEach((row, r) => {
      let c = 0;
      for (const kid of row.kids) {
        const cell = element(kid)!;
        while (grid[r][c] !== undefined) c++;
        const across = span(cell, 'ColSpan') / unit;
        const down = span(cell, 'RowSpan');
        for (let i = 0; i < down; i++) {
          for (let j = 0; j < across; j++)
            grid[r + i][c + j] = i === 0 && j === 0 ? this.cellText(cell) : '';
        }
        c += across;
      }
    });
    const width = Math.max(...grid.map((row) => row.length));
    const line = (row: (string | undefined)[]) =>
      `| ${Array.from({ length: width }, (_, i) => row[i] ?? '').join(' | ')} |`;
    const first = rows[0].kids.map(element);
    const heading =
      first.every((cell) => cell!.role === 'TH') ||
      first.some((cell) => element(cell!.kids[0])?.role === 'BOOK Table Heading');
    const head = heading ? grid.shift()! : [];
    return [line(head), `|${' --- |'.repeat(width)}`, ...grid.map(line)].join('\n');
  }

  // A list, its items' first lines after their marks and the rest indented.
  // A numbered list right after another takes `)` after its numbers, and a
  // bulleted list right after another `*`, so Markdown keeps them two lists,
  // as the book's tree has them
  list(items: (StructElement | undefined)[], after = ''): string {
    const outer = after.split('\n').filter((line) => /^\S/.test(line));
    const delimiter = /^\d+\. /.test(outer.at(-1) ?? '') ? ')' : '.';
    const bullet = /^- /.test(outer.at(-1) ?? '') ? '* ' : '- ';
    return items
      .map((item) => {
        const [label, body] = (item?.kids ?? []).map(element);
        if (label?.role !== 'Lbl' || body?.role !== 'LBody')
          throw new Error('a list item without its label');
        const mark = this.glyphs(label)
          .map((g) => g.str)
          .join('')
          .trim();
        const number = /^(\d+)[.)]$/.exec(mark);
        const marker = number ? `${number[1]}${delimiter} ` : bullet;
        const blocks = this.blocks(body.kids.map(element) as StructElement[]);
        return blocks
          .join('\n\n')
          .split('\n')
          .map((line, i) =>
            i === 0 ? marker + line : line ? ' '.repeat(marker.length) + line : '',
          )
          .join('\n');
      })
      .join('\n');
  }

  // A figure: its picture, with its caption as the book writes it
  figure(holder: StructElement, pictures: Map<string, Buffer>): string {
    const caption = findAll(holder, 'FigureCaption')[0];
    const figure = findAll(holder, 'Figure')[0];
    if (!caption || !figure) throw new Error('a figure without its caption');
    const page = this.pages(caption)[0];
    const picture = this.text.pictures.get(page);
    if (!picture) throw new Error(`page ${page}: no picture for the figure`);
    // The caption as text, without its italic
    const words = plainText(this.inline(caption));
    const number = /^Figure (\d+):/.exec(words);
    if (!number) throw new Error(`a figure's caption: ${words}`);
    const file = `${PICTURES}/figure-${number[1]}.png`;
    pictures.set(file, picture);
    return `![${escapeWords(words.replace(/^Figure \d+: /, ''))}](${file} "${words.replace(/["\\]/g, '\\$&')}")`;
  }

  // A chapter's blocks, in order, as Markdown
  blocks(nodes: StructElement[], pictures = new Map<string, Buffer>()): string[] {
    const out: string[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const run = (roles: (el: StructElement) => boolean) => {
        const found = [node];
        while (nodes[i + 1] && roles(nodes[i + 1])) found.push(nodes[++i]);
        return found;
      };
      if (node.role === 'H3' || node.role === 'H4') {
        out.push(`${node.role === 'H3' ? '##' : '###'} ${this.inline(node)}`);
      } else if (CODE.has(node.role)) {
        out.push(fence(this.codeLines(run((el) => CODE.has(el.role))).join('\n')));
      } else if (findAll(node, 'FigureCaption').length) {
        const before = this.inline(node);
        if (before) out.push(before);
        out.push(this.figure(node, pictures));
      } else if (node.role === 'TableCaption') {
        out.push(this.inline(node));
      } else if (node.role === 'Table') {
        out.push(this.table(node));
      } else if (node.role === 'L') {
        for (const items of this.listItems(run((el) => el.role === 'L')))
          out.push(this.list(items, out.at(-1)));
      } else if (node.role === 'BOOK Note') {
        const paragraphs = run((el) => el.role === 'BOOK Note').map((el) => this.inline(el));
        // A tip or a warning says so first
        const kind = /^(Tip|Warning)\b/.exec(plainText(paragraphs[0]))?.[1].toUpperCase() ?? 'NOTE';
        out.push(note('', paragraphs, kind));
      } else if (node.role === 'BOOK Quotation') {
        const quote = run((el) => el.role === 'BOOK Quotation').map((el) => this.inline(el));
        out.push(quote.map((p) => `> ${p}`).join('\n>\n'));
      } else if (node.role === 'BOOK Boxout Heading 3' || node.role === 'BOOK Boxout Text Body') {
        const title = node.role === 'BOOK Boxout Heading 3' ? this.inline(node) : '';
        const body = node.role === 'BOOK Boxout Text Body' ? [node] : [];
        while (nodes[i + 1] && inBox(nodes[i + 1])) body.push(nodes[++i]);
        out.push(note(title, this.boxBlocks(body)));
      } else if (PARAGRAPH.has(node.role)) {
        // A paragraph that holds a table is the box's frame
        const tables = findAll(node, 'Table');
        const code = this.codeParagraph(node);
        if (tables.length) out.push(...tables.map((t) => this.table(t)));
        else if (code) out.push(fence(code.join('\n')));
        else out.push(this.inline(node));
      } else {
        throw new Error(`a ${node.role} in a chapter`);
      }
    }
    return out.filter(Boolean);
  }

  // A box's paragraphs, lists and tables
  boxBlocks(nodes: StructElement[]): string[] {
    return nodes.flatMap((node) => {
      if (node.role === 'L') return [this.list(node.kids.map(element))];
      const tables = findAll(node, 'Table');
      if (tables.length) {
        const words = this.inline(node);
        return [...(words ? [words] : []), ...tables.map((t) => this.table(t))];
      }
      const code = this.codeParagraph(node);
      return [code ? fence(code.join('\n')) : this.inline(node)];
    });
  }
}

// What a box holds after its title: its paragraphs, and lists of them
function inBox(node: StructElement): boolean {
  if (node.role === 'BOOK Boxout Text Body') return true;
  return node.role === 'L' && findAll(node, 'BOOK Boxout Text Body').length > 0;
}

function findAll(node: StructElement, role: string): StructElement[] {
  return node.kids.flatMap((kid) => {
    if (kid.kind !== 'element') return [];
    return kid.role === role ? [kid] : findAll(kid, role);
  });
}

// A note: GitHub's alert, with the box's title when it has one
function note(title: string, blocks: string[], kind = 'NOTE'): string {
  const lines = [`[!${kind}]${title ? ` ${title}` : ''}`, ...blocks.join('\n\n').split('\n')];
  return lines.map((line) => (line ? `> ${line}` : '>')).join('\n');
}

// Code in a paragraph, its backticks longer than any it holds
function codeSpan(code: string): string {
  const longest = Math.max(0, ...(code.match(/`+/g) ?? []).map((run) => run.length));
  const ticks = '`'.repeat(longest + 1);
  return /^`|`$|^ .* $/.test(code) ? `${ticks} ${code} ${ticks}` : `${ticks}${code}${ticks}`;
}

// A fence longer than any run of backticks in the code
function fence(code: string): string {
  const longest = Math.max(0, ...(code.match(/`+/g) ?? []).map((run) => run.length));
  const ticks = '`'.repeat(Math.max(3, longest + 1));
  return `${ticks}text\n${code}\n${ticks}`;
}

// Words as they are, whatever Markdown would make of them: its marks
// escaped, an address a link
function escapeText(text: string): string {
  const parts: string[] = [];
  let at = 0;
  const url = /\b(?:https?:\/\/|www\.)\S+/g;
  for (let match = url.exec(text); match; match = url.exec(text)) {
    let address = match[0];
    // Punctuation that ends the sentence, and a bracket that closes one
    // opened before the address, are not part of it
    for (;;) {
      const trimmed = address.replace(/[.,;:!?'’”]+$/, '');
      const open = (trimmed.match(/\(/g) ?? []).length;
      const close = (trimmed.match(/\)/g) ?? []).length;
      const next = trimmed.endsWith(')') && close > open ? trimmed.slice(0, -1) : trimmed;
      if (next === address) break;
      address = next;
    }
    parts.push(escapeWords(text.slice(at, match.index)));
    const link = address.startsWith('www.') ? `http://${address}` : address;
    parts.push(address.startsWith('www.') ? `[${escapeWords(address)}](${link})` : `<${address}>`);
    at = match.index + address.length;
    url.lastIndex = at;
  }
  parts.push(escapeWords(text.slice(at)));
  return parts.join('');
}

function escapeWords(text: string): string {
  return text
    .replace(/[\\`*_[\]<>~]/g, '\\$&')
    .replace(/&(?=[#A-Za-z0-9]+;)/g, '\\&')
    .replace(/^(\d+)([.)])(\s|$)/, '$1\\$2$3')
    .replace(/^([-+=>#])/, '\\$1');
}

// Where pdftotext reads the page otherwise than its letters say, each as
// the word check reads it (hyphens left out), then as the book has it:
// an `ls -l` line the page cuts after its permissions, which pdftotext
// joins to the next as a hyphenated word; the TeX logo, whose lowered E it
// takes for a word of its own; and spaces it drops between letters
const PDFTOTEXT_READS: Record<string, [pdftotext: string, book: string][]> = {
  'compiling-programs': [['rwrr1', 'rwrr 1']],
  networking: [['rwrwr1', 'rwrwr 1']],
  'formatting-output': [
    ['T EX', 'TEX'],
    ['T EX,', 'TEX,'],
  ],
  'flow-control-branching-with-if': [['X=5', 'X = 5']],
};

// The lines of a listing the page cut, as the chapter has them, `↵` where
// the cut is: the line goes on, a reader copies a whole command. The PDF
// marks no cut, nor the space it may stand on, and a listing's output is
// as wide: each is named, a space before `↵` where the book has one
const LISTING_CUTS: Record<string, string[]> = {
  'advanced-keyboard-tricks': ['Alt-↵Backspace'],
  'archiving-and-backup': [
    "--wildcards 'home/me/pla↵yground/dir-*/file-A'",
    "'file-A' -exec tar rf ↵playground.tar",
    'tar cf - --files-↵from=-',
    "'file-A' | tar czf ↵playground.tgz",
    "'file-A' | tar cjf ↵playground.tbz",
    "Documents' | tar ↵xf -",
    '/home /usr/local ↵/media/BigDisk/backup',
    '--rsh=ssh /etc /home ↵/usr/local',
    'archive.linux.duke.edu/↵fedora/',
  ],
  arrays: ['[3]=Wed [4]=Thu ↵[5]=Fri'],
  'flow-control-branching-with-if': ['"equals 5"; else echo ↵"does', '"$MAX_VAL" \\) ]; ↵then'],
  'flow-control-looping-with-while-until': ['version release; ↵do'],
  'formatting-output': [
    '-f distros-nl.s↵ed |',
    'the lazy dog." ↵| fold',
    '<title>%s</title>\\n↵\\t</head>',
    '"Page Tit↵le"',
    'groff -mandoc -T ↵ascii',
    'groff -mandoc | ↵head',
    'groff -mandoc > ↵~/Desktop/ls.ps',
    '-f distros-tbl↵.sed',
  ],
  networking: ['ubuntu-24.04-desktop-↵amd64.iso'],
  'package-management': ['apt, apt-get, ↵aptitude'],
  printing: ['nroff -P -c -man ↵| cat', '-o page-left=36 ↵-o cpi=12', '~/Desktop/ls.ps -L ↵66'],
  redirection: ['>> logfile.txt; ↵command3', '| tail -n +6 > ↵text.txt'],
  'regular-expressions': [
    "'^\\(?[0-9][0-9][0-9]↵\\)? [0-9]",
    "'^\\(?[0-9][0-9][0-9]\\)↵? [0-9]",
    "'^[[:upper:]][[:upper:]↵[:lower:]",
    "'^[[:upper:]][[:upp↵er:][:lower:]",
    "'^\\(?[0-9]{3}\\)? [0-↵9]{3}-[0-9]{4}$'",
    "'^\\(?[0-9]{3}\\)? [0-9]↵{3}-[0-9]{4}$'",
    "'^\\(?[0-9]{3}\\)? [0-9↵]{3}-[0-9]{4}$'",
    '${RANDO↵M:0:3}',
    "[0-9]{3}-[0-9]{4}$' ↵phonelist.txt",
  ],
  'searching-for-files': [
    '-or ( -type d -not -perm ↵0700 )',
    '-or \\( -type d ↵-not',
    "'file-B' -exec touch ↵'{}'",
    '0600 \\) -or \\( ↵-type',
    '-perm 0600 -exec ↵chmod',
    '0700 -exec chmod ↵0700',
  ],
  'starting-a-project': ['current/images/↵cdrom"'],
  'text-processing': [
    'distros.txt > dis↵tros-by-date.txt',
    'distros-versions.t↵xt',
    'distros-names.txt > distros-↵key-names.txt',
    'distros-vernums.txt > distro↵s-key-vernums.txt',
    'distros-key-vernums.txt | ↵head',
    '\\{4\\}\\↵)$/',
    "-\\2/' dis↵tros.txt",
  ],
  'writing-your-first-script': ['-perm 0600 -exec ↵chmod', '0700 -exec chmod ↵0700'],
};

// --- The book ---

interface Chapter {
  name: string;
  // As the contents list it, and as its heading in Markdown
  title: string;
  heading: string;
  number?: string;
  part?: string;
  nodes: StructElement[];
  pages: [first: number, last: number];
}

function chaptersOf(document: StructElement, converter: Converter): Chapter[] {
  const chapters: Chapter[] = [];
  let part: string | undefined;
  let started = false;
  const slugger = new GithubSlugger();
  for (const kid of document.kids) {
    const node = element(kid);
    if (!node) throw new Error('the document holds content outside its paragraphs');
    const words = node.role === 'H1' || node.role === 'H2' ? converter.inline(node) : '';
    if (node.role === 'H2' && words === 'Introduction') started = true;
    if (!started) continue;
    // The Index and the Colophon after it go
    if (node.role === 'Index') break;
    if (node.role === 'H1') {
      part = words;
      continue;
    }
    if (node.role === 'H2') {
      const numbered = /^(\d+) – (.+)$/.exec(words);
      const heading = numbered ? numbered[2] : words;
      const title = plainText(heading);
      chapters.push({
        name: slugger.slug(title).replace(/-+/g, '-'),
        title,
        heading,
        ...(numbered ? { number: numbered[1] } : {}),
        ...(numbered && part ? { part } : {}),
        nodes: [],
        pages: [0, 0],
      });
      continue;
    }
    chapters.at(-1)!.nodes.push(node);
  }
  for (const chapter of chapters) {
    const pages = chapter.nodes.flatMap((node) => converter.pages(node));
    chapter.pages = [Math.min(...pages), Math.max(...pages)];
  }
  return chapters;
}

// The words pdftotext reads on a chapter's pages, between their running
// heads and page numbers, against the converted chapter's
function checkWords(
  pdfFile: string,
  text: PdfText,
  split: Set<string>,
  chapter: Chapter,
  markdown: string,
  headingPages: number,
) {
  // The chapter's heading stands on its first page, a page before its text
  // when the chapter opens a part
  const [first, last] = [headingPages, chapter.pages[1]];
  const pages: string[] = [];
  for (let page = first; page <= last; page++) {
    const { top, bottom, mixed } = text.bands[page];
    if (mixed) throw new Error(`page ${page}: a running head or a number among its text`);
    if (top > bottom) continue;
    const at = ['-x', '0', '-y', String(top), '-W', '10000', '-H', String(bottom - top)];
    pages.push(
      execFileSync(
        'pdftotext',
        ['-f', String(page), '-l', String(page), ...at, '-enc', 'UTF-8', pdfFile, '-'],
        {
          encoding: 'utf8',
        },
      ),
    );
  }
  const spaced = spacedPaths(pages, markdown);
  if (spaced.length)
    throw new Error(`${chapter.name}: a path the line cuts has a space: ${spaced.join(', ')}`);
  const expected = pdfWords(pages);
  for (const [read, book] of PDFTOTEXT_READS[chapter.name] ?? []) {
    const [from, to] = [read.split(' '), book.split(' ')];
    const find = () =>
      expected.findIndex((_word, i) => from.every((word, j) => expected[i + j] === word));
    let at = find();
    if (at === -1) throw new Error(`${chapter.name}: pdftotext no longer reads "${read}"`);
    for (; at !== -1; at = find()) expected.splice(at, from.length, ...to);
  }
  const { lost, added } = wordDifference(
    expected,
    markdownWords(
      `# ${chapter.number ? `${chapter.number} – ` : ''}${chapter.heading}\n\n${markdown}`,
    ),
    split,
  );
  if (lost.size || added.size) {
    const list = (words: Map<string, number>) =>
      [...words]
        .slice(0, 20)
        .map(([word, n]) => (n > 1 ? `${word} ×${n}` : word))
        .join(' ');
    throw new Error(
      `${chapter.name}: the words differ from the PDF's\n  lost: ${list(lost)}\n  added: ${list(added)}`,
    );
  }
}

const parse = (text: string) => unified().use(remarkParse).use(remarkGfm).parse(text) as Root;

// What a line of Markdown says, without its marks
function plainText(markdown: string): string {
  return headingText(parse(`# ${markdown}`).children[0] as Heading);
}

// The heading's id in a chapter, made as the reader and `checkBooks` make them
function sectionId(markdown: string, section: string): string | undefined {
  const slugger = new GithubSlugger();
  let found: string | undefined;
  const plain = (text: string) => text.replace(/[’']/g, "'");
  visit(parse(markdown), 'heading', (node) => {
    const words = headingText(node);
    const id = slugger.slug(words);
    if (plain(words) === plain(section)) {
      if (found) throw new Error(`"${section}" is two headings`);
      found = id;
    }
  });
  return found;
}

const LICENCE = `# The Linux Command Line

The Linux Command Line, Seventh Internet Edition (25.12A), by William Shotts.
Copyright ©2026, William Shotts.
Online: ${BOOK_PAGE}

This work is licensed under the Creative Commons
Attribution-Noncommercial-No Derivative Works 3.0 United States License.
To view a copy of this license, visit
https://creativecommons.org/licenses/by-nc-nd/3.0/us/ or send a letter to
Creative Commons, PO Box 1866, Mountain View, CA 94042.

CyberStars publishes it as web pages, one per chapter, converted from the
PDF ${PDF_FILE} (SHA-256 ${PDF_SHA256}), the text unchanged. The front
matter, the Index and the Colophon are left out.

Linux® is the registered trademark of Linus Torvalds. All other trademarks
belong to their respective owners.
`;

async function readPdf(): Promise<{ file: string; bytes: Buffer }> {
  const given = process.argv.indexOf('--pdf');
  let file: string;
  if (given !== -1) {
    file = process.argv[given + 1];
  } else {
    file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tlcl-')), PDF_FILE);
    const response = await fetch(PDF_DOWNLOAD, { headers: { 'User-Agent': 'Wget' } });
    if (!response.ok) throw new Error(`${PDF_DOWNLOAD}: ${response.status} ${response.statusText}`);
    fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  }
  const bytes = fs.readFileSync(file);
  const hash = crypto.createHash('sha256').update(bytes).digest('hex');
  if (hash !== PDF_SHA256) throw new Error(`${file}: SHA-256 ${hash}, not ${PDF_SHA256}`);
  return { file, bytes };
}

async function main() {
  const { file, bytes } = await readPdf();
  const tree = readStructTree(bytes);
  const document = element(tree.kids[0]);
  if (tree.kids.length !== 1 || document?.role !== 'Document')
    throw new Error('the tree holds no single document');
  const text = await readText(bytes);
  const converter = new Converter(text);
  // The page each chapter's heading is on
  const headingPage = new Map<string, number>();
  const chapters = chaptersOf(document, converter);
  for (const kid of document.kids) {
    const node = element(kid)!;
    if (node.role !== 'H2') continue;
    const words = converter.inline(node);
    const chapter = chapters.find(
      (c) => (c.number ? `${c.number} – ${c.heading}` : c.heading) === words,
    );
    if (chapter) headingPage.set(chapter.name, converter.pages(node)[0]);
  }

  const pictures = new Map<string, Buffer>();
  const texts = new Map<string, string>();
  const problems: string[] = [];
  for (const chapter of chapters) {
    // A chapter's word check knows only the words its own soft hyphens split
    converter.split = new Set();
    converter.cuts = new Map((LISTING_CUTS[chapter.name] ?? []).map((cut) => [cut, 0]));
    const markdown = `# ${chapter.heading}\n\n${converter.blocks(chapter.nodes, pictures).join('\n\n')}\n`;
    for (const [cut, found] of converter.cuts)
      if (!found) problems.push(`${chapter.name}: no listing's line is cut at "${cut}"`);
    try {
      checkWords(
        file,
        text,
        converter.split,
        chapter,
        markdown.replace(/^# .*\n\n/, ''),
        headingPage.get(chapter.name)!,
      );
    } catch (error) {
      problems.push((error as Error).message);
    }
    texts.set(chapter.name, markdown);
  }
  if (problems.length) {
    // The chapters as they came out, to see where they differ
    const drafts = fs.mkdtempSync(path.join(os.tmpdir(), 'tlcl-drafts-'));
    for (const [name, markdown] of texts)
      fs.writeFileSync(path.join(drafts, `${name}.md`), markdown);
    throw new Error(
      `${problems.join('\n')}\nNothing written; the chapters as converted are in ${drafts}`,
    );
  }

  const lessons: BookLessonLink[] = LESSON_LINKS.map(([lesson, number, section]) => {
    const chapter = chapters.find((c) => c.number === String(number));
    if (!chapter) throw new Error(`${lesson}: no chapter ${number}`);
    if (!section) return { lesson, chapter: chapter.name };
    const id = sectionId(texts.get(chapter.name)!, section);
    if (!id) throw new Error(`${lesson}: chapter ${number} has no section "${section}"`);
    return { lesson, chapter: chapter.name, section: id };
  });
  const book: Book = {
    title: 'The Linux Command Line',
    authors: ['William Shotts'],
    edition: '7 (25.12A)',
    course: 'linux',
    licence: {
      name: 'CC BY-NC-ND 3.0 United States',
      url: 'https://creativecommons.org/licenses/by-nc-nd/3.0/us/',
    },
    source: { url: PDF_PAGE, version: `${PDF_FILE}, SHA-256 ${PDF_SHA256}` },
    changes: 'converted to web pages, text unchanged',
    chapters: chapters.map(
      (chapter): BookChapter => ({
        name: chapter.name,
        title: chapter.title,
        ...(chapter.number ? { number: chapter.number } : {}),
        original: BOOK_PAGE,
        ...(chapter.part ? { part: chapter.part } : {}),
      }),
    ),
    lessons,
    // The author allows a translation only with his permission, and never a
    // machine one, so the book stays in English; a reader of the site in
    // Romanian is told why
    notTranslated: {
      ro: {
        note: 'Cartea aceasta nu a putut fi tradusă în română din cauza drepturilor autorului: o traducere are nevoie de permisiunea lui, iar regulile lui nu permit traducerea automată.',
        url: 'https://linuxcommand.org/lc3_translations.php',
      },
    },
  };

  clearBook(OUT);
  fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
  for (const [name, markdown] of texts) fs.writeFileSync(path.join(OUT, `${name}.md`), markdown);
  for (const [picture, content] of pictures) fs.writeFileSync(path.join(OUT, picture), content);
  console.log(
    `books/the-linux-command-line: ${chapters.length} chapters, ${lessons.length} lesson links, ${pictures.size} pictures`,
  );
}

await main();
