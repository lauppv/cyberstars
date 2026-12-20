// Converts Think Java, 2nd edition, by Allen B. Downey and Chris Mayfield,
// into a book of books/think-java/ (#829). Run it again whenever the book
// changes:
//
//   npm run books:think-java -w @cyberstars/content
//
// It reads the book's Quarto files (Pandoc Markdown) at a pinned commit and
// the pictures of the built site (gh-pages, also pinned), has Pandoc read
// each file into its syntax tree, and writes one chapter per file in the
// book format (CLAUDE.md, Books), numbered as online: the chapters 1 to 17,
// the appendices 18 to 21 and their sections (7.1, 7.2...). Pandoc and
// pdftocairo run in Docker at pinned versions, so a run at the same commits
// changes no file.
//
// The text is not edited, but for these changes, each said in `changes`:
// each dash is written with a comma, a full stop or brackets, as
// think-java-dashes.json says, and what the online book shows broken, left
// over from the LaTeX it was converted from, is as the printed book has it:
// a word emphasized inside the italic exercises (set apart, upright),
// chapter 5's table, LaTeX escapes in inline code (`\%d`) and appendix B's
// lost stars of a comment. The printed book's page references, shown with
// no number online, link to the section they name. The
// book's markup becomes the book format: references link to their section,
// figure or table with the same text (the four that show a label online, "[goodbye]",
// show the number of their section), pictures get their caption and an id,
// the four PDF pictures become SVG, definition lists become a term in bold,
// boxes like `::: exercise` keep their content, the two footnotes go to the
// chapters that use them.
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import GithubSlugger from 'github-slugger';
import type { Heading, Root, RootContent } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { headingText, pictureId } from '../books.js';
import { clearBook } from './bookConvert.js';

const REPO = 'ChrisMayfield/ThinkJava2';
// master: the Quarto files the online book is built from
const SOURCE_COMMIT = '012feca6a67950adacade05ce54ead64b362cf1b';
// gh-pages: the built site, with the pictures the Quarto files show
const SITE_COMMIT = '1fb4ebfc4ef536599fe096ea22ffffb5b42b5aad';
const ONLINE = 'https://chrismayfield.github.io/ThinkJava2';
// Pandoc 3.8.3; its Alpine has poppler 25.12.0 for the PDF pictures
const PANDOC =
  'pandoc/core@sha256:c7127705b9d84c1b4acbbe411a86e3a6d67ac57870654dc378b6fe636ab747df';
const POPPLER = 'poppler-utils=25.12.0-r0';
const PICTURES = 'pictures';

// Each file of the book, in order, with its number as the book writes it
const FILES: [file: string, number?: string][] = [
  ['index'],
  ...Array.from({ length: 17 }, (_, i): [string, string] => [
    `ch${String(i + 1).padStart(2, '0')}`,
    String(i + 1),
  ]),
  ['appa', '18'],
  ['appb', '19'],
  ['appc', '20'],
  ['appd', '21'],
];

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'think-java');
// Each file's dashes, rewritten by meaning: the text holding one (once in
// the file) and the same text with a comma, a full stop or brackets
const DASHES = JSON.parse(
  fs.readFileSync(path.join(HERE, 'think-java-dashes.json'), 'utf8'),
) as Record<string, [from: string, to: string][]>;

