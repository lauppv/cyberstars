// Converts Embedded Controllers Using C and Arduino, 2nd edition (version
// 2.1.11), by James M. Fiore, into a book of books/embedded-controllers/
// (#835). Run it again whenever the book changes:
//
//   npm run books:embedded-controllers -w @cyberstars/content -- --odt <file>
//
// The source is the author's own LibreOffice file, `EmbeddedControllers.odt`,
// downloaded by hand from his page (his site refuses a script) and pinned by
// its SHA-256: the styles, tables and pictures named below are this file's.
// The file says little by its styles, so the converter reads it by what it
// looks like: code is what is written in Courier, a box around code a
// listing, a box around text a quote, and only the chapters named below and
// the lines numbered like their sections are headings. The Arduino
// reference's and the paragraphs' headings are bold lines and paragraphs.
// The three figures drawn with LibreOffice's shapes are drawn again as SVG.
// The text is not edited. Before it writes anything it compares each
// chapter's words with the file's and refuses a chapter that adds, loses or
// changes one. It needs `unzip`. Run again on the same file it changes no
// file.
import { execFileSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseArgs } from 'util';
import { JSDOM } from 'jsdom';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { clearBook, fenced, headingsOf, parseChapter } from './bookConvert.js';
import { markdownWords, wordDifference, wordsOf } from './book-words.js';

const ODT_FILE = 'EmbeddedControllers.odt';
const ODT_SHA256 = 'e2a36b6e868f0cf32e2bf39b1ece72f8a23bee7c5ba3fccaa8e497a31302dea7';
// The book's page: it has no page per chapter
const BOOK_PAGE = 'https://www.jimfiore.org/Books.html';
const PICTURES = 'pictures';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'embedded-controllers');

// Every chapter: the line that opens it, its number and the name of its page.
// An appendix's title is on the line under it
const CHAPTERS: { opens: string; name: string; number?: string; title: string }[] = [
  { opens: 'Introduction', name: 'introduction', title: 'Introduction' },
  ...(
    [
      ['Course Introduction', 'course-introduction'],
      ['C Memory Organization', 'c-memory-organization'],
      ['C Language Basics', 'c-language-basics'],
      ['C Basics II', 'c-basics-ii'],
      ['C Storage Types and Scope', 'c-storage-types-and-scope'],
      ['C Arrays and Strings', 'c-arrays-and-strings'],
      ['C Conditionals and Looping', 'c-conditionals-and-looping'],
      ['C Pointers and Addresses', 'c-pointers-and-addresses'],
      ['C Look-up Tables', 'c-look-up-tables'],
      ['C Structures', 'c-structures'],
      ['C Linked Lists', 'c-linked-lists'],
      ['C Memory', 'c-memory'],
      ['C File IO', 'c-file-io'],
      ['C Command Line Args and More', 'c-command-line-args-and-more'],
      ['Embedded Programming', 'embedded-programming'],
      ['Hardware Architecture', 'hardware-architecture'],
      ['AVR ATmega 328P Overview', 'avr-atmega-328p-overview'],
      ['Bits & Pieces: #include and #define', 'include-and-define'],
      ['Bits & Pieces: Digital Output Circuitry', 'digital-output-circuitry'],
      ['Bits & Pieces: Digital Input Circuitry', 'digital-input-circuitry'],
      ['Bits & Pieces: pinMode()', 'pinmode'],
      ['Bits & Pieces: digitalWrite()', 'digitalwrite'],
      ['Bits & Pieces: delay()', 'delay'],
      ['Bits & Pieces: digitalRead()', 'digitalread'],
      ['Bits & Pieces: Analog Input Circuitry', 'analog-input-circuitry'],
      ['Bits & Pieces: analogRead()', 'analogread'],
      ['Bits & Pieces: analogWrite()', 'analogwrite'],
      ['Bits & Pieces: Timer/Counters', 'timer-counters'],
      ['Bits & Pieces: Interrupts', 'interrupts'],
    ] as const
  ).map(([title, name], i) => ({
    opens: `${i + 1}. ${title}`,
    name,
    number: String(i + 1),
    title,
  })),
  {
    opens: 'Appendix A',
    name: 'atmega-328p-register-map',
    number: 'A',
    title: 'ATmega 328P Register Map',
  },
  {
    opens: 'Appendix B',
    name: 'answers-to-selected-problems',
    number: 'B',
    title: 'Answers to Selected Problems',
  },
];
// Where the book ends for the web: its Index lists page numbers
const END = 'Index';

// Each lesson that shows "Read more in the book": the chapter's number, and
// the section's title where one section explains the same idea
const LESSON_LINKS: [lessons: string[], chapter: number, section?: string][] = [
  [['number-sizes'], 4, '4.2 Variable Sizes'],
  [['status-byte'], 4, '4.4 Bitwise Operations'],
  [['registers'], 18],
  [['ghost-presses'], 20],
  [['dark-light'], 21],
  [['first-light'], 22],
  [['blink', 'heartbeat', 'blink-without-delay', 'two-jobs', 'millis'], 23],
  [['read-a-button', 'one-press', 'light-switch', 'bumper'], 24],
  [['volts'], 25],
  [['analog-read', 'temperature'], 26],
  [['half-speed', 'pwm-on-the-scope', 'soft-start'], 27],
  [['interrupt'], 29, '29.2 External Interrupts'],
];

