// Converts Eloquent JavaScript, 4th edition, by Marijn Haverbeke, into a book
// of books/eloquent-javascript/ (#833). Run it again whenever the book
// changes:
//
//   npm run books:eloquent-javascript -w @cyberstars/content
//
// It reads the book's own sources at a pinned commit of
// marijnh/Eloquent-JavaScript: the chapters `00_intro.md` to
// `21_skillsharing.md` and their pictures in `img/`. They are Markdown with
// the author's own marks (`{{index}}`, `((term))`, `{{figure}}`, `{{quote}}`,
// `{{hint}}`, `{{if}}`...), so the converter reads them with the author's
// own reader, `src/markdown.mjs` (markdown-it with his plugin) and
// `transformTokens` from `src/transform.mjs`, downloaded from the same
// commit, and run as the EPUB build runs them (`defined: ["book", "html"]`,
// `index: false`), but keeping the hints, which the EPUB moves to the end of
// the book. The EPUB is the author's text for a book whose code doesn't run,
// so the sentences about editing and running the examples (`{{if
// interactive}}`) are left out. Those three files import markdown-it and its
// sub and sup plugins by bare name, which a temporary folder can't resolve,
// so they are written there with each import pointing at our own copy
// (devDependencies of this package, the versions the book's package.json
// asks for) rather than vendored: what runs is the author's code at the
// commit, and nothing of it is kept in the repo.
//
// Then it writes our Markdown from the tokens (CLAUDE.md, Books): index
// marks go and a term keeps its word, as online; the `{{id}}` marks become
// the ids of their headings and a link to one that isn't a heading leads to
// the section it is in; pictures keep their alt text, in `pictures/`; a
// quote keeps its author; an exercise's hints become a note titled Hints
// under it; tables become tables; code keeps its language (JavaScript when
// it names none), the three blocks marked hidden stay hidden. The one change
// to the text: each long dash is written with a comma or a full stop, rarely
// brackets, as eloquent-javascript-dashes.json says. Every chapter ends with
// a link to the same chapter online, where its examples run.
//
// What the book's marks become where our Markdown has nothing alike:
// - A hint is a TIP note, GitHub's note for advice on doing something, which
//   is what a hint to an exercise is.
// - A key's name, set in small capitals in the book, starts with a capital
//   letter: Ctrl, Shift-Tab.
// - A superscript or subscript (10^N^, n~01~) is written with the small
//   letters Unicode has (10ᴺ, n₀₁); an ordinal's ending stays on the line.
// - The phi formula, chapter 4's one piece of HTML, is a line of text.
// - A table, which has no heading row in the book, gets an empty one.
// - The book's one link to its hints at the end of the book takes the online
//   words, "after the exercise", since the hints are there here too.
//
// Running it again at the same commit changes no file.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import GithubSlugger from 'github-slugger';
import { visit } from 'unist-util-visit';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import {
  download,
  fenced,
  headingsOf,
  parseChapter,
  readDashes,
  withoutDashes,
} from './bookConvert.js';

const REPO = 'marijnh/Eloquent-JavaScript';
const COMMIT = '4a58fbd76ef38763f2f3d850621c80295ccb0361';
const ONLINE = 'https://eloquentjavascript.net';
const FILES = [
  '00_intro',
  '01_values',
  '02_program_structure',
  '03_functions',
  '04_data',
  '05_higher_order',
  '06_object',
  '07_robot',
  '08_error',
  '09_regexp',
  '10_modules',
  '11_async',
  '12_language',
  '13_browser',
  '14_dom',
  '15_event',
  '16_game',
  '17_canvas',
  '18_http',
  '19_paint',
  '20_node',
  '21_skillsharing',
];
// The author's reader, and the bare imports each file makes
const READER: Record<string, string[]> = {
  'markdown.mjs': ['markdown-it', 'markdown-it-sup', 'markdown-it-sub'],
  'transform.mjs': [],
  'pseudo_json.mjs': [],
};
const PICTURES = 'pictures';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'eloquent-javascript');
// Each chapter's long dashes, rewritten by meaning
const DASHES = readDashes(path.join(HERE, 'eloquent-javascript-dashes.json'));