// Each lesson that shows "Read more in the book": the lesson, the chapter's
// number and the title of the section that explains the same idea, as it
// reads without its number
const LESSON_LINKS: [lesson: string, chapter: string, section: string][] = [
  ['print', '1', 'The Hello World Program'],
  ['comment', '1', 'The Hello World Program'],
  ['variables-int', '2', 'Declaring Variables'],
  ['variables-str', '2', 'Declaring Variables'],
  ['operators', '2', 'Arithmetic Operators'],
  ['concat', '2', 'Operators for Strings'],
  ['input', '3', 'The Scanner Class'],
  ['final-keyword', '3', 'Literals and Constants'],
  ['casting', '3', 'Type Cast Operators'],
  ['methods', '4', 'Defining New Methods'],
  ['pass-by-value', '4', 'Parameters and Arguments'],
  ['math-class', '4', 'Math Methods'],
  ['return-values', '4', 'Return Values'],
  ['if-else', '5', 'The if-else Statement'],
  ['if-else-if', '5', 'Chaining and Nesting'],
  ['switch', '5', 'The switch Statement'],
  ['booleans', '5', 'Boolean Variables'],
  ['while', '6', 'The while Statement'],
  ['for', '6', 'The for Statement'],
  ['char', '6', 'Characters'],
  ['strings-methods', '6', 'String Iteration'],
  ['string-format', '6', 'String Formatting'],
  ['arrays', '7', 'Creating Arrays'],
  ['arrays-class', '7', 'Displaying Arrays'],
  ['recursion', '8', 'Recursive Void Methods'],
  ['recursion-practice', '8', 'Value-Returning Methods'],
  ['wrapper-classes', '9', 'Wrapper Classes'],
  ['string-builder', '10', 'StringBuilder Objects'],
  ['classes-objects', '11', 'The Time Class'],
  ['access-modifiers', '11', 'The Time Class'],
  ['constructors', '11', 'Constructors'],
  ['method-overloading', '11', 'Value Constructors'],
  ['getters-setters', '11', 'Getters and Setters'],
  ['tostring', '11', 'The toString Method'],
  ['inheritance-override', '11', 'The toString Method'],
  ['equals-hashcode', '11', 'The equals Method'],
  ['classes-methods', '11', 'Adding Times'],
  ['static-keyword', '12', 'Class Variables'],
  ['arraylist', '13', 'Piles of Cards'],
  ['inheritance', '14', 'Inheritance'],
  ['object-class', '14', 'Inheritance'],
  ['composition', '14', 'Class Relationships'],
  ['arrays-2d', '15', 'Two-Dimensional Arrays'],
  ['exceptions', '15', 'Exception Handling'],
  ['abstract-classes', '16', 'Abstract Classes'],
  ['polymorphism', '17', 'An Initial Drawing'],
  ['interfaces', '17', 'Interfaces'],
];

async function download(url: string): Promise<Buffer> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
  return Buffer.from(await response.arrayBuffer());
}

const docker = (args: string[], input: string | Buffer): Buffer =>
  execFileSync('docker', ['run', '--rm', '-i', ...args], {
    input,
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['pipe', 'pipe', 'inherit'],
  });

// ---------------------------------------------------------------------------
// The source, before Pandoc reads it

interface FigureSource {
  id: string;
  // Each picture's file in figs/ and its alt text
  pictures: { src: string; alt: string }[];
  caption: string;
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
};

// The text of a piece of HTML, its tags left out
function htmlText(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (entity, name: string) => {
      if (name[0] === '#') {
        const code = name[1] === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
        return String.fromCodePoint(code);
      }
      const char = ENTITIES[name.toLowerCase()];
      if (char === undefined) throw new Error(`an entity it doesn't know: ${entity}`);
      return char;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

const attribute = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];

// Where a figure stood: a paragraph of its own the writer puts it back in
const FIGURE_MARK = 'THINKJAVAFIGURE';

// Each `<figure>` is raw HTML Pandoc would leave in pieces: it is taken out
// before, with its pictures and caption, and a mark left in its place
function takeFigures(text: string, figures: FigureSource[]): string {
  return text.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g, (html) => {
    const id = attribute(html, 'id');
    if (!id) throw new Error(`a figure without an id: ${html.slice(0, 80)}`);
    const pictures = [...html.matchAll(/<(?:img|embed)\b[^>]*>/g)].map(([tag]) => ({
      src: attribute(tag, 'src')!,
      alt: htmlText(attribute(tag, 'alt') ?? ''),
    }));
    const caption = htmlText(/<figcaption>([\s\S]*?)<\/figcaption>/.exec(html)?.[1] ?? '');
    if (!pictures.length || !caption) throw new Error(`figure ${id}: no picture or caption`);
    figures.push({ id, pictures, caption });
    return `${FIGURE_MARK}${figures.length - 1}`;
  });
}