// The pictures the chapters show, by LibreOffice's name for each, with what
// each shows
const PICTURE_FILES: Record<string, { name: string; alt: string }> = {
  graphics4: {
    name: 'figure-16-1',
    alt: 'Block diagram of the AVR core: the flash program memory, program counter, instruction register and decoder, the 32 general purpose registers, the ALU, the status register, the data SRAM, the EEPROM and the I/O modules, joined by an 8-bit data bus',
  },
  graphics5: {
    name: 'arduino-uno-board',
    alt: 'An Arduino Uno board seen from above, with a USB cable plugged in',
  },
  graphics6: {
    name: 'atmega-328p-block-diagram',
    alt: 'Block diagram of the ATmega 328P: the AVR CPU with its flash, SRAM and EEPROM, the timers, the A/D converter, the USART, SPI and TWI units, and ports B, C and D',
  },
  graphics7: {
    name: 'arduino-uno-schematic',
    alt: 'Schematic of the Arduino Uno Rev3 board, turned on its side',
  },
  graphics8: {
    name: 'figure-19-1',
    alt: 'Circuit of one general purpose I/O pin: the DDxn and PORTxn flip-flops, the pull-up resistor with its transistor, the tri-state buffers, the synchronizer and the data bus',
  },
  graphics9: {
    name: 'figure-19-2',
    alt: 'The output part of the pin circuit: the DDxn and PORTxn flip-flops between the data bus and the pin, with the WDx, RDx, WRx and RRx signals',
  },
  graphics10: {
    name: 'figure-20-1',
    alt: 'Circuit of one general purpose I/O pin: the DDxn and PORTxn flip-flops, the pull-up resistor with its transistor, the tri-state buffers, the synchronizer and the data bus',
  },
  graphics11: {
    name: 'figure-20-2',
    alt: 'The input part of the pin circuit: the pull-up resistor with its transistor, the DDxn and PORTxn flip-flops, and the Schmitt trigger that leads the pin to the data bus',
  },
  graphics12: {
    name: 'figure-21-3',
    alt: 'An Arduino Uno board seen from above, with the pin numbers written beside its headers',
  },
  graphics17: {
    name: 'xkcd-156-commented',
    alt: 'xkcd comic. One person asks: "Hey, can you do me a favor?" The other answers "Commented!" and holds up a hand like two slashes. The first one says "Huh?" and then, now green like a comment in code: "Wait, what does that gesture even mean?"',
  },
  graphics13: {
    name: 'figure-25-1',
    alt: 'Block diagram of the analog to digital converter: the input multiplexer with pins ADC0 to ADC7, the reference selection, the sample and hold comparator, the 10-bit DAC, the conversion logic, the prescaler and the ADC registers on the data bus',
  },
  graphics14: {
    name: 'figure-28-1',
    alt: 'Block diagram of an 8-bit timer/counter: the control logic and clock select, the TCNTn counter compared with the OCRnA and OCRnB registers, and the waveform generators that drive the OCnA and OCnB pins',
  },
  graphics15: {
    name: 'figure-28-2',
    alt: 'Circuit of the compare match output: the waveform generator and the OCnx, PORT and DDR flip-flops, with a multiplexer choosing between the first two for the OCnx pin and DDR turning on the buffer in front of it',
  },
  graphics16: {
    name: 'figure-28-11',
    alt: 'Oscilloscope screen with two square waves of about 977 Hz, the red one with a duty cycle of 50% and the blue one of 39%',
  },
};

// The two memory maps: a column of cells drawn as a table, with labels typed
// beside it, each here with the cell it belongs to (0 the first) and its
// place in it
type Place = 'top' | 'middle' | 'bottom';
const MEMORY_MAPS: Record<
  string,
  { name: string; alt: string; labels: [text: string, cell: number, place: Place][] }
> = {
  Frame1: {
    name: 'figure-2-1',
    alt: 'Six memory cells one under the other, from address 0 at the top to address 5 at the bottom',
    labels: [0, 1, 2, 3, 4, 5].map((n) => [`address ${n}`, n, 'middle']),
  },
  Frame2: {
    name: 'figure-2-2',
    alt: 'A memory of three areas, from address 0 at the top to address 65,535 at the bottom: the area used by code and data, the area currently unused, and the stack area, which grows toward address 0',
    labels: [
      ['address 0', 0, 'top'],
      ['area used by code and data', 0, 'middle'],
      ['area currently unused', 1, 'middle'],
      ['stack area, grows toward address 0', 2, 'middle'],
      ['address 65,535', 2, 'bottom'],
    ],
  },
};
const LINKED_LIST = {
  name: 'figure-11-1',
  alt: 'Four structures, A, B, C and D. The pointer of A holds the address of B, that of B the address of C, that of C the address of D, and that of D is 0',
};

// The box of C's keywords, five a line
const KEYWORDS = /^auto\t+break/;
// Lines of code the file sets in the text's letters (exercise 8 of chapter 8)
const CODE_LINES = new Set(['a*=b;', 'a=*b;']);
// Listings that are no C: what a program prints and what is typed at a prompt
const TEXT_LISTINGS = [/^The answer from 2\.0/, /^C:>/];
// The styles whose lines follow each other as one paragraph (the datasheet's
// bits, cut at the page's edge), and as lines under each other
const JOINED = new Set(['P50']);
const LINES = new Set(['P25', 'P95']);
// Subtitles, the titles of chapter 1's questions and of appendix B's parts
const SUBTITLE = /^or (?:“|How to)/i;
const QUESTION_STYLE = 'P208';
const ANSWERS_STYLE = 'P165';
// Paragraphs the file styles as headings by mistake
const PARAGRAPH_HEADING_STYLE = 'P212';

// --- The file ---

const unzip = (odt: string, entry: string) =>
  execFileSync('unzip', ['-p', odt, entry], { maxBuffer: 64 * 1024 * 1024 });

const elementsOf = (node: Element) => [...node.children];

// The file's XML, without two characters of the Symbol font that no other
// font draws: a space, and a ⊕ beside the real one
function xml(data: Buffer): Element {
  const text = data
    .toString('utf8')
    .replace(/\uF020/g, ' ')
    .replace(/\uF0C5/g, '');
  return new JSDOM(text, { contentType: 'application/xml' }).window.document.documentElement;
}

interface Format {
  code: boolean;
  bold: boolean;
  italic: boolean;
  underlined: boolean;
  raised: '' | 'super' | 'sub';
}

interface Run extends Format {
  text: string;
  href?: string;
  // A footnote's mark, in place of a text
  note?: string;
}

const PLAIN: Format = { code: false, bold: false, italic: false, underlined: false, raised: '' };

class Styles {
  private styles = new Map<string, Element>();
  private numbered = new Map<string, boolean>();