// Each lesson that shows "Read more in the book": the lesson, the chapter's
// number and the heading of the section that explains the same idea, as its
// text reads (code without its backticks)
const LESSON_LINKS: [lesson: string, chapter: number, section: string][] = [
  ['numbers-and-operators', 1, 'Numbers'],
  ['strings-and-template-literals', 1, 'Strings'],
  ['template-literals', 1, 'Strings'],
  ['quotes-inside-quotes', 1, 'Strings'],
  ['booleans-and-equality', 1, 'Boolean values'],
  ['and-or-not', 1, 'Boolean values'],
  ['ternary', 1, 'Boolean values'],
  ['null-or-undefined', 1, 'Empty values'],
  ['triple-equals', 1, 'Automatic type conversion'],
  ['truthy-and-falsy', 1, 'Automatic type conversion'],
  ['or-default', 1, 'Automatic type conversion'],
  ['nullish-default', 1, 'Automatic type conversion'],
  ['let-and-const', 2, 'Bindings'],
  ['let', 2, 'Bindings'],
  ['names', 2, 'Binding names'],
  ['console-log', 2, 'The console.log function'],
  ['return-values', 2, 'Return values'],
  ['numbers-from-the-page', 2, 'Control flow'],
  ['if-else', 2, 'Conditional execution'],
  ['else-if-and-the-ternary', 2, 'Conditional execution'],
  ['while-loops', 2, 'while and do loops'],
  ['for-loops', 2, 'for loops'],
  ['for-or-while', 2, 'for loops'],
  ['break-and-continue', 2, 'Breaking Out of a Loop'],
  ['continue', 2, 'Breaking Out of a Loop'],
  ['endless-loops', 2, 'Breaking Out of a Loop'],
  ['switch', 2, 'Dispatching on a value with switch'],
  ['js-comments', 2, 'Comments'],
  ['functions', 3, 'Defining a function'],
  ['parameters', 3, 'Defining a function'],
  ['scope', 3, 'Bindings and scopes'],
  ['arrow-functions', 3, 'Arrow functions'],
  ['default-parameters', 3, 'Optional Arguments'],
  ['doing-or-working-out', 3, 'Functions and side effects'],
  ['arrays', 4, 'Datasets'],
  ['changing-arrays', 4, 'Methods'],
  ['objects', 4, 'Objects'],
  ['changing-objects', 4, 'Objects'],
  ['object-keys-and-values', 4, 'Objects'],
  ['arrays-of-objects', 4, 'The lycanthrope’s log'],
  ['loop-through-array', 4, 'Array loops'],
  ['for-of', 4, 'Array loops'],
  ['array-slice', 4, 'Further arrayology'],
  ['string-length-and-case', 4, 'Strings and their properties'],
  ['trim', 4, 'Strings and their properties'],
  ['string-includes', 4, 'Strings and their properties'],
  ['string-slice', 4, 'Strings and their properties'],
  ['join', 4, 'Strings and their properties'],
  ['split', 4, 'Strings and their properties'],
  ['spread-arrays', 4, 'Rest parameters'],
  ['spread-objects', 4, 'Rest parameters'],
  ['rest-parameters', 4, 'Rest parameters'],
  ['rounding', 4, 'The Math object'],
  ['object-destructuring', 4, 'Destructuring'],
  ['array-destructuring', 4, 'Destructuring'],
  ['destructured-parameters', 4, 'Destructuring'],
  ['optional-chaining', 4, 'Optional property access'],
  ['json-stringify', 4, 'JSON'],
  ['json-parse', 4, 'JSON'],
  ['filter', 5, 'Filtering arrays'],
  ['map', 5, 'Transforming with map'],
  ['reduce', 5, 'Summarizing with reduce'],
  ['filter-then-map', 5, 'Composability'],
  ['methods', 6, 'Methods'],
  ['this-keyword', 6, 'Methods'],
  ['classes', 6, 'Classes'],
  ['class-methods', 6, 'Classes'],
  ['private-fields', 6, 'Private Properties'],
  ['map-collection', 6, 'Maps'],
  ['getters', 6, 'Getters, setters, and statics'],
  ['setters', 6, 'Getters, setters, and statics'],
  ['extends', 6, 'Inheritance'],
  ['super', 6, 'Inheritance'],
  ['debugger-breakpoints', 8, 'Debugging'],
  ['step-through', 8, 'Debugging'],
  ['debugger-keyword', 8, 'Debugging'],
  ['try-catch', 8, 'Exceptions'],
  ['throw-error', 8, 'Exceptions'],
  ['finally', 8, 'Cleaning up after exceptions'],
  ['regex-test', 9, 'Testing for matches'],
  ['regex-patterns', 9, 'Sets of characters'],
  ['dates', 9, 'The Date class'],
  ['date-text', 9, 'The Date class'],
  ['days-between', 9, 'The Date class'],
  ['module-script', 10, 'ES modules'],
  ['export', 10, 'ES modules'],
  ['import', 10, 'ES modules'],
  ['export-default', 10, 'ES modules'],
  ['shared-module', 10, 'ES modules'],
  ['why-async', 11, 'Asynchronicity'],
  ['new-promise', 11, 'Promises'],
  ['promise-then', 11, 'Promises'],
  ['promise-catch', 11, 'Failure'],
  ['async-await', 11, 'Async functions'],
  ['async-returns-promise', 11, 'Async functions'],
  ['promise-all', 11, 'A Corvid Art Project'],
  ['script-and-defer', 13, 'HTML and JavaScript'],
  ['selecting-elements', 14, 'Finding elements'],
  ['removing-elements', 14, 'Changing the document'],
  ['creating-and-removing-elements', 14, 'Creating nodes'],
  ['attributes-and-classlist', 14, 'Attributes'],
  ['style-property', 14, 'Styling'],
  ['query-selector-all', 14, 'Query selectors'],
  ['first-click', 15, 'Event handlers'],
  ['event-object', 15, 'Event objects'],
  ['bubbling', 15, 'Propagation'],
  ['event-delegation', 15, 'Propagation'],
  ['prevent-default', 15, 'Default actions'],
  ['keyboard-events', 15, 'Key events'],
  ['set-timeout', 15, 'Timers'],
  ['set-interval', 15, 'Timers'],
  ['clear-interval', 15, 'Timers'],
  ['fetch-response', 18, 'Fetch'],
  ['response-json', 18, 'Fetch'],
  ['response-ok', 18, 'Fetch'],
  ['post-request', 18, 'Fetch'],
  ['post-from-form', 18, 'Fetch'],
  ['change-event', 18, 'Form fields'],
  ['focus-method', 18, 'Focus'],
  ['submit-event', 18, 'The form as a whole'],
  ['field-value', 18, 'Text fields'],
  ['input-event', 18, 'Text fields'],
  ['local-storage', 18, 'Storing data client-side'],
  ['saving-objects', 18, 'Storing data client-side'],
  ['remove-item', 18, 'Storing data client-side'],
];