// Chapter 5's truth table is LaTeX that Pandoc couldn't read, which the
// online book shows as it is; it becomes the table the printed book has, an
// expression on each row and its result left for the reader
function rebuildTabular(text: string): string {
  return text.replace(/^::: tabular\n([\s\S]*?)\n:::$/m, (_block, body: string) => {
    const rows = body
      .split('\n')
      .slice(1, -1)
      .map((line) => {
        const cell = /^(`[^`]+`\{\.java\}) &\\$/.exec(line);
        if (!cell) throw new Error(`chapter 5's table: a row it can't read: ${line}`);
        return cell[1];
      });
    if (!/^\*\\\|l\\\|l\\\| Expression & Result\\$/.test(body.split('\n')[0])) {
      throw new Error("chapter 5's table has changed");
    }
    // A simple table, its columns set by the dashes, so the `||` in the
    // code needs no escaping
    const width = Math.max(...rows.map((row) => row.length));
    const rule = `${'-'.repeat(width)} ------`;
    return [`${'Expression'.padEnd(width)} Result`, rule, ...rows, rule].join('\n');
  });
}

const COMMENT_STARS: [lost: string, found: string, times: number][] = [
  ['[`/`]{style="color: comment"}', '`*/`{.java}', 4],
  ['[]{style="color: comment"}', '`*`{.java}', 1],
];

function restoreCommentEnds(text: string): string {
  let out = text;
  for (const [lost, found, times] of COMMENT_STARS) {
    const there = out.split(lost).length - 1;
    if (there !== times) throw new Error(`appendix B has ${lost} ${there} times, not ${times}`);
    out = out.replaceAll(lost, found);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Pandoc's syntax tree

/* eslint-disable @typescript-eslint/no-explicit-any */
type Node = { t: string; c?: any };
type Attr = [id: string, classes: string[], pairs: [string, string][]];

const readPandoc = (text: string): Node[] =>
  JSON.parse(
    docker(
      [PANDOC, '--from', 'markdown-smart-auto_identifiers', '--to', 'json', '--quiet'],
      text,
    ).toString('utf8'),
  ).blocks;

// What a label leads to: a heading, a picture, or the heading over a table,
// an exercise or an empty anchor
interface Target {
  file: string;
  // The heading's place among the chapter's headings, or the picture's
  // address in the source
  heading?: number;
  picture?: string;
}

// A fence longer than any run of backticks in the code
function fenced(language: string, text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}${language}\n${text.replace(/\n+$/, '')}\n${fence}`;
}

// Inline code with as many backticks as it needs
function inlineCode(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const ticks = '`'.repeat(longest + 1);
  const pad = /^`|`$|^ .* $/.test(text) ? ' ' : '';
  return `${ticks}${pad}${text}${pad}${ticks}`;
}

// Text that must read as itself, not as Markdown
const escapeText = (text: string) =>
  text.replace(/[\\`*_[\]<$|~]/g, '\\$&').replace(/&(?=#?\w+;)/g, '\\&');

// A block's first characters that would start another block
const escapeStart = (text: string) =>
  text.replace(/^(#|>|[-+](?=\s|$)|\d+(?=[.)]))/, (start) =>
    /^\d/.test(start) ? `${start}\\` : `\\${start}`,
  );

const indent = (text: string, by: string) =>
  text
    .split('\n')
    .map((line, i) => (i === 0 || line === '' ? line : by + line))
    .join('\n');

const isDisplayMath = (node: Node) => node.t === 'Math' && node.c[0].t === 'DisplayMath';
const isSpace = (node: Node) => node.t === 'Space' || node.t === 'SoftBreak';

// A line cut where a formula stands on lines of its own: the pieces of text
// between, and each formula's source. A formula inside emphasis cuts it
// too, each piece keeping its emphasis
function cutAtFormulas(nodes: Node[]): (Node[] | string)[] {
  const parts: (Node[] | string)[] = [[]];
  const text = () => parts[parts.length - 1] as Node[];
  for (const node of nodes) {
    if (isDisplayMath(node)) {
      parts.push(node.c[1], []);
    } else if (
      ['Emph', 'Strong'].includes(node.t) &&
      JSON.stringify(node.c).includes('"DisplayMath"')
    ) {
      for (const piece of cutAtFormulas(node.c)) {
        if (typeof piece === 'string') {
          parts.push(piece, []);
          continue;
        }
        const words = [...piece];
        while (words.length && isSpace(words[0])) words.shift();
        while (words.length && isSpace(words[words.length - 1])) words.pop();
        if (words.length) text().push({ t: node.t, c: words });
      }
    } else {
      text().push(node);
    }
  }
  return parts.filter((part) => typeof part === 'string' || part.length);
}

// Inline code Pandoc kept as LaTeX wrote it (`\%d`, `\{`): the code the
// printed book shows. Code without these escapes is left alone, so an
// escape sequence like `\\` stays, but for the code here, whose backslash
// is doubled only in the source: the printed book shows `'\t'`
const DOUBLED_BACKSLASH = new Map([["'\\\\t'", "'\\t'"]]);
function unLatex(code: string): string {
  const printed = DOUBLED_BACKSLASH.get(code);
  if (printed) return printed;
  if (!/\\[%{}]/.test(code)) return code;
  return code.replace(/\\([%{}_&#$\\])/g, '$1');
}

// What an emphasis starts with that Markdown wouldn't read as one goes
// before it: spaces, a line break and the comma or full stop the source
// left there, since no emphasis opens on a comma right after a word. Spaces
// at its end go after it, and the padding LaTeX put around a table's
// heading (`~char~`) is left out in a table
function emphasize(text: string, inTable: boolean): string {
  const [, before, inner, after] = /^((?:\s|[,.;:!?]|\\\n)*)([\s\S]*?)(\s*)$/.exec(text)!;
  const gap = (part: string) =>
    inTable ? part.replace(/\s+/g, '') : part.replace(/[^\S\n]+/g, ' ');
  if (!inner) return gap(text);
  return `${gap(before)}*${inner}*${gap(after)}`;
}

const TOGGLE = Symbol('toggle');
const hasStar = (node: Node): boolean =>
  (node.t === 'Str' && node.c.includes('*')) || (node.t === 'Emph' && node.c.some(hasStar));
const holdsEmph = (node: Node): boolean =>
  Array.isArray(node.c) && node.c.some((child: Node) => child?.t === 'Emph' || holdsEmph(child));

// Emphasis as LaTeX means it, which Pandoc's Markdown can't say: each mark
// turns it on or off, so a word emphasized inside an italic exercise is
// upright, set apart from it as the printed book sets it apart (there the
// exercise is upright and the word italic). Pandoc left such marks as
// asterisks in the text, and the online book shows them; here each
// asterisk left in the text and each end of an emphasis is a mark, and the
// line is written again with emphasis where an odd number of marks stand
// before it
function repairEmphasis(nodes: Node[]): Node[] {
  const nested = nodes.some((node) => node.t === 'Emph' && holdsEmph(node));
  if (!nested && !nodes.some(hasStar)) return nodes;
  const marks: (Node | typeof TOGGLE)[] = [];
  const flatten = (list: Node[]) => {
    for (const node of list) {
      if (node.t === 'Emph') {
        marks.push(TOGGLE);
        flatten(node.c);
        marks.push(TOGGLE);
      } else if (node.t === 'Str' && node.c.includes('*')) {
        node.c.split('*').forEach((text: string, i: number) => {
          if (i > 0) marks.push(TOGGLE);
          if (text) marks.push({ t: 'Str', c: text });
        });
      } else {
        marks.push(node);
      }
    }
  };
  flatten(nodes);
  const out: Node[] = [];
  let italic = false;
  let run: Node[] = [];
  const close = () => {
    // Spaces at either end stay outside the emphasis
    const before: Node[] = [];
    const after: Node[] = [];
    while (run.length && isSpace(run[0])) before.push(run.shift()!);
    while (run.length && isSpace(run[run.length - 1])) after.unshift(run.pop()!);
    out.push(...before, ...(run.length ? [{ t: 'Emph', c: run }] : []), ...after);
    run = [];
  };
  for (const mark of marks) {
    if (mark === TOGGLE) {
      if (italic) close();
      italic = !italic;
    } else if (italic) {
      run.push(mark);
    } else {
      out.push(mark);
    }
  }
  if (italic) throw new Error(`an emphasis left open: ${JSON.stringify(nodes).slice(0, 200)}`);
  return out;
}

interface Chapter {
  file: string;
  number?: string;
  name: string;
  title: string;
  text: string;
  // Each heading's number when it has one (`7.2`), in the chapter's order
  headingNumbers: (string | undefined)[];
}

// What the first pass learns: every label, and the number of the section
// each empty anchor is in
interface Labels {
  targets: Map<string, Target>;
  sectionNumbers: Map<string, string>;
}

class Writer {
  headings = 0;
  sections = 0;
  // Each heading's number, in order
  headingNumbers: (string | undefined)[] = [];
  notes: string[] = [];
  title?: string;
  constructor(
    readonly file: string,
    readonly number: string | undefined,
    // The figures taken out of this file
    readonly figures: FigureSource[],
    readonly labels: Labels,
    readonly pictureFile: (src: string) => string,
    // Set in the second pass, to write each reference's link
    readonly link?: (label: string) => string,
  ) {}

  label(id: string, target: Omit<Target, 'file'>) {
    if (this.labels.targets.has(id) && !this.link) throw new Error(`label ${id} given twice`);
    if (!this.link) this.labels.targets.set(id, { file: this.file, ...target });
  }

  inlines(nodes: Node[], inEmph = false, inTable = false): string {
    const list = inEmph ? nodes : repairEmphasis(nodes);
    return list.map((node) => this.inline(node, inEmph, inTable)).join('');
  }

  inline(node: Node, inEmph: boolean, inTable: boolean): string {
    const c = node.c;
    switch (node.t) {
      case 'Str':
        return escapeText(c);
      case 'Space':
      case 'SoftBreak':
        return ' ';
      case 'LineBreak':
        return inTable ? '<br>' : '\\\n';
      case 'Emph':
        // Emphasis inside emphasis is repaired before (`repairEmphasis`), but
        // inside a link or a note it stays as the text around it
        if (inEmph) return this.inlines(c, true, inTable);
        return emphasize(this.inlines(c, true, inTable), inTable);
      case 'Strong':
        return `**${this.inlines(c, inEmph, inTable)}**`;
      case 'Code': {
        const code = inlineCode(unLatex(c[1]));
        return inTable ? code.replace(/\|/g, '\\|') : code;
      }
      case 'Math':
        if (c[0].t === 'DisplayMath') throw new Error('display math inside a line');
        return `$${c[1].trim()}$`;
      case 'Span': {
        const [id] = c[0] as Attr;
        if (id) this.label(id, { heading: this.headings - 1 });
        return this.inlines(c[1], inEmph, inTable);
      }
      case 'Link': {
        const [attr, content, [url]] = c as [Attr, Node[], [string]];
        const isRef = attr[2].some(([key]) => key === 'reference-type');
        if (isRef) {
          const label = url.slice(1);
          // A link to an empty anchor shows its label online, its section
          // number in print
          const text = this.inlines(content, inEmph, inTable);
          const shown = /^\\\[/.test(text) ? (this.labels.sectionNumbers.get(label) ?? text) : text;
          return `[${shown}](${this.link ? this.link(label) : '#'})`;
        }
        const text = this.inlines(content, inEmph, inTable);
        if (content.length === 1 && content[0].t === 'Str' && content[0].c === url) {
          return `<${url}>`;
        }
        return `[${text}](${url.replace(/[()\s]/g, encodeURIComponent)})`;
      }
      case 'Note':
        this.notes.push(this.blocks(c));
        return `[^${this.notes.length}]`;
      default:
        throw new Error(`${this.file}: an inline ${node.t} it doesn't know`);
    }
  }

  // A paragraph, cut where a formula stands on lines of its own
  paragraph(nodes: Node[]): string {
    return cutAtFormulas(nodes)
      .map((part) =>
        typeof part === 'string'
          ? `$$\n${part.trim()}\n$$`
          : escapeStart(this.inlines(part).trim()),
      )
      .filter((text) => text !== '')
      .join('\n\n');
  }

  blocks(nodes: Node[]): string {
    return nodes
      .map((node) => this.block(node))
      .filter((text) => text !== '')
      .join('\n\n');
  }

  block(node: Node): string {
    const c = node.c;
    switch (node.t) {
      case 'Para':
      case 'Plain': {
        const mark = c.length === 1 && c[0].t === 'Str' && c[0].c.startsWith(FIGURE_MARK);
        if (mark) return this.figure(this.figures[Number(c[0].c.slice(FIGURE_MARK.length))]);
        // Its emphasis repaired before it is cut at its formulas, since a
        // mark's pair may stand across one
        return this.paragraph(repairEmphasis(c));
      }
      case 'Header':
        return this.heading(c[0], c[1], c[2]);
      case 'CodeBlock': {
        const [, classes] = c[0] as Attr;
        return fenced(classes.includes('java') ? 'java' : 'text', c[1]);
      }
      case 'BulletList':
        return this.list(c, () => '- ');
      case 'OrderedList':
        return this.list(c[1], (i) => `${c[0][0] + i}. `);
      case 'DefinitionList':
        return (c as [Node[], Node[][]][])
          .map(([term, definitions]) => {
            const [first, ...rest] = definitions.flat();
            const lead = `**${this.inlines(term)}**`;
            const opens = first && (first.t === 'Para' || first.t === 'Plain');
            return [
              opens ? `${lead} ${this.paragraph(first.c)}` : lead,
              this.blocks(opens ? rest : [first, ...rest].filter(Boolean)),
            ]
              .filter((text) => text !== '')
              .join('\n\n');
          })
          .join('\n\n');
      case 'Div': {
        const [id] = c[0] as Attr;
        if (id) this.label(id, { heading: this.headings - 1 });
        return this.blocks(c[1]);
      }
      case 'Table':
        return this.table(c);
      case 'BlockQuote':
        return this.blocks(c)
          .split('\n')
          .map((line) => (line ? `> ${line}` : '>'))
          .join('\n');
      default:
        throw new Error(`${this.file}: a block ${node.t} it doesn't know`);
    }
  }

  heading(level: number, attr: Attr, content: Node[]): string {
    const [id, classes] = attr;
    const title = this.inlines(content).trim();
    let number: string | undefined;
    if (level === 1) {
      if (this.title) throw new Error(`${this.file}: two titles`);
      this.title = content.map((n) => (n.t === 'Str' ? n.c : n.t === 'Space' ? ' ' : '')).join('');
    } else if (level === 2 && !classes.includes('unnumbered')) {
      if (!this.number) throw new Error(`${this.file}: a numbered section in no chapter`);
      number = `${this.number}.${++this.sections}`;
    }
    if (id) this.label(id, { heading: this.headings });
    this.headings++;
    this.headingNumbers.push(level === 1 ? this.number : number);
    return `${'#'.repeat(level)} ${number ? `${number} ` : ''}${title}`;
  }

  list(items: Node[][], marker: (i: number) => string): string {
    // A list whose items are paragraphs is spaced out, as Pandoc read it
    const loose = items.some((item) => item.some((block) => block.t === 'Para'));
    return items
      .map((item, i) => {
        const lead = marker(i);
        return lead + indent(this.blocks(item), ' '.repeat(lead.length));
      })
      .join(loose ? '\n\n' : '\n');
  }

  table(c: any[]): string {
    const [attr, caption, colspecs, head, bodies] = c as [
      Attr,
      [unknown, Node[]],
      [any][],
      any,
      any[],
    ];
    if (attr[0]) this.label(attr[0], { heading: this.headings - 1 });
    const cell = (cellNode: any[]) =>
      (cellNode[4] as Node[])
        .map((block) => {
          if (block.t !== 'Plain' && block.t !== 'Para')
            throw new Error('a table cell with blocks');
          return this.inlines(block.c, false, true).trim();
        })
        .join('<br>');
    const rows = (rowNodes: any[]) => rowNodes.map((row) => (row[1] as any[]).map(cell));
    const header = rows(head[1])[0] ?? colspecs.map(() => '');
    const body = bodies.flatMap((b) => rows(b[3]));
    const align = colspecs.map(([a]) =>
      a.t === 'AlignCenter'
        ? ':---:'
        : a.t === 'AlignRight'
          ? '---:'
          : a.t === 'AlignLeft'
            ? ':---'
            : '---',
    );
    const line = (cells: string[]) => `| ${cells.join(' | ')} |`.replace(/ {2,}/g, ' ');
    const table = [line(header), line(align), ...body.map(line)].join('\n');
    const captionText = this.blocks(caption[1]);
    // The caption stands over the table, as online
    return captionText ? `*${captionText}*\n\n${table}` : table;
  }

  figure(figure: FigureSource): string {
    const files = figure.pictures.map(({ src }) => this.pictureFile(src));
    this.label(figure.id, { picture: figure.pictures[0].src });
    const escapeAlt = (text: string) => text.replace(/[\\[\]]/g, '\\$&');
    const escapeTitle = (text: string) => text.replace(/["\\]/g, '\\$&');
    // One caption under the last of the figure's pictures
    return figure.pictures
      .map(({ alt }, i) => {
        const last = i === figure.pictures.length - 1;
        const title = last ? ` "${escapeTitle(figure.caption)}"` : '';
        return `![${escapeAlt(alt || figure.caption)}](${files[i]}${title})`;
      })
      .join('\n\n');
  }

  chapter(nodes: Node[]): string {
    const body = this.blocks(nodes);
    const notes = this.notes.map((note, i) => `[^${i + 1}]: ${indent(note, '    ')}`);
    return `${[body, ...notes].join('\n\n')}\n`;
  }
}

// ---------------------------------------------------------------------------

const parse = (text: string) =>
  unified().use(remarkParse).use(remarkGfm).use(remarkMath).parse(text) as Root;

// Every heading of a chapter in order, with its id, made as the reader and
// `checkBooks` make them
function headingsOf(text: string): { id: string; text: string }[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  const tree = parse(text);
  // Only the chapter's own headings, not a `#` line inside a block
  for (const node of tree.children) if (node.type === 'heading') headings.push(node);
  return headings.map((node) => ({ id: slugger.slug(headingText(node)), text: headingText(node) }));
}

// The text, code left out: fenced blocks and inline code
const prose = (text: string) => text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

// A file with its dashes rewritten; refuses an edit that doesn't find its
// text exactly once
function withoutDashes(file: string, text: string): string {
  let out = text;
  for (const [from, to] of DASHES[file] ?? []) {
    const found = out.split(from).length - 1;
    if (found !== 1) throw new Error(`${file}: "${from}" is there ${found} times, not once`);
    out = out.replace(from, () => to);
  }
  return out;
}

// The printed book's page references, which show online as "page" with no
// number: each becomes a link to the section it names. A page reference
// none of these finds stops the converter
const ref = (label: string, text: string) =>
  `[${text}](#${label}){reference-type="ref" reference="${label}"}`;
const PAGE_REFS: [RegExp, string][] = [
  [/See(\s+)page\u00a0 for/g, `See$1${ref('code', 'Using the Code Examples')} for`],
  [/See "Infinite recursion" on page\u00a0\./g, `See ${ref('infrec', 'Infinite recursion')}.`],
  [/See "Flow of execution" on(\s+)page\u00a0\./g, `See ${ref('flowexec', 'Flow of execution')}.`],
];
function linkPageRefs(file: string, text: string): string {
  let out = text;
  for (const [from, to] of PAGE_REFS) out = out.replace(from, to);
  const left = /\S*\s+page\u00a0\S*/.exec(out);
  if (left) throw new Error(`${file}: a page reference is left: ${left[0]}`);
  return out;
}

// A dash left in a chapter's prose (a table's `| --- |` row is no dash)
function checkNoDashes(name: string, text: string) {
  const left = prose(text)
    .split('\n')
    .filter((line) => line.includes('--') && !/^\|[\s|:-]+\|$/.test(line.trim()));
  if (left.length) throw new Error(`${name}: a dash is left: ${left[0]}`);
}

// An emphasis Markdown doesn't read as one, which shows as a star in the
// text, as the online book shows them; a star in a link's address is none
function checkNoStars(name: string, text: string) {
  const look = (node: RootContent | Root) => {
    if (node.type === 'text' && node.value.includes('*')) {
      throw new Error(`${name}:${node.position?.start.line}: a star is left: ${node.value}`);
    }
    if ('children' in node) node.children.forEach(look);
  };
  look(parse(text));
}

const LICENCE = `# Think Java, 2nd edition

Think Java: How to Think Like a Computer Scientist, 2nd edition, by Allen B.
Downey and Chris Mayfield.
Copyright 2020 Allen B. Downey and Chris Mayfield.
Online: ${ONLINE}/

CyberStars publishes it as web pages, one per chapter, converted from the
book's Quarto files (https://github.com/${REPO}, commit ${SOURCE_COMMIT}),
with the pictures of the online book (commit ${SITE_COMMIT}). The changes
to the text: each dash is written with a comma, a full stop or brackets,
and what the online book shows broken, left over from the LaTeX it was
converted from (emphasis inside the exercises, a table in chapter 5, LaTeX
escapes in code, the stars of a comment in appendix B), is as the printed
book has it.

Permission is granted to copy, distribute, and/or modify this work under
the terms of the Creative Commons Attribution-NonCommercial-ShareAlike 4.0
International License (CC BY-NC-SA 4.0), and so is this web version of it.

Full license text: https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode
`;

async function main() {
  // The source of every file, the footnotes moved to the chapters that use
  // them: the source has them all at the end of the last appendix
  const sources = new Map<string, string>();
  for (const [file] of FILES) {
    const url = `https://raw.githubusercontent.com/${REPO}/${SOURCE_COMMIT}/quarto/${file}.qmd`;
    sources.set(file, (await download(url)).toString('utf8'));
  }
  const appd = sources.get('appd')!;
  const notesAt = appd.indexOf('\n[^1]: ');
  if (notesAt < 0) throw new Error('the footnotes are no longer at the end of appd');
  const notes = appd.slice(notesAt).trim();
  sources.set('appd', `${appd.slice(0, notesAt).trimEnd()}\n`);

  const prepared = FILES.map(([file, number]) => {
    const figures: FigureSource[] = [];
    let text = withoutDashes(file, sources.get(file)!);
    text = takeFigures(text, figures);
    if (file === 'ch05') text = rebuildTabular(text);
    // Appendix B's stars of a comment, lost on the way from LaTeX: `*/` and
    // `*` in the printed book
    if (file === 'appb') text = restoreCommentEnds(text);
    text = linkPageRefs(file, text);
    if (/\[\^\d\]/.test(text)) text = `${text.trimEnd()}\n\n${notes}\n`;
    return { file, number, figures, tree: readPandoc(text) };
  });

  // Every picture the figures show, under a file name of its own
  const pictureFiles = new Map<string, string>();
  const pictureFile = (src: string) => {
    const known = pictureFiles.get(src);
    if (known) return known;
    const base = path
      .basename(src)
      .toLowerCase()
      .replace(/-(?=\.\w+$)/, '')
      .replace(/\.pdf$/, '.svg');
    const file = `${PICTURES}/${base}`;
    if ([...pictureFiles.values()].includes(file)) throw new Error(`two pictures named ${file}`);
    pictureFiles.set(src, file);
    return file;
  };

  // First pass: the labels, the headings and each anchor's section
  const labels: Labels = { targets: new Map(), sectionNumbers: new Map() };
  const firstPass = prepared.map(({ file, number, figures, tree }) => {
    const writer = new Writer(file, number, figures, labels, pictureFile);
    const text = writer.chapter(tree);
    if (!writer.title) throw new Error(`${file}: no title`);
    return { file, number, title: writer.title, text, headingNumbers: writer.headingNumbers };
  });
  const names = new Map(
    firstPass.map(({ file, title }) => [file, new GithubSlugger().slug(title)]),
  );
  const headingIds = new Map(firstPass.map(({ file, text }) => [file, headingsOf(text)]));
  for (const [label, target] of labels.targets) {
    if (target.heading === undefined) continue;
    const chapter = firstPass.find((c) => c.file === target.file)!;
    const section = chapter.headingNumbers
      .slice(0, target.heading + 1)
      .filter(Boolean)
      .pop();
    if (section) labels.sectionNumbers.set(label, section);
  }

  // A picture whose id is a heading's in its chapter gets another name
  for (const { file, figures } of prepared) {
    const ids = new Set(headingIds.get(file)!.map((h) => h.id));
    for (const { src } of figures.flatMap((figure) => figure.pictures)) {
      const name = pictureFiles.get(src)!;
      if (ids.has(pictureId(name))) {
        pictureFiles.set(src, name.replace(/(\.\w+)$/, '-picture$1'));
      }
    }
  }

  // Second pass: each reference links to its target
  const chapters: Chapter[] = prepared.map(({ file, number, figures, tree }) => {
    const link = (label: string) => {
      const target = labels.targets.get(label);
      if (!target) throw new Error(`${file}: a reference to ${label}, which is nowhere`);
      const name = names.get(target.file)!;
      const id =
        target.picture !== undefined
          ? pictureId(pictureFile(target.picture))
          : target.heading! <= 0
            ? ''
            : headingIds.get(target.file)![target.heading!].id;
      const chapterFile = target.file === file ? '' : `${name}.md`;
      return id ? `${chapterFile}#${id}` : chapterFile || `${name}.md`;
    };
    const writer = new Writer(file, number, figures, labels, pictureFile, link);
    const text = writer.chapter(tree);
    checkNoDashes(file, text);
    checkNoStars(file, text);
    return {
      file,
      number,
      name: names.get(file)!,
      title: writer.title!,
      text,
      headingNumbers: writer.headingNumbers,
    };
  });

  const book: Book = {
    title: 'Think Java',
    authors: ['Allen B. Downey', 'Chris Mayfield'],
    edition: '2',
    course: 'java',
    licence: {
      name: 'CC BY-NC-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    source: {
      url: `https://github.com/${REPO}/tree/${SOURCE_COMMIT}`,
      version: SOURCE_COMMIT.slice(0, 10),
    },
    changes:
      'converted to web pages; each dash written with a comma, a full stop or brackets; what the online book shows broken (italics in exercises, a table, LaTeX in code) as the printed book has it; page references link to the section they name',
    math: true,
    chapters: chapters.map(
      (chapter): BookChapter => ({
        name: chapter.name,
        title: chapter.title,
        ...(chapter.number ? { number: chapter.number } : {}),
        original: `${ONLINE}/${chapter.file}.html`,
      }),
    ),
    lessons: LESSON_LINKS.map(([lesson, number, section]): BookLessonLink => {
      const chapter = chapters.find((c) => c.number === number)!;
      const heading = headingIds
        .get(chapter.file)!
        .find((h) => h.text.replace(/^[\d.]+ /, '') === section);
      if (!heading) throw new Error(`${lesson}: chapter ${number} has no section "${section}"`);
      return { lesson, chapter: chapter.name, section: heading.id };
    }),
  };

  // Every picture is fetched before the old book is removed, so a failed
  // download or conversion leaves the committed book as it was
  const pictures = new Map<string, Buffer>();
  for (const [src, file] of [...pictureFiles].sort(([a], [b]) => a.localeCompare(b))) {
    const url = `https://raw.githubusercontent.com/${REPO}/${SITE_COMMIT}/${src}`;
    let content = await download(url);
    if (src.endsWith('.pdf')) {
      content = docker(
        [
          '--entrypoint',
          'sh',
          PANDOC,
          '-c',
          `apk add --no-cache --quiet ${POPPLER} >/dev/null && pdftocairo -svg - -`,
        ],
        content,
      );
    }
    pictures.set(file, content);
  }
  clearBook(OUT);
  fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
  for (const [file, content] of pictures) fs.writeFileSync(path.join(OUT, file), content);
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
  for (const chapter of chapters) {
    fs.writeFileSync(path.join(OUT, `${chapter.name}.md`), chapter.text);
  }
  console.log(
    `books/think-java: ${chapters.length} chapters, ${pictureFiles.size} pictures, ${book.lessons.length} lesson links`,
  );
}

await main();