  constructor(...roots: Element[]) {
    for (const root of roots) {
      for (const style of root.getElementsByTagName('style:style'))
        this.styles.set(
          `${style.getAttribute('style:family')} ${style.getAttribute('style:name')}`,
          style,
        );
      for (const list of root.getElementsByTagName('text:list-style'))
        this.numbered.set(
          list.getAttribute('style:name')!,
          list.firstElementChild?.nodeName === 'text:list-level-style-number',
        );
    }
  }

  isNumbered(list: Element): boolean {
    return this.numbered.get(list.getAttribute('text:style-name') ?? '') ?? false;
  }

  // An attribute of a style, its own or its parent's
  value(family: string, name: string | null, attribute: string): string | undefined {
    for (let at = name; at; ) {
      const style: Element | undefined = this.styles.get(`${family} ${at}`);
      if (!style) return undefined;
      for (const properties of style.children) {
        const value = properties.getAttribute(attribute);
        if (value !== null) return value;
      }
      at = style.getAttribute('style:parent-style-name');
    }
    return undefined;
  }

  // How the letters of a paragraph or a span look, over what is around it
  format(family: 'paragraph' | 'text', name: string | null, around: Format): Format {
    const font = this.value(family, name, 'style:font-name');
    const weight = this.value(family, name, 'fo:font-weight');
    const slant = this.value(family, name, 'fo:font-style');
    const line = this.value(family, name, 'style:text-underline-style');
    const position = this.value(family, name, 'style:text-position');
    return {
      code: font === undefined ? around.code : font.startsWith('Courier'),
      bold: weight === undefined ? around.bold : weight === 'bold',
      italic: slant === undefined ? around.italic : slant === 'italic',
      underlined: line === undefined ? around.underlined : line !== 'none',
      raised:
        position === undefined
          ? around.raised
          : position.startsWith('super')
            ? 'super'
            : position.startsWith('sub')
              ? 'sub'
              : '',
    };
  }
}

// --- Inline text ---

const RAISED = {
  super: Object.fromEntries([...'0123456789dhnrst'].map((c, i) => [c, [...'⁰¹²³⁴⁵⁶⁷⁸⁹ᵈʰⁿʳˢᵗ'][i]])),
  sub: Object.fromEntries([...'0123456789'].map((c, i) => [c, [...'₀₁₂₃₄₅₆₇₈₉'][i]])),
};

// A superscript or subscript in Unicode's small letters, or as it is when
// they lack one of its letters (Pd, BVceo)
function raised(text: string, position: 'super' | 'sub'): string {
  const small: Record<string, string> = RAISED[position];
  return [...text.trim()].every((c) => small[c])
    ? [...text].map((c) => small[c] ?? c).join('')
    : text;
}

const plainOf = (runs: Run[]) => runs.map((run) => run.text).join('');
const collapsed = (text: string) => text.replace(/\s+/g, ' ').trim();