// Changes to the sources before they are read, each found exactly once.
// The book (EPUB) sends the reader to the hints at the end of the book; here
// they sit under each exercise, as online, so the sentence takes the online
// words
const SOURCE_EDITS: [file: string, from: string, to: string][] = [
  [
    '02_program_structure',
    '[after the exercise]{if interactive}[at the [end of the book](hints)]{if book}',
    'after the exercise',
  ],
];

// A markdown-it token, as the author's reader leaves it
interface Token {
  type: string;
  tag: string;
  content: string;
  info: string;
  hidden: boolean;
  attrs: [string, string][] | null;
  children: Token[] | null;
  args?: unknown[];
  attrGet(name: string): string | null;
}
type Reader = {
  markdown: { parse(text: string, env: object): Token[] };
  transformTokens(
    tokens: Token[],
    options: object,
  ): { tokens: Token[]; metadata: { title?: string } };
  parsePseudoJson(text: string): Record<string, unknown>;
};

const raw = (file: string) =>
  download(`https://raw.githubusercontent.com/${REPO}/${COMMIT}/${file}`);

// The author's reader from the commit, in a folder of its own, its bare
// imports pointing at our copies of the libraries
async function loadReader(): Promise<Reader> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eloquent-javascript-'));
  try {
    for (const [file, imports] of Object.entries(READER)) {
      let text = (await raw(`src/${file}`)).toString('utf8');
      for (const name of imports) {
        const from = `from "${name}"`;
        if (text.split(from).length !== 2) throw new Error(`src/${file}: no single ${from}`);
        text = text.replace(from, () => `from ${JSON.stringify(import.meta.resolve(name))}`);
      }
      fs.writeFileSync(path.join(dir, file), text);
    }
    const url = (file: string) => pathToFileURL(path.join(dir, file)).href;
    const markdown = (await import(url('markdown.mjs'))) as { default: Reader['markdown'] };
    const transform = (await import(url('transform.mjs'))) as Pick<Reader, 'transformTokens'>;
    const pseudoJson = (await import(url('pseudo_json.mjs'))) as {
      parse: Reader['parsePseudoJson'];
    };
    return {
      markdown: markdown.default,
      transformTokens: transform.transformTokens,
      parsePseudoJson: pseudoJson.parse,
    };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Inline code: backticks longer than any run inside, with a space inside
// them when the code starts or ends with a backtick
function inlineCode(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const ticks = '`'.repeat(longest + 1);
  const pad = /^`|`$/.test(text) || /^ .* $/.test(text) ? ' ' : '';
  return `${ticks}${pad}${text}${pad}${ticks}`;
}

// Text, its Markdown characters escaped: those that always mark something,
// an underscore that could open or close emphasis, and an ampersand that
// would read as an entity
function escapeText(text: string, inTable: boolean): string {
  let out = text
    .replace(/[\\`*[\]<>~]/g, '\\$&')
    .replace(/_/g, (mark, at: number) =>
      /[\p{L}\p{N}]/u.test(text[at - 1] ?? '') && /[\p{L}\p{N}]/u.test(text[at + 1] ?? '')
        ? mark
        : '\\_',
    )
    .replace(/&(?=#?\w+;)/g, '\\&');
  if (inTable) out = out.replace(/\|/g, '\\|');
  return out;
}

// What would open a block at the start of a paragraph: a heading, a quote,
// a list item, a thematic break
function escapeStart(text: string): string {
  return text
    .replace(/^(#{1,6}(?:\s|$))/, '\\$1')
    .replace(/^([+-](?:\s|$))/, '\\$1')
    .replace(/^(\d{1,9})([.)])(\s|$)/, '$1\\$2$3')
    .replace(/^(={2,}|-{3,})\s*$/, '\\$1');
}

// Superscripts and subscripts as letters of their own: the book has powers
// (10^N^, 2^64^), an ordinal (10^th^) and the phi formula's n with two
// indices (n~01~, n~1•~)
const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  N: 'ᴺ',
};
const SUBSCRIPT: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  // The sum over a row or a column has no smaller form
  '•': '•',
};
function shifted(text: string, letters: Record<string, string>, where: string): string {
  // An ordinal's ending reads as well on the line
  if (letters === SUPERSCRIPT && /^(st|nd|rd|th)$/.test(text)) return text;
  return [...text]
    .map((letter) => {
      const small = letters[letter];
      if (small === undefined) throw new Error(`${where}: no small form of "${letter}"`);
      return small;
    })
    .join('');
}

// A key's name, as the book sets it in small capitals: Ctrl, Shift-Tab
const keyName = (text: string) =>
  text.replace(/(^|-)([a-z])/g, (_m, dash, c) => dash + c.toUpperCase());

// The phi formula in chapter 4 is the book's one piece of HTML; it is
// written here as a line of text, as the indices in the text around it are
const PHI_FORMULA = '*ϕ* = (*n*₁₁*n*₀₀ − *n*₁₀*n*₀₁) / √(*n*₁•*n*₀•*n*•₁*n*•₀)';

// A link to a place in the book, until every chapter's headings are known
const LINK_MARK = 'ELOQUENT-JAVASCRIPT-LINK:';

interface Anchor {
  // The heading the id is on, or the one whose section holds it, counted
  // from the chapter's title (0)
  heading: number;
}

interface Draft {
  number: number;
  file: string;
  name: string;
  title: string;
  text: string;
  pictures: Map<string, string>;
  anchors: Map<string, Anchor>;
  // How many headings it has, its title among them
  headings: number;
}

// One chapter's tokens as Markdown
class Writer {
  pictures = new Map<string, string>();
  anchors = new Map<string, Anchor>();
  // Headings written so far, the title being the first
  headings = 1;

  constructor(
    private file: string,
    private reader: Reader,
  ) {}

  private fail(message: string): never {
    throw new Error(`${this.file}: ${message}`);
  }

  private anchor(token: Token, heading: number) {
    const id = token.attrs?.find(([name]) => name === 'id')?.[1];
    if (id === undefined) return;
    if (this.anchors.has(id)) this.fail(`the id ${id} is there twice`);
    this.anchors.set(id, { heading });
  }

  // The inline tokens of a paragraph, heading or cell
  inline(tokens: Token[], inTable = false): string {
    let out = '';
    // Where the open link leads: an address, or a chapter of the book and
    // an id in it, whose number its text's "Chapter ?" takes
    let link: { href: string } | { chapter: number; id: string } | undefined;
    // What a sub or sup holds, until it closes
    let small: { letters: Record<string, string>; text: string } | undefined;
    for (const token of tokens) {
      switch (token.type) {
        case 'text': {
          let text = token.content;
          if (link && 'chapter' in link) text = text.replace(/\?/g, String(link.chapter));
          if (small) small.text += text;
          else out += escapeText(text, inTable);
          break;
        }
        case 'code_inline': {
          const code = inlineCode(token.content);
          out += inTable ? code.replace(/\|/g, '\\|') : code;
          break;
        }
        case 'softbreak':
          out += ' ';
          break;
        case 'hardbreak':
          out += '\\\n';
          break;
        case 'em_open':
        case 'em_close':
          out += '*';
          break;
        case 'strong_open':
        case 'strong_close':
          out += '**';
          break;
        case 'sup_open':
          small = { letters: SUPERSCRIPT, text: '' };
          break;
        case 'sub_open':
          small = { letters: SUBSCRIPT, text: '' };
          break;
        case 'sup_close':
        case 'sub_close':
          out += escapeText(shifted(small!.text, small!.letters, this.file), inTable);
          small = undefined;
          break;
        case 'meta_keyname_open':
        case 'meta_keyname_close':
          break;
        case 'link_open': {
          const href = token.attrGet('href') ?? '';
          // A chapter is named by its file without the number: `data#split`
          const inBook = /^(\w+)(?:#(.*))?$/.exec(href);
          if (inBook) {
            const chapter = FILES.findIndex((file) => file.slice(3) === inBook[1]);
            if (chapter === -1) this.fail(`a link to ${href}, no chapter of the book`);
            link = { chapter, id: inBook[2] ?? '' };
          } else {
            link = { href };
          }
          out += '[';
          break;
        }
        case 'link_close':
          out +=
            link && 'chapter' in link
              ? `](${LINK_MARK}${FILES[link.chapter]}#${link.id})`
              : `](${/[\s()<>]/.test(link!.href) ? `<${link!.href}>` : link!.href})`;
          link = undefined;
          break;
        default:
          this.fail(`an inline token of no kind it knows, ${token.type}`);
      }
    }
    return out;
  }

  // Key names come as text between their marks
  private keyNames(tokens: Token[]): Token[] {
    tokens.forEach((token, i) => {
      if (token.type !== 'meta_keyname_open') return;
      const text = tokens[i + 1];
      if (text?.type !== 'text' || tokens[i + 2]?.type !== 'meta_keyname_close') {
        this.fail('a key name that is not plain text');
      }
      text.content = keyName(text.content);
    });
    return tokens;
  }

  // The block tokens from `start` to the one that closes `until`, each
  // block as Markdown
  blocks(tokens: Token[], start: number, until?: string): { blocks: string[]; end: number } {
    const blocks: string[] = [];
    let i = start;
    for (; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.type === until) return { blocks, end: i };
      switch (token.type) {
        case 'paragraph_open': {
          this.anchor(token, this.headings - 1);
          const inline = tokens[i + 1];
          blocks.push(escapeStart(this.inline(this.keyNames(inline.children ?? []))));
          i += 2;
          break;
        }
        case 'heading_open': {
          const level = Number(token.tag.slice(1));
          if (level < 2) this.fail('a heading of level 1 inside the chapter');
          this.anchor(token, this.headings);
          this.headings += 1;
          blocks.push(`${'#'.repeat(level)} ${this.inline(tokens[i + 1].children ?? [])}`);
          i += 2;
          break;
        }
        case 'fence': {
          const config = /\S/.test(token.info) ? this.reader.parsePseudoJson(token.info) : {};
          if (config.hidden) break;
          this.anchor(token, this.headings - 1);
          // `null` and "null" are code in no language; none is JavaScript
          const language =
            config.lang === undefined
              ? 'javascript'
              : config.lang === null || config.lang === 'null'
                ? 'text'
                : String(config.lang);
          blocks.push(fenced(language, token.content));
          break;
        }
        case 'bullet_list_open':
        case 'ordered_list_open': {
          const ordered = token.type === 'ordered_list_open';
          const close = ordered ? 'ordered_list_close' : 'bullet_list_close';
          const items: string[] = [];
          let tight = true;
          let number = Number(token.attrGet('start') ?? 1);
          i += 1;
          while (tokens[i].type !== close) {
            if (tokens[i].type !== 'list_item_open') this.fail(`${tokens[i].type} in a list`);
            const marker = ordered ? `${number++}. ` : '- ';
            const item = this.blocks(tokens, i + 1, 'list_item_close');
            if (
              tokens.slice(i + 1, item.end).some((t) => t.type === 'paragraph_open' && !t.hidden)
            ) {
              tight = false;
            }
            const indent = ' '.repeat(marker.length);
            items.push(
              marker +
                item.blocks
                  .join('\n\n')
                  .split('\n')
                  .map((line, n) => (n && line ? indent + line : line))
                  .join('\n'),
            );
            i = item.end + 1;
          }
          blocks.push(items.join(tight ? '\n' : '\n\n'));
          break;
        }
        case 'table_open': {
          const rows: string[][] = [];
          for (i += 1; tokens[i].type !== 'table_close'; i++) {
            if (tokens[i].type === 'tr_open') rows.push([]);
            else if (tokens[i].type === 'inline') {
              rows.at(-1)!.push(this.inline(this.keyNames(tokens[i].children ?? []), true));
            }
          }
          const columns = Math.max(...rows.map((row) => row.length));
          const line = (cells: string[]) =>
            `| ${Array.from({ length: columns }, (_, c) => cells[c] ?? '').join(' | ')} |`;
          // The book's tables have no heading row, which a table here needs:
          // it is left empty
          blocks.push([line([]), line(Array(columns).fill('---')), ...rows.map(line)].join('\n'));
          break;
        }
        case 'meta_quote_open': {
          const inner = this.blocks(tokens, i + 1, 'meta_quote_close');
          const { author, title } = (token.args?.[0] ?? {}) as { author?: string; title?: string };
          if (author) {
            const cite = title ? `, *${escapeText(title, false)}*` : '';
            inner.blocks.push(`${escapeText(author, false)}${cite}`);
          }
          blocks.push(quoted(inner.blocks));
          i = inner.end;
          break;
        }
        case 'meta_hint_open': {
          const inner = this.blocks(tokens, i + 1, 'meta_hint_close');
          blocks.push(quoted(['[!TIP] Hints', ...inner.blocks]));
          i = inner.end;
          break;
        }
        case 'meta_figure': {
          const { url, alt } = token.args?.[0] as { url: string; alt: string };
          if (!/^img\/[\w.-]+$/.test(url)) this.fail(`a picture at ${url}`);
          const file = `${PICTURES}/${path.basename(url)}`;
          if (this.pictures.has(file)) this.fail(`${url} is shown twice`);
          this.pictures.set(file, url);
          this.anchor(token, this.headings - 1);
          blocks.push(`![${alt.replace(/[\\[\]]/g, '\\$&')}](${file})`);
          break;
        }
        case 'html_block':
          if (!token.content.includes('<em>ϕ</em> ='))
            this.fail('HTML that is not the phi formula');
          blocks.push(PHI_FORMULA);
          break;
        default:
          this.fail(`a block of no kind it knows, ${token.type}`);
      }
    }
    if (until) this.fail(`no ${until}`);
    return { blocks, end: i };
  }
}