const escaped = (text: string) =>
  text
    .replace(/[\\`*[\]~]/g, '\\$&')
    .replace(/(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu, '\\_')
    .replace(/<(?=[A-Za-z/!?])/g, '\\<')
    .replace(/&(?=#?\w+;)/g, '\\&');

function inlineCode(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const ticks = '`'.repeat(longest + 1);
  const pad = /^`|`$/.test(text) ? ' ' : '';
  return `${ticks}${pad}${text}${pad}${ticks}`;
}

// Something wrapped in marks, its outer spaces left out of them
function wrapped(text: string, wrap: (inner: string) => string): string {
  const [, before, inner, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text)!;
  return inner ? `${before}${wrap(inner)}${after}` : text;
}

function groupsBy<T>(runs: Run[], key: (run: Run) => T): Run[][] {
  const groups: Run[][] = [];
  for (const run of runs) {
    const last = groups.at(-1);
    if (last && key(last[0]) === key(run)) last.push(run);
    else groups.push([run]);
  }
  return groups;
}

const look = (run: Run) =>
  run.note ? `note ${run.note}` : [run.code, run.bold, run.italic, run.raised, run.href].join(' ');

// Runs as Markdown: bold around italic around links around code and text. A
// space or a sign between two pieces of the same look is of that look too, a
// comma or a full stop has no look its neighbours lack, and a bracket that
// closes one opened in code is code
function inline(given: Run[]): string {
  const runs = groupsBy(given, look).map((group) => ({ ...group[0], text: plainOf(group) }));
  runs.forEach((run, i) => {
    const code = runs[i - 1];
    if (!code?.code || run.code || !run.text.startsWith(']') || !/\[[^\]]*$/.test(code.text))
      return;
    code.text += ']';
    run.text = run.text.slice(1);
  });
  const even = runs.map((run, i) => {
    const says = (one: Run) => one.note || one.text.trim();
    const [a, b] = [runs.slice(0, i).filter(says).at(-1), runs.slice(i + 1).find(says)];
    if (run.note || /[\p{L}\p{N}]/u.test(run.text) || !a || !b) return run;
    const space = !run.text.trim();
    const joins = space || /^[\p{S}\s]+$/u.test(run.text);
    if (a.note || b.note) return space ? { ...run, code: false } : run;
    return {
      ...run,
      code: space ? a.code && b.code : run.code,
      bold: a.bold && b.bold ? joins || run.bold : (a.bold || b.bold) && run.bold && !space,
      italic:
        a.italic && b.italic ? joins || run.italic : (a.italic || b.italic) && run.italic && !space,
      href: !space ? run.href : a.href === b.href ? a.href : undefined,
    };
  });
  const text = (part: Run[]) =>
    groupsBy(part, (run) => (run.note ? `note ${run.note}` : run.code ? 'code' : 'text'))
      .map((group) => {
        if (group[0].note) return group.map((run) => `[^${run.note}]`).join('');
        const plain = plainOf(group).replace(/\s+/g, ' ');
        return group[0].code ? wrapped(plain, inlineCode) : escaped(plain);
      })
      .join('');
  const links = (part: Run[]) =>
    groupsBy(part, (run) => run.href)
      .map((group) => {
        const { href } = group[0];
        if (href === undefined) return text(group);
        // An address as its own text is no code
        const inner = plainOf(group).trim() === href ? escaped(plainOf(group)) : text(group);
        return wrapped(inner, (words) => `[${words}](${/[()\s]/.test(href) ? `<${href}>` : href})`);
      })
      .join('');
  const italics = (part: Run[]) =>
    groupsBy(part, (run) => run.italic)
      .map((group) => (group[0].italic ? wrapped(links(group), (t) => `*${t}*`) : links(group)))
      .join('');
  return groupsBy(even, (run) => run.bold)
    .map((group) => (group[0].bold ? wrapped(italics(group), (t) => `**${t}**`) : italics(group)))
    .join('')
    .replace(/ {2,}/g, ' ')
    .trim();
}

// A paragraph's Markdown, no list, heading or quote by its first letters
const paragraph = (markdown: string) =>
  markdown.replace(/^(\d+)([.)])(?=\s|$)/, '$1\\$2').replace(/^([#>+-])(?=\s|$)/, '\\$1');

const cell = (markdown: string) => markdown.replace(/\|/g, '\\|');

function table(rows: string[][]): string {
  const width = Math.max(...rows.map((row) => row.length));
  const line = (cells: string[]) =>
    `| ${Array.from({ length: width }, (_, i) => cells[i] ?? '').join(' | ')} |`;
  return [line(rows[0]), line(Array<string>(width).fill('---')), ...rows.slice(1).map(line)].join(
    '\n',
  );
}

const indented = (text: string, by: string) => text.replace(/^(?=[^\n])/gm, by);
const quoted = (text: string) => text.replace(/^/gm, '> ').replace(/^> $/gm, '>');

// --- Drawings ---

const INCH = 96;
// About how wide a letter of a label is
const LETTER = 7.5;
const inches = (value: string | null | undefined): number => {
  const read = /^(-?[\d.]+)in$/.exec(value ?? '');
  if (!read) throw new Error(`"${value}" is no length in inches`);
  return Number(read[1]) * INCH;
};
const px = (n: number) => String(Math.round(n * 10) / 10);
const xmlText = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = (width: number, height: number, font: string, content: string[]) =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${px(width)} ${px(height)}" width="${px(width)}" height="${px(height)}" font-family="${font}" font-size="15">`,
    `  <rect width="${px(width)}" height="${px(height)}" fill="#ffffff"/>`,
    ...content.map((line) => `  ${line}`),
    '</svg>',
    '',
  ].join('\n');

const box = (x: number, y: number, width: number, height: number, fill: string) =>
  `<rect x="${px(x)}" y="${px(y)}" width="${px(width)}" height="${px(height)}" fill="${fill}" stroke="#000000"/>`;

const label = (x: number, y: number, text: string, anchor = 'start') =>
  `<text x="${px(x)}" y="${px(y)}"${anchor === 'start' ? '' : ` text-anchor="${anchor}"`}>${xmlText(text)}</text>`;

// --- From the file to Markdown ---

// What a paragraph or a box is, before those that belong together are joined
type Piece =
  | { kind: 'empty' }
  | { kind: 'code'; text: string }
  | { kind: 'listing'; text: string }
  | { kind: 'line'; runs: Run[]; style: string }
  | { kind: 'columns'; runs: Run[] }
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'caption'; text: string }
  | { kind: 'picture'; name: string; alt: string; file: string }
  | { kind: 'quote'; text: string }
  | { kind: 'block'; text: string };

class Converter {
  pictures = new Map<string, Buffer>();
  // What the chapter's drawings say, words the Markdown does not hold
  drawn: string[] = [];
  private notes: string[] = [];

  constructor(
    private styles: Styles,
    private picture: (href: string) => Buffer,
  ) {}

  runs(node: Node, format: Format, href?: string): Run[] {
    if (node.nodeType === 3)
      // Spaces in a row are one, but for the no-break ones, which some code
      // is lined up with
      return [
        {
          ...format,
          // An underlined letter is emphasis, as Markdown writes it; a link
          // has its own line
          italic: format.italic || (format.underlined && href === undefined),
          href,
          text: node.textContent!.replace(/[ \t\r\n]+/g, ' ').replace(/\u00A0/g, ' '),
        },
      ];
    if (node.nodeType !== 1) return [];
    const el = node as Element;
    const kids = (inner: Format, link = href) =>
      [...el.childNodes].flatMap((kid) => this.runs(kid, inner, link));
    switch (el.nodeName) {
      case 'text:s':
        return [{ ...format, href, text: ' '.repeat(Number(el.getAttribute('text:c') ?? 1)) }];
      case 'text:tab':
        return [{ ...format, href, text: '\t' }];
      case 'text:line-break':
        return [{ ...format, href, text: '\n' }];
      case 'text:span': {
        const look = this.styles.format('text', el.getAttribute('text:style-name'), format);
        if (!look.raised) return kids(look);
        return kids(look).map((run) =>
          run.note || run.code ? run : { ...run, text: raised(run.text, look.raised || 'super') },
        );
      }
      case 'text:a':
        return kids(format, el.getAttribute('xlink:href')!);
      case 'text:note':
        return [{ ...PLAIN, text: '', note: this.note(el) }];
      case 'text:soft-page-break':
      case 'text:bookmark-start':
      case 'text:bookmark-end':
      case 'draw:frame':
      case 'draw:g':
        // The drawings are read apart, by `drawings`
        return [];
      default:
        throw new Error(`a ${el.nodeName} in a paragraph`);
    }
  }

  private paragraphRuns(p: Element): Run[] {
    const look = this.styles.format('paragraph', p.getAttribute('text:style-name'), PLAIN);
    return [...p.childNodes].flatMap((kid) => this.runs(kid, { ...look, raised: '' }));
  }

  // A footnote's text kept for the end of the chapter, and its mark
  private note(el: Element): string {
    const mark = String(this.notes.push('') || 1);
    const body = elementsOf(el).find((kid) => kid.nodeName === 'text:note-body')!;
    this.notes[Number(mark) - 1] = elementsOf(body)
      .map((p) => inline(this.paragraphRuns(p)))
      .filter(Boolean)
      .join('\n\n    ');
    return mark;
  }

  // The pictures and drawn boxes a paragraph holds
  private drawings(p: Element): Piece[] {
    const pieces: Piece[] = [];
    for (const el of p.querySelectorAll('*')) {
      if (el.nodeName === 'draw:g') pieces.push(this.linkedList(el));
      if (el.nodeName !== 'draw:frame' || el.parentElement?.nodeName === 'draw:g') continue;
      const name = el.getAttribute('draw:name') ?? '';
      const inside = el.firstElementChild!;
      if (inside.nodeName === 'draw:image') {
        const known = PICTURE_FILES[name];
        if (!known) throw new Error(`the picture ${name} has no name`);
        const href = inside.getAttribute('xlink:href')!;
        const file = `${PICTURES}/${known.name}${path.extname(href)}`;
        this.pictures.set(file, this.picture(href));
        pieces.push({ kind: 'picture', ...known, file });
      } else if (MEMORY_MAPS[name]) {
        pieces.push(this.memoryMap(name, inside.getElementsByTagName('table:table')[0]));
      } else {
        // A box of text: the keywords, or a part of the reference
        const held = this.pieces(elementsOf(inside));
        if (held.some((piece) => piece.kind === 'line'))
          pieces.push({ kind: 'quote', text: this.blocks(held) });
        else pieces.push(...held);
      }
    }
    return pieces;
  }

  private draw(name: string, alt: string, content: string, words: string[]): Piece {
    const file = `${PICTURES}/${name}.svg`;
    this.pictures.set(file, Buffer.from(content));
    this.drawn.push(...words);
    return { kind: 'picture', name, alt, file };
  }

  private memoryMap(name: string, drawnTable: Element): Piece {
    const { labels, ...picture } = MEMORY_MAPS[name];
    const width = inches(
      this.styles.value(
        'table-column',
        drawnTable.getElementsByTagName('table:table-column')[0].getAttribute('table:style-name'),
        'style:column-width',
      ),
    );
    const [x, top] = [INCH / 8, INCH / 8];
    let y = top;
    const content: string[] = [];
    const words: string[] = [];
    const cells = [...drawnTable.getElementsByTagName('table:table-row')].map((row) => {
      const height = inches(
        this.styles.value(
          'table-row',
          row.getAttribute('table:style-name'),
          'style:min-row-height',
        ),
      );
      const only = row.getElementsByTagName('table:table-cell')[0];
      const fill = this.styles.value(
        'table-cell',
        only.getAttribute('table:style-name'),
        'fo:background-color',
      )!;
      content.push(box(x, y, width, height, fill));
      const text = collapsed(only.textContent!);
      if (text) {
        content.push(label(x + width / 2, y + 18, text, 'middle'));
        words.push(text);
      }
      y += height;
      return { top: y - height, bottom: y };
    });
    for (const [text, n, place] of labels) {
      const { top: from, bottom: to } = cells[n];
      const line = { top: from + 13, middle: (from + to) / 2 + 5, bottom: to - 2 }[place];
      content.push(label(x + width + INCH / 4, line, text));
    }
    const longest = Math.max(...labels.map(([text]) => text.length));
    return this.draw(
      picture.name,
      picture.alt,
      svg(x + width + INCH / 4 + longest * LETTER + x, y + top, 'Georgia, serif', content),
      words,
    );
  }

  // Figure 11.1: boxes, lines and arrows at the places the file gives them
  private linkedList(group: Element): Piece {
    const at = (el: Element, name: string) => inches(el.getAttribute(name));
    const content = [
      '<defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>',
    ];
    const words: string[] = [];
    let size = { width: 0, height: 0 };
    for (const el of elementsOf(group)) {
      const style = el.getAttribute('draw:style-name');
      const stroked = this.styles.value('graphic', style, 'draw:stroke') === 'solid';
      if (el.nodeName === 'draw:line') {
        const arrow = this.styles.value('graphic', style, 'draw:marker-end');
        content.push(
          `<line x1="${px(at(el, 'svg:x1'))}" y1="${px(at(el, 'svg:y1'))}" x2="${px(at(el, 'svg:x2'))}" y2="${px(at(el, 'svg:y2'))}" stroke="#000000"${arrow ? ' marker-end="url(#arrow)"' : ''}/>`,
        );
        continue;
      }
      const [x, y] = [at(el, 'svg:x'), at(el, 'svg:y')];
      const [width, height] = [at(el, 'svg:width'), at(el, 'svg:height')];
      // The first rectangle is the paper
      if (el.nodeName === 'draw:rect') size = { width, height };
      else if (el.nodeName !== 'draw:custom-shape' && el.nodeName !== 'draw:frame')
        throw new Error(`a ${el.nodeName} in the linked list`);
      if (stroked) content.push(box(x, y, width, height, '#ffffff'));
      const text = collapsed(el.textContent!);
      if (text) {
        content.push(label(x + width / 2, y + height / 2 + 5, text, 'middle'));
        words.push(text);
      }
    }
    return this.draw(
      LINKED_LIST.name,
      LINKED_LIST.alt,
      svg(size.width, size.height, "'Courier New', monospace", content),
      words,
    );
  }

  // One paragraph
  private line(p: Element): Piece[] {
    const pieces = this.drawings(p);
    const runs = this.paragraphRuns(p);
    const style = p.getAttribute('text:style-name') ?? '';
    const text = collapsed(plainOf(runs));
    if (!text) return pieces.length ? pieces : [{ kind: 'empty' }];
    if (/^Figure \d+\.\d+, /.test(text) && runs.every((r) => r.italic || !r.text.trim()))
      return [...pieces, { kind: 'caption', text }];
    // Code: written in Courier, but for a bracket or two of a line of code
    const letters = (some: Run[]) => plainOf(some).replace(/\s/g, '').length;
    const share = letters(runs.filter((run) => run.code)) / letters(runs);
    if (share === 1 && style !== 'P37') return [...pieces, { kind: 'code', text: plainOf(runs) }];
    if (CODE_LINES.has(text) || (share > 0.6 && /^\s*\S.*[;{}]$/.test(text)))
      return [...pieces, { kind: 'code', text: plainOf(runs) }];
    if (/\S\s*\t\s*\S/.test(plainOf(runs))) return [...pieces, { kind: 'columns', runs }];
    return [...pieces, { kind: 'line', runs, style }];
  }

  // A box of one cell: a listing, words in columns, or a quote
  private box(only: Element): Piece[] {
    const held = this.pieces(elementsOf(only), true);
    const full = held.filter((piece) => piece.kind !== 'empty');
    const lines = full.flatMap((piece) => (piece.kind === 'code' ? [piece.text] : []));
    if (lines.length === full.length)
      return KEYWORDS.test(lines[0])
        ? lines.map((text) => ({ kind: 'columns', runs: [{ ...PLAIN, code: true, text }] }))
        : [{ kind: 'listing', text: listingOf(held) }];
    if (full.every((piece) => piece.kind === 'columns')) return full;
    return [{ kind: 'quote', text: this.blocks(held) }];
  }

  private table(el: Element): Piece[] {
    const rows = [...el.getElementsByTagName('table:table-row')].map((row) =>
      elementsOf(row).filter((kid) => /^table:(covered-)?table-cell$/.test(kid.nodeName)),
    );
    if (rows.length === 1 && rows[0].length === 1) return this.box(rows[0][0]);
    // The first row is the table's head, which is bold by itself
    const text = rows.map((row, i) =>
      row.map((kid) =>
        cell(
          elementsOf(kid)
            .map((p) => {
              if (p.nodeName !== 'text:p') throw new Error(`a ${p.nodeName} in a table`);
              const runs = this.paragraphRuns(p);
              return inline(i ? runs : runs.map((run) => ({ ...run, bold: false })));
            })
            .filter(Boolean)
            .join('<br>'),
        ),
      ),
    );
    return [{ kind: 'block', text: table(text) }];
  }

  private list(el: Element): string {
    const numbered = this.styles.isNumbered(el);
    return elementsOf(el)
      .map((item, i) => {
        const mark = numbered ? `${i + 1}. ` : '- ';
        const text = this.blocks(this.pieces(elementsOf(item), true));
        return mark + indented(text, ' '.repeat(mark.length)).trimStart();
      })
      .join('\n');
  }

  // Everything some elements hold, piece by piece; `boxed` in a box or a
  // list, where a heading is a bold line
  pieces(elements: Element[], boxed = false): Piece[] {
    return elements.flatMap((el): Piece[] => {
      switch (el.nodeName) {
        case 'text:p':
          return this.line(el);
        case 'text:h': {
          const style = el.getAttribute('text:style-name');
          const runs = this.paragraphRuns(el);
          if (!collapsed(plainOf(runs))) return [{ kind: 'empty' }];
          if (boxed) {
            const bold = runs.map((run) => ({ ...run, bold: !run.note, italic: false }));
            return [{ kind: 'line', runs: bold, style: 'bold' }];
          }
          if (style === PARAGRAPH_HEADING_STYLE)
            return [{ kind: 'line', runs, style: 'paragraph' }];
          return [
            {
              kind: 'heading',
              level: style === QUESTION_STYLE ? 3 : 2,
              text: escaped(collapsed(plainOf(runs))),
            },
          ];
        }
        case 'text:list':
          return [{ kind: 'block', text: this.list(el) }];
        case 'table:table':
          return this.table(el);
        default:
          throw new Error(`a ${el.nodeName} in the text`);
      }
    });
  }

  // The pieces joined into blocks of Markdown: a listing's lines, a table's
  // rows, a picture with its caption, an exercise with its code
  blocks(pieces: Piece[]): string {
    return this.blockList(pieces).join('\n\n');
  }

  private blockList(pieces: Piece[]): string[] {
    const blocks: string[] = [];
    // The number of the exercise the next blocks belong to
    let exercise = 0;
    let exercises = false;
    const add = (block: string) => {
      if (exercise) blocks[blocks.length - 1] += `\n\n${indented(block, '   ')}`;
      else blocks.push(block);
    };
    const kindAt = (i: number) => pieces[i]?.kind;
    // The next piece past the empty lines
    const past = (i: number) => {
      while (kindAt(i) === 'empty') i++;
      return i;
    };
    for (let i = past(0); i < pieces.length; i = past(i)) {
      const piece = pieces[i];
      switch (piece.kind) {
        case 'code': {
          let end = i + 1;
          for (let j = end; kindAt(j) === 'code' || kindAt(j) === 'empty'; j++)
            if (kindAt(j) === 'code') end = j + 1;
          add(listing(listingOf(pieces.slice(i, end))));
          i = end;
          break;
        }
        case 'listing': {
          // A listing the page breaks in two boxes is one
          let { text } = piece;
          for (let j = past(++i); ; j = past(i)) {
            const next = pieces[j];
            if (next?.kind !== 'listing') break;
            text += `\n\n${next.text}`;
            i = j + 1;
          }
          add(listing(text));
          break;
        }
        case 'columns': {
          const rows: string[][] = [];
          for (; ; i++) {
            const next = pieces[i];
            // The keywords' and the transistors' rows may have an empty line
            // between them
            if (next?.kind === 'empty' && kindAt(past(i)) === 'columns') continue;
            // A line that starts under the second column
            const under = next?.kind === 'line' && rows.length && /^\s*\t/.test(plainOf(next.runs));
            if (next?.kind !== 'columns' && !under) break;
            const row = columnsOf(next.runs).map((part) => cell(inline(part)));
            rows.push(under ? ['', ...row] : row);
          }
          const headed = rows[0][0] === '`Device`';
          add(table(headed ? rows : [[], ...rows]));
          break;
        }
        case 'quote': {
          let { text } = piece;
          for (let j = past(++i); ; j = past(i)) {
            const next = pieces[j];
            if (next?.kind !== 'quote') break;
            text += `\n\n${next.text}`;
            i = j + 1;
          }
          add(quoted(text));
          break;
        }
        case 'picture': {
          i++;
          // A drawing's labels are lines of text beside it
          const map = Object.values(MEMORY_MAPS).find((known) => known.name === piece.name);
          for (const [text] of map?.labels ?? []) {
            const next = pieces[(i = past(i))];
            if (next?.kind !== 'line' && next?.kind !== 'columns')
              throw new Error(`${piece.name}: no line for "${text}"`);
            if (collapsed(plainOf(next.runs)) !== text)
              throw new Error(`${piece.name}: "${plainOf(next.runs)}" is not "${text}"`);
            this.drawn.push(text);
            i++;
          }
          const next = pieces[past(i)];
          const caption = next?.kind === 'caption' ? next.text : undefined;
          if (caption) i = past(i) + 1;
          add(`![${escaped(piece.alt)}](${piece.file}${caption ? ` "${caption}"` : ''})`);
          break;
        }
        case 'caption':
          add(`*${escaped(piece.text)}*`);
          i++;
          break;
        case 'heading':
          exercise = 0;
          exercises = / Exercises?$/.test(piece.text);
          blocks.push(`${'#'.repeat(piece.level)} ${piece.text}`);
          i++;
          break;
        case 'block':
          add(piece.text);
          i++;
          break;
        case 'line': {
          const lines = [inline(piece.runs)];
          const { style } = piece;
          for (i++; JOINED.has(style) || LINES.has(style); i++) {
            const next = pieces[i];
            if (next?.kind !== 'line' || next.style !== style) break;
            lines.push(inline(next.runs));
          }
          const text = lines.join(JOINED.has(style) ? ' ' : '\\\n');
          const number = /^(\d+)\.\s+(?=\S)/.exec(text);
          if (exercises && number && Number(number[1]) === exercise + 1) {
            exercise++;
            blocks.push(`${exercise}. ${text.slice(number[0].length)}`);
          } else if (exercises && number)
            throw new Error(`exercise ${number[1]} after ${exercise}`);
          else add(paragraph(SUBTITLE.test(plainOf(piece.runs).trim()) ? bolded(text) : text));
          break;
        }
        default:
          i++;
      }
    }
    return blocks;
  }

  // A chapter's Markdown, its elements from the line after its title
  chapter(title: string, elements: Element[]): string {
    this.notes = [];
    this.drawn = [];
    const text = this.blocks(this.pieces(elements));
    const notes = this.notes.map((note, i) => `[^${i + 1}]: ${note}`);
    return [`# ${escaped(title)}`, text, ...notes].filter(Boolean).join('\n\n') + '\n';
  }
}

const bolded = (text: string) => `**${text.replace(/\*\*/g, '')}**`;

const listing = (text: string) =>
  fenced(TEXT_LISTINGS.some((some) => some.test(text.trim())) ? 'text' : 'c', text);

// A tab is six letters of code wide in the file: the first letters' place of
// a line that mixes spaces with tabs, in tabs
const TAB = 6;
function tabbed(line: string): string {
  const [, start, rest] = /^(\s*)(.*)$/.exec(line)!;
  let column = 0;
  for (const c of start) column += c === '\t' ? TAB - (column % TAB) : 1;
  return '\t'.repeat(Math.round(column / TAB)) + rest;
}

// The lines of a listing, its empty ones kept and the spaces no one sees
// left out
function listingOf(pieces: Piece[]): string {
  const lines = pieces
    .map((piece) => (piece.kind === 'code' ? piece.text : ''))
    .join('\n')
    // A comment the file breaks with tabs, where its page ends
    .replace(/^(\t*)(\/\*(?:(?!\*\/)[^\n])*\S) \t{2,}(?=\S)/gm, '$1$2\n$1')
    .split('\n')
    .map((line) => line.trimEnd());
  // A function whose first line alone is moved right
  if (/^\t\S/.test(lines[0]) && lines[1] === '{') lines[0] = lines[0].trimStart();
  const tabs = lines.some((line) => line.startsWith('\t'));
  return lines
    .map((line) => (tabs && / {6}/.test(/^\s*/.exec(line)![0]) ? tabbed(line) : line))
    .join('\n')
    .replace(/^\n+|\n+$/g, '');
}

// A line's parts between its tabs
function columnsOf(runs: Run[]): Run[][] {
  const columns: Run[][] = [[]];
  for (const run of runs) {
    run.text.split('\t').forEach((text, i) => {
      if (i && columns.at(-1)!.some((part) => part.text.trim())) columns.push([]);
      if (text) columns.at(-1)!.push({ ...run, text });
    });
  }
  return columns.filter((part) => part.some((run) => run.text.trim()));
}

// --- The words ---

// Every word some elements hold, read apart from the conversion: the text
// as it stands, with a numbered list's numbers
function sourceWords(elements: Element[], styles: Styles): string[] {
  const pieces: string[] = [];
  const walk = (node: Node) => {
    if (node.nodeType === 3) pieces.push(node.textContent!);
    if (node.nodeType !== 1) return;
    const el = node as Element;
    if (el.nodeName === 'text:note-citation') return;
    if (el.nodeName === 'text:note-body') {
      // Apart from the sentence that holds its mark
      const held = pieces.splice(0);
      el.childNodes.forEach(walk);
      notes.push(pieces.splice(0).join(''));
      pieces.push(...held);
      return;
    }
    if (el.nodeName === 'text:s' || el.nodeName === 'text:tab' || el.nodeName === 'text:line-break')
      pieces.push(' ');
    if (el.nodeName === 'text:list' && styles.isNumbered(el)) {
      elementsOf(el).forEach((item, i) => {
        pieces.push(` ${i + 1}. `);
        walk(item);
      });
      return;
    }
    el.childNodes.forEach(walk);
    if (/^(text:[ph]|table:table-cell)$/.test(el.nodeName)) pieces.push(' ');
  };
  const notes: string[] = [];
  elements.forEach(walk);
  return wordsOf([pieces.join(''), ...notes].join(' '));
}

const counted = (words: Map<string, number>) =>
  [...words].map(([word, n]) => (n > 1 ? `${word} (${n})` : word)).join(', ');

// --- The book ---

function main(): void {
  const { values } = parseArgs({ options: { odt: { type: 'string' } } });
  if (!values.odt) throw new Error(`give the file with --odt: ${ODT_FILE} from ${BOOK_PAGE}`);
  const odt = path.resolve(process.env.INIT_CWD ?? '.', values.odt);
  const hash = crypto.createHash('sha256').update(fs.readFileSync(odt)).digest('hex');
  if (hash !== ODT_SHA256)
    throw new Error(`${odt} is not the version the converter knows: SHA-256 ${hash}`);
  const content = xml(unzip(odt, 'content.xml'));
  const styles = new Styles(xml(unzip(odt, 'styles.xml')), content);
  const converter = new Converter(styles, (href) => unzip(odt, href));

  // The chapters' elements, each from the line that opens it
  const body = elementsOf(content.getElementsByTagName('office:text')[0]);
  const starts = [...CHAPTERS.map(({ opens }) => opens), END].map((opens) => {
    const found = body.flatMap((el, i) =>
      /^text:[ph]$/.test(el.nodeName) && collapsed(el.textContent!) === opens ? [i] : [],
    );
    if (found.length !== 1) throw new Error(`"${opens}" opens ${found.length} chapters`);
    return found[0];
  });
  // The contents are between the introduction and the first chapter
  const contents = body.findIndex((el) => collapsed(el.textContent!) === 'Table of Contents');

  const texts = new Map<string, string>();
  const headings = new Map<string, Map<string, string>>();
  const chapters: BookChapter[] = CHAPTERS.map(({ name, number, title }, i) => {
    let elements = body.slice(starts[i] + 1, i ? starts[i + 1] : contents);
    if (number && !/^\d/.test(number)) {
      const at = elements.findIndex((el) => collapsed(el.textContent!));
      if (collapsed(elements[at].textContent!) !== title)
        throw new Error(`appendix ${number} is not "${title}"`);
      elements = elements.slice(at + 1);
    }
    // A section's title is a heading, whatever the file calls it
    const sections = elements.map((el) => {
      const text = collapsed(el.textContent!);
      const section = number && text.length < 90 && new RegExp(`^${number}\\.\\d+ \\S`).test(text);
      if (!section && el.getAttribute('text:style-name') !== ANSWERS_STYLE) return el;
      const heading = el.ownerDocument.createElementNS(el.namespaceURI, 'text:h');
      heading.textContent = text;
      return heading;
    });
    const text = converter.chapter(title, sections);
    const { lost, added } = wordDifference(
      [...wordsOf(title), ...sourceWords(elements, styles)],
      [...markdownWords(text), ...wordsOf(converter.drawn.join(' '))],
    );
    if (lost.size || added.size)
      throw new Error(`${name}: words lost: ${counted(lost)}; added: ${counted(added)}`);
    if (/[\uE000-\uF8FF]/.test(text)) throw new Error(`${name}: a letter only one font draws`);
    texts.set(name, text);
    headings.set(
      name,
      new Map(headingsOf(parseChapter(text)).map((heading) => [heading.text, heading.id])),
    );
    return { name, title, ...(number ? { number } : {}), original: BOOK_PAGE };
  });

  const lessons: BookLessonLink[] = LESSON_LINKS.flatMap(([names, number, title]) => {
    const chapter = chapters.find((one) => one.number === String(number))!.name;
    const section = title && headings.get(chapter)!.get(title);
    if (title && !section) throw new Error(`${chapter} has no section "${title}"`);
    return names.map((lesson) => ({ lesson, chapter, ...(section ? { section } : {}) }));
  });

  const book: Book = {
    title: 'Embedded Controllers Using C and Arduino',
    authors: ['James M. Fiore'],
    edition: '2 (2.1.11)',
    course: 'embedded',
    licence: {
      name: 'CC BY-NC-SA 3.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/3.0/',
    },
    source: { url: BOOK_PAGE, version: `${ODT_FILE}, SHA-256 ${ODT_SHA256}` },
    changes:
      'converted to web pages, text unchanged; the Arduino reference quoted in it comes from arduino.cc',
    chapters,
    lessons,
  };

  clearBook(OUT);
  fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
  for (const [name, text] of texts) fs.writeFileSync(path.join(OUT, `${name}.md`), text);
  for (const [file, data] of converter.pictures) fs.writeFileSync(path.join(OUT, file), data);
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENSE);
  console.log(
    `${chapters.length} chapters, ${converter.pictures.size} pictures, ${lessons.length} lesson links`,
  );
}

const LICENSE = `# Embedded Controllers Using C and Arduino

Embedded Controllers Using C and Arduino, second edition, version 2.1.11,
15 October 2024, by James M. Fiore. ISBN13: 978-1796854879.
Online: ${BOOK_PAGE}

This Embedded Controllers Using C and Arduino, by James M. Fiore is copyright
James M. Fiore, and released under the terms of a Creative Commons license:
Attribution-NonCommercial-ShareAlike 3.0
(https://creativecommons.org/licenses/by-nc-sa/3.0/). This work is freely
redistributable for non-commercial use, share-alike with attribution.
Published by James M. Fiore via dissidents (http://www.dissidents.com/).

CyberStars publishes it as web pages, one per chapter, converted from the
author's file ${ODT_FILE} (SHA-256
${ODT_SHA256}),
under the same licence, the text unchanged. The front matter, the Table of
Contents and the Index are left out, and the three figures drawn in the file
(2.1, 2.2 and 11.1) are drawn as SVG.

The descriptions of the Arduino functions quoted in chapters 21 to 27 come
from the Arduino reference (https://www.arduino.cc/), as the book says. The
figures and tables marked "Atmel 2014" and the register map in Appendix A come
from Atmel's ATmega 328P documentation. The comic in chapter 24 is xkcd 156,
"Commented", by Randall Munroe (https://xkcd.com/156/), CC BY-NC 2.5.
`;

main();