// Blocks inside a quote
const quoted = (blocks: string[]) =>
  blocks
    .join('\n\n')
    .split('\n')
    .map((line) => (line ? `> ${line}` : '>'))
    .join('\n');

async function draftChapter(reader: Reader, number: number): Promise<Draft> {
  const file = FILES[number];
  let source = (await raw(`${file}.md`)).toString('utf8');
  for (const [where, from, to] of SOURCE_EDITS) {
    if (where !== file) continue;
    if (source.split(from).length !== 2) throw new Error(`${file}.md: no single "${from}"`);
    source = source.replace(from, () => to);
  }
  const { tokens, metadata } = reader.transformTokens(reader.markdown.parse(source, {}), {
    defined: ['book', 'html'],
    takeTitle: true,
    index: false,
  });
  const title = metadata.title;
  if (!title) throw new Error(`${file}.md: no title`);
  const writer = new Writer(`${file}.md`, reader);
  const { blocks } = writer.blocks(tokens, 0);
  const text = [
    `# ${escapeText(title, false)}`,
    ...blocks,
    `[Run the examples online](${ONLINE}/${file}.html)`,
  ].join('\n\n');
  return {
    number,
    file,
    name: new GithubSlugger().slug(title),
    title,
    text: `${text}\n`,
    pictures: writer.pictures,
    anchors: writer.anchors,
    headings: writer.headings,
  };
}

// Every long dash and double dash left in the text, code left out. The
// shared check reads the text line by line, where a hint's code, inside a
// quote, still counts as prose; this one reads the chapter as the reader does
function dashesLeft(chapter: string, text: string) {
  visit(parseChapter(text), 'text', (node) => {
    if (/—|--/.test(node.value)) throw new Error(`${chapter}: a dash is left: ${node.value}`);
  });
}

// Each link to a place in the book leads to its heading, or to the section
// holding it; a link to a chapter leads to the chapter
function resolveLinks(
  from: Draft,
  text: string,
  drafts: Draft[],
  headings: Map<string, { id: string }[]>,
): string {
  return text.replace(new RegExp(`${LINK_MARK}(\\w+)#([\\w.]*)`, 'g'), (_m, file, id) => {
    const draft = drafts.find((d) => d.file === file)!;
    const anchor = id ? draft.anchors.get(id) : { heading: 0 };
    if (!anchor) throw new Error(`a link to ${file}#${id}, no id there`);
    const hash = anchor.heading ? `#${headings.get(draft.name)![anchor.heading].id}` : '';
    // A section of the same chapter by its id alone
    return draft === from && hash ? hash : `${draft.name}.md${hash}`;
  });
}

function lessonLinks(drafts: Draft[], texts: Map<string, string>): BookLessonLink[] {
  return LESSON_LINKS.map(([lesson, number, section]) => {
    const draft = drafts.find((d) => d.number === number)!;
    const heading = headingsOf(parseChapter(texts.get(draft.name)!)).find(
      (h) => h.text === section,
    );
    if (!heading) throw new Error(`${lesson}: chapter ${number} has no section "${section}"`);
    return { lesson, chapter: draft.name, section: heading.id };
  });
}

const LICENCE = `# Eloquent JavaScript, 4th edition

Eloquent JavaScript, 4th edition (2024), by Marijn Haverbeke.
Copyright 2008-2024 Marijn Haverbeke.
Online: ${ONLINE}/

CyberStars publishes it as web pages, one per chapter, converted from the
book's sources (https://github.com/${REPO}, commit
${COMMIT}). The examples are not runnable here: each
chapter ends with a link to the same chapter online, where they run. The one
change to the text: each long dash is written with a comma or a full stop,
rarely brackets.

## The text

The text is licensed under the Creative Commons Attribution-NonCommercial
3.0 Unported License (CC BY-NC 3.0), and so is this web version of it.

Full license text: https://creativecommons.org/licenses/by-nc/3.0/legalcode

## The illustrations

Illustrations by various artists, as the book credits them: cover by
P\u00e9chane Sumi-e. Chapter illustrations by Madalina Tantareanu. Pixel art in
Chapters 7 and 16 by Antonio Perdomo Pastor. Regular expression diagrams in
Chapter 9 generated with regexper.com by Jeff Avallone. Game concept for
Chapter 16 by Thomas Palef.

## The code

All code in the book may also be considered licensed under the MIT License
(${ONLINE}/code/LICENSE):

Copyright (C) 2008-2024 by Marijn Haverbeke <marijn@haverbeke.berlin>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`;

async function main() {
  const reader = await loadReader();
  const drafts: Draft[] = [];
  for (let number = 0; number < FILES.length; number++) {
    drafts.push(await draftChapter(reader, number));
  }
  const dashed = new Map(
    drafts.map((draft) => {
      const text = withoutDashes(DASHES, '—', draft.name, draft.text);
      dashesLeft(draft.name, text);
      return [draft.name, text];
    }),
  );
  const headings = new Map(
    drafts.map((draft) => [draft.name, headingsOf(parseChapter(dashed.get(draft.name)!))]),
  );
  for (const draft of drafts) {
    const found = headings.get(draft.name)!.length;
    if (found !== draft.headings) {
      throw new Error(`${draft.name}: ${draft.headings} headings written, ${found} read`);
    }
  }
  const texts = new Map(
    drafts.map((draft) => [
      draft.name,
      resolveLinks(draft, dashed.get(draft.name)!, drafts, headings),
    ]),
  );

  const chapters: BookChapter[] = drafts.map((draft) => ({
    name: draft.name,
    title: draft.title,
    // The introduction is 00, unnumbered
    ...(draft.number ? { number: String(draft.number) } : {}),
    original: `${ONLINE}/${draft.file}.html`,
  }));
  const book: Book = {
    title: 'Eloquent JavaScript',
    authors: ['Marijn Haverbeke'],
    // As the book credits them, each with what they made, since the Sources
    // show only names
    illustrators: [
      'P\u00e9chane Sumi-e (cover)',
      'Madalina Tantareanu (chapter illustrations)',
      'Antonio Perdomo Pastor (pixel art in chapters 7 and 16)',
      'Jeff Avallone (regular expression diagrams in chapter 9 made with regexper.com)',
      'Thomas Palef (game concept for chapter 16)',
    ],
    edition: '4',
    course: 'web-dev',
    licence: { name: 'CC BY-NC 3.0', url: 'https://creativecommons.org/licenses/by-nc/3.0/' },
    codeLicence: { name: 'MIT License', url: `${ONLINE}/code/LICENSE` },
    source: { url: `https://github.com/${REPO}/tree/${COMMIT}`, version: COMMIT.slice(0, 10) },
    changes:
      'converted to web pages; the examples are not runnable here; each long dash written with a comma or a full stop',
    chapters,
    lessons: lessonLinks(drafts, texts),
  };

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
  for (const draft of drafts) {
    fs.writeFileSync(path.join(OUT, `${draft.name}.md`), texts.get(draft.name)!);
    for (const [file, url] of draft.pictures)
      fs.writeFileSync(path.join(OUT, file), await raw(url));
  }
  console.log(
    `books/eloquent-javascript: ${drafts.length} chapters, ${book.lessons.length} lesson links`,
  );
}

await main();
