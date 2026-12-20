// Converts Problem Solving with Algorithms and Data Structures using Python,
// the Interactive Edition, by Bradley N. Miller, David L. Ranum and Roman
// Yasinovskyy, into a book of books/python-data-structures/ (#834). Run it
// again whenever the book changes:
//
//   npm run books:pythonds -w @cyberstars/content
//
// It reads the book's PreTeXt files (pretext/ of RunestoneInteractive/
// pythonds) at a pinned commit, following main.ptx's includes, and writes
// one Markdown chapter per chapter of the book, its sections in it, with
// the pictures. A chapter shows what the online book shows: the numbers of
// its sections, figures, listings and tables, and each reference with the
// words Runestone gives it ("Figure 6.8.1", "Section 3.4"). Only the markup
// becomes the book format (CLAUDE.md, Books): the programs Runestone runs
// are code to read, each self-check question has its answer in a note
// under it, the videos are links and the sorting animations are left out.
// The one change to the text: each dash is written with a comma, a full
// stop or brackets, as pythonds-dashes.json says.
// Running it again at the same commit changes no file.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { SaxesParser } from 'saxes';
import { unified } from 'unified';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { headingText, pictureId } from '../books.js';
import { clearBook } from './bookConvert.js';

const REPO = 'RunestoneInteractive/pythonds';
const COMMIT = '946c02ed651768bc99ea9751961fabd20bb8194d';
const RAW = `https://raw.githubusercontent.com/${REPO}/${COMMIT}`;
// The PreTeXt edition on Runestone Academy, its pages named as PreTeXt
// names them: a section by its xml:id, a chapter by its own or by its place
const ONLINE = 'https://runestone.academy/ns/books/published/pswadsup';
const PICTURES = 'pictures';
const BOOK_NAME = 'python-data-structures';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', BOOK_NAME);
// Each chapter's dashes, rewritten by meaning: the text holding one (once
// in the chapter) and the same text with a comma, a full stop or brackets
const DASHES = JSON.parse(fs.readFileSync(path.join(HERE, 'pythonds-dashes.json'), 'utf8')) as {
  // Dashes that join two words and stay: Newton–Raphson, key–value
  keep: string[];
  edits: Record<string, [from: string, to: string][]>;
};

// Each lesson of the Trees and Graphs course that shows "Read more in the
// book": the lesson, the chapter's number and the title of the section
// that explains the same idea. The book is in Python; the ideas are the
// same whatever language the student picked
const LESSON_LINKS: [lesson: string, chapter: number, section: string][] = [
  ['trees', 6, 'Vocabulary and Definitions'],
  ['tree-traversals', 6, 'Tree Traversals'],
  ['binary-search-trees', 6, 'Binary Search Trees'],
  ['heaps', 6, 'Priority Queues with Binary Heaps'],
  ['graphs', 7, 'An Adjacency List'],
  ['breadth-first-search', 7, 'Implementing Breadth-First Search'],
  ['depth-first-search', 7, 'General Depth-First Search'],
  ['topological-order', 7, 'Topological Sorting'],
  ['shortest-paths', 7, "Dijkstra's Algorithm"],
];

// What a pattern that checks a fill-in answer means, in words: the right
// answer, or a near one; the converter stops on a pattern it doesn't know
const PATTERNS: Record<string, string> = {
  '^\\s*10\\s+3\\s+5\\s*\\*\\s*16\\s+4\\s*-\\s*/\\s*\\+\\s*$': '`10 3 5 * 16 4 - / +`',
  '^\\s*10.*3.*5.*16.*4\\s+[\\s+/+*-]*\\s*$': 'The numbers in this order with other operators',
  '^\\s*5\\s+3\\s+4\\s+2\\s*-\\s*\\*\\*\\s*\\*\\s*$': '`5 3 4 2 - ** *`',
  '.*': 'Any other answer',
};

// Two references of the source lead nowhere; each becomes what it means
const BROKEN_REFERENCES: Record<string, string> = {
  // `<xref href="fig-array"/>`, written with href in place of ref
  'href:fig-array': 'ref:fig-array',
  // The insert method's code follows as a plain block, with no listing
  'ref:lst_arrlistins': 'text:the code below',
};

// ---------------------------------------------------------------- the XML

interface El {
  name: string;
  attrs: Record<string, string>;
  children: Node[];
}
type Node = El | string;

const isEl = (node: Node | undefined): node is El => typeof node === 'object';
const elements = (el: El, name?: string) =>
  el.children.filter((c): c is El => isEl(c) && (!name || c.name === name));
const child = (el: El, name: string) => elements(el, name)[0];
const id = (el: El) => el.attrs['xml:id'];

function parseXml(text: string, file: string): El {
  const parser = new SaxesParser({ xmlns: false });
  const root: El = { name: '#root', attrs: {}, children: [] };
  const stack: El[] = [root];
  parser.on('error', (err) => {
    throw new Error(`${file}: ${err.message}`);
  });
  parser.on('opentag', (tag) => {
    const el: El = {
      name: tag.name,
      attrs: { ...(tag.attributes as Record<string, string>) },
      children: [],
    };
    stack[stack.length - 1].children.push(el);
    stack.push(el);
  });
  parser.on('closetag', () => {
    stack.pop();
  });
  parser.on('text', (value) => stack[stack.length - 1].children.push(value));
  parser.on('cdata', (value) => stack[stack.length - 1].children.push(value));
  parser.write(text).close();
  const top = elements(root)[0];
  if (!top) throw new Error(`${file}: no element`);
  return top;
}

async function download(url: string): Promise<Buffer> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
  return Buffer.from(await response.arrayBuffer());
}

// A file of pretext/ with its includes put in their place
async function load(file: string): Promise<El> {
  const el = parseXml((await download(`${RAW}/pretext/${file}`)).toString('utf8'), file);
  await resolveIncludes(el, path.posix.dirname(file));
  return el;
}

async function resolveIncludes(el: El, dir: string): Promise<void> {
  for (let i = 0; i < el.children.length; i++) {
    const node = el.children[i];
    if (!isEl(node)) continue;
    if (node.name === 'xi:include') {
      if (node.attrs.parse === 'text') throw new Error(`${dir}: a text include`);
      el.children[i] = await load(path.posix.join(dir, node.attrs.href));
    } else {
      await resolveIncludes(node, dir);
    }
  }
}

// -------------------------------------------------------------- numbering

// What a reference leads to and the words it shows
interface Target {
  el: El;
  words: string;
  // The chapter's file it is in
  chapter: string;
  // The division whose heading a reference to it leads to; a figure's
  // leads to its picture
  division?: El;
}

interface Chapter {
  el: El;
  // Its number as the book writes it, none for the preface
  number?: string;
  name: string;
  title: string;
  page: string;
}

const slugOf = (text: string) => new GithubSlugger().slug(text);
const titleText = (el: El) => {
  const title = child(el, 'title');
  return title ? collapse(plainText(title)).trim() : '';
};

// Every text of an element, as it reads
function plainText(node: Node): string {
  if (!isEl(node)) return node;
  return node.children.map(plainText).join('');
}
const collapse = (text: string) => text.replace(/\s+/g, ' ');

// The numbers PreTeXt gives: chapters 1 to 8, their sections and
// subsections, and one counter per section that figures, tables and
// listings share (Figure 6.8.1, Listing 6.8.2); the questions of each
// group of exercises are numbered from 1. And what each id leads to
interface Numbers {
  targets: Map<string, Target>;
  // A division's number, a figure's, table's or listing's, a question's
  number: Map<El, string>;
}

const DIVISIONS = new Set(['section', 'subsection', 'subsubsection']);
const DIVISION_WORD: Record<string, string> = {
  chapter: 'Chapter',
  section: 'Section',
  subsection: 'Subsection',
  subsubsection: 'Subsubsection',
};
const BLOCK_WORD: Record<string, string> = { figure: 'Figure', table: 'Table', listing: 'Listing' };

function numberBook(chapters: Chapter[]): Numbers {
  const numbers: Numbers = { targets: new Map(), number: new Map() };
  const add = (el: El, target: Omit<Target, 'el'>) => {
    const key = id(el);
    if (!key) return;
    if (numbers.targets.has(key)) throw new Error(`${key} is the id of two elements`);
    numbers.targets.set(key, { el, ...target });
  };
  for (const chapter of chapters) {
    if (chapter.number) {
      numbers.number.set(chapter.el, chapter.number);
      add(chapter.el, { words: `Chapter ${chapter.number}`, chapter: chapter.name });
    }
    let section = 0;
    for (const sectionEl of elements(chapter.el, 'section')) {
      section++;
      const prefix = `${chapter.number}.${section}`;
      let block = 0;
      const walk = (el: El, number: string, division: El) => {
        let sub = 0;
        for (const node of elements(el)) {
          if (DIVISIONS.has(node.name)) {
            sub++;
            const own = `${number}.${sub}`;
            numbers.number.set(node, own);
            add(node, {
              words: `${DIVISION_WORD[node.name]} ${own}`,
              chapter: chapter.name,
              division: node,
            });
            walk(node, own, node);
          } else if (node.name in BLOCK_WORD) {
            block++;
            const own = `${prefix}.${block}`;
            numbers.number.set(node, own);
            add(node, {
              words: `${BLOCK_WORD[node.name]} ${own}`,
              chapter: chapter.name,
              division,
            });
          } else if (node.name === 'exercises') {
            elements(node, 'exercise').forEach((exercise, i) =>
              numbers.number.set(exercise, String(i + 1)),
            );
          }
        }
      };
      numbers.number.set(sectionEl, prefix);
      add(sectionEl, { words: `Section ${prefix}`, chapter: chapter.name, division: sectionEl });
      walk(sectionEl, prefix, sectionEl);
    }
  }
  return numbers;
}

// --------------------------------------------------------------- Markdown

// Text that reads as written: what Markdown, math and GitHub's tables
// would take for markup is escaped
function escapeText(text: string): string {
  return text
    .replace(/[\\`*_[\]<>$~|]/g, (c) => `\\${c}`)
    .replace(/&(?=[A-Za-z#][A-Za-z0-9]*;)/g, '\\&');
}

// What would start a block at the head of a paragraph
function safeStart(line: string): string {
  return line.replace(/^(\s*)([#+=-])/, '$1\\$2').replace(/^(\s*\d+)([.)])/, '$1\\$2');
}

function inlineCode(text: string): string {
  const value = collapse(text);
  const longest = Math.max(0, ...(value.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(longest + 1);
  const pad = value.startsWith('`') || value.endsWith('`') || /^ .* $/.test(value) ? ' ' : '';
  return `${fence}${pad}${value}${pad}${fence}`;
}

// A fence longer than any run of backticks in the code
function fenced(language: string, text: string, meta = ''): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}${language}${meta ? ` ${meta}` : ''}\n${text}\n${fence}`;
}

// Code as PreTeXt shows it: the blank lines around it left out and the
// indent every line shares taken away
function codeText(text: string): string {
  // The labels LaTeX's listings put on a line, `|\label{...}|`, which
  // Runestone shows as they are, are markup, not code
  const lines = text
    .replace(/[ \t]*\|\\label\{[^}]*\}\|/g, '')
    .replace(/\t/g, '    ')
    .split('\n');
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => /^ */.exec(line)![0].length),
  );
  return lines.map((line) => line.slice(indent).trimEnd()).join('\n');
}

// Math on one line, as remark-math reads `$...$`
const inlineMath = (tex: string) => `$${collapse(tex).trim()}$`;
// A formula on lines of its own. One that aligns its lines with `&` and
// `\\` but sits in no environment of its own gets `aligned`, as LaTeX's
// display needs (Runestone shows these as their source)
function displayMath(tex: string): string {
  // A `\label`, which nothing refers to, is markup KaTeX doesn't take
  const lines = tex
    .replace(/\\label\{[^}]*\}/g, '')
    .trim()
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const body =
    /&|\\\\/.test(tex) && !tex.includes('\\begin{')
      ? ['\\begin{aligned}', ...lines, '\\end{aligned}']
      : lines;
  return `$$\n${body.join('\n')}\n$$`;
}

// Bold or italic around words, the spaces at its ends left outside
function wrap(mark: string, inner: string): string {
  const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(inner)!;
  return match[2] ? `${match[1]}${mark}${match[2]}${mark}${match[3]}` : inner;
}

interface Writer {
  chapter: Chapter;
  numbers: Numbers;
  // Each heading written, in order, with the division it opens
  headings: (El | undefined)[];
  // The chapter's picture files: the book's path and the source's
  files: Map<string, string>;
  // Each figure's picture id, for the references to it
  figures: Map<El, string>;
}

// A reference as a link to its target, with the words Runestone shows; the
// target's id is filled in once the chapter's headings are known
function xref(w: Writer, el: El): string {
  let key = el.attrs.ref ? `ref:${el.attrs.ref}` : `href:${el.attrs.href}`;
  key = BROKEN_REFERENCES[key] ?? key;
  if (key.startsWith('text:')) return escapeText(key.slice(5));
  const target = w.numbers.targets.get(key.slice(4));
  if (!target) throw new Error(`a reference to ${key} leads nowhere`);
  return `[${target.words}](XREF:${key.slice(4)})`;
}

function inline(w: Writer, nodes: Node[]): string {
  return nodes.map((node) => inlineNode(w, node)).join('');
}

// Two leftovers of other markup in the text, which Runestone shows as they
// are: LaTeX's `\texttt{...}`, which is code, and `<br>`, a line break
function textNode(text: string): string {
  return collapse(text)
    .split(/(\\texttt\{[^}]*\}|\s*<br>\s*)/)
    .map((part, i) => {
      if (i % 2 === 0) return escapeText(part);
      return part.startsWith('\\texttt') ? inlineCode(part.slice(8, -1)) : '\\\n';
    })
    .join('');
}

function inlineNode(w: Writer, node: Node): string {
  if (!isEl(node)) return textNode(node);
  const text = () => inline(w, node.children);
  switch (node.name) {
    case 'c':
      return inlineCode(plainText(node));
    case 'm':
    case 'math':
      return inlineMath(plainText(node));
    case 'term':
      return wrap('**', text());
    case 'em':
      return wrap('*', text());
    case 'q':
      return `“${text()}”`;
    case 'url': {
      // A link left from the LaTeX the book was once written in, to a label
      // that is gone: Runestone shows its words, leading nowhere
      if (node.attrs.href.startsWith('#')) return escapeText(collapse(plainText(node)));
      const words = text().trim() || escapeText(node.attrs.visual ?? node.attrs.href);
      return `[${words}](${node.attrs.href})`;
    }
    case 'xref':
      return xref(w, node);
    // Leftovers of the reStructuredText the book was converted from, which
    // Runestone shows as their text: a footnote's number (its note is
    // commented out), a title, a literal word
    case 'footnote_reference':
    case 'title_reference':
    case 'literal':
      return text();
    case 'var':
      return '\\_\\_\\_\\_\\_';
    default:
      throw new Error(`${w.chapter.name}: <${node.name}> inside text`);
  }
}

// A paragraph's text, its spaces tidied and no line break at its end
const line = (text: string) =>
  safeStart(
    text
      .replace(/ {2,}/g, ' ')
      .trim()
      .replace(/(?<!\\)\\$/, '')
      .trim(),
  );

const INLINE = new Set([
  'c',
  'm',
  'math',
  'term',
  'em',
  'q',
  'url',
  'xref',
  'footnote_reference',
  'title_reference',
  'literal',
  'var',
]);

// Text and blocks mixed, as a paragraph or a list item holds them: each run
// of text is a paragraph, and a list or picture inside it a block of its own
function mixed(w: Writer, nodes: Node[], level: number): string[] {
  const blocks: string[] = [];
  let run: Node[] = [];
  const flush = () => {
    const text = line(inline(w, run));
    if (text) blocks.push(text);
    run = [];
  };
  for (const node of nodes) {
    if (isEl(node) && !INLINE.has(node.name)) {
      flush();
      blocks.push(...block(w, node, level));
    } else {
      run.push(node);
    }
  }
  flush();
  return blocks;
}

function list(w: Writer, el: El): string {
  const ordered = el.name === 'ol';
  // Markdown numbers its lists; one numbered with letters keeps them as
  // its items' first words, as the choices of a question do
  const letters = ordered && el.attrs.marker === 'a';
  return elements(el, 'li')
    .map((li, i) => {
      const marker = letters ? `- ${String.fromCharCode(97 + i)}.` : ordered ? `${i + 1}.` : '-';
      const pad = ' '.repeat(letters ? 2 : marker.length + 1);
      const title = child(li, 'title');
      const parts = mixed(
        w,
        li.children.filter((node) => !isEl(node) || node.name !== 'title'),
        0,
      );
      // A definition: its term in bold, then what it means
      if (title) parts.unshift(`**${inline(w, title.children).trim()}**`);
      return parts
        .join('\n\n')
        .split('\n')
        .map((text, j) => (j === 0 ? `${marker} ${text}` : text ? pad + text : ''))
        .join('\n');
    })
    .join('\n');
}

// A picture of the book, copied under the chapter's folder and named after
// the source's file, with `-2` after it when the chapter already has a
// picture of that id (the same picture shown again, or another of the same
// name). Its caption is the title, its alt text its own description or
// else the caption's words
function picture(w: Writer, el: El, title: string, words = title): string {
  const source = el.attrs.source;
  const dir = `${PICTURES}/${w.chapter.name}`;
  const ext = path.posix.extname(source);
  const base = path.posix.basename(source, ext);
  const taken = new Set([...w.files.keys()].map((f) => pictureId(f)));
  let file = `${dir}/${base}${ext}`;
  for (let n = 2; taken.has(pictureId(file)); n++) file = `${dir}/${base}-${n}${ext}`;
  w.files.set(file, source);
  // `image`, the alt text of many pictures, says nothing the caption doesn't
  const own = el.attrs.alt === 'image' ? undefined : el.attrs.alt;
  const description = own ?? plainText(child(el, 'description') ?? '').trim();
  const alt = collapse(description || words || 'Figure')
    .trim()
    .replace(/[[\]\\]/g, '\\$&');
  return `![${alt}](${file}${title ? ` "${title.replace(/["\\]/g, '\\$&')}"` : ''})`;
}

// A caption as plain words: the reader shows a picture's caption as text,
// so math reads as its LaTeX without the dollars
function captionText(el: El | undefined): string {
  return el ? collapse(plainText(el)).trim() : '';
}

function heading(w: Writer, level: number, words: string, division?: El): string {
  w.headings.push(division);
  return `${'#'.repeat(Math.min(level, 6))} ${words}`;
}

// A question of a self check: its words, then its choices or its blank,
// and the answer in a note
function exercise(w: Writer, el: El, level: number): string[] {
  const label = el.attrs.label;
  const number = w.numbers.number.get(el)!;
  // A question written as a definition list (its words as the term) reads
  // as its paragraphs
  const statement = elements(child(el, 'statement')).flatMap((node) =>
    node.name === 'dl'
      ? elements(node, 'li').flatMap((li) =>
          li.children.map((item) =>
            isEl(item) && item.name === 'title' ? { ...item, name: 'p' } : item,
          ),
        )
      : [node],
  );
  const blocks = mixed(w, statement, level);
  blocks[0] = `**${number}.** ${blocks[0]}`;
  for (const node of elements(el)) {
    if (node.name === 'program') blocks.push(...block(w, node, level));
  }
  const choices = child(el, 'choices');
  if (choices) {
    const options = elements(choices, 'choice');
    const letter = (i: number) => String.fromCharCode(65 + i);
    const words = (choice: El) =>
      elements(child(choice, 'statement'))
        .flatMap((node) => block(w, node, level))
        .join(' ');
    blocks.push(options.map((choice, i) => `- ${letter(i)}. ${words(choice)}`).join('\n'));
    const right = options.flatMap((choice, i) =>
      choice.attrs.correct === 'yes' ? [letter(i)] : [],
    );
    if (!right.length) throw new Error(`${label}: no right choice`);
    const feedback = options.map((choice, i) => {
      const said = elements(child(choice, 'feedback'))
        .flatMap((node) => block(w, node, level))
        .join(' ');
      return `> - ${letter(i)}. ${said}`;
    });
    blocks.push(
      [
        '> [!NOTE] Answer',
        `> ${right.length > 1 ? 'The right answers' : 'The right answer'}: ${right.join(', ')}.`,
        '>',
        ...feedback,
      ].join('\n'),
    );
  }
  const setup = child(el, 'setup');
  if (setup) {
    // The first condition is the right answer, the others what is said to
    // other answers
    const said = elements(child(setup, 'var'), 'condition').map((condition) => {
      const pattern = condition.attrs.string;
      const answer =
        condition.attrs.number !== undefined
          ? inlineCode(condition.attrs.number)
          : PATTERNS[pattern];
      if (!answer) throw new Error(`${label}: a pattern the converter doesn't know: ${pattern}`);
      const feedback = elements(child(condition, 'feedback'))
        .flatMap((node) => block(w, node, level))
        .join(' ');
      return `> ${answer}: ${feedback}`;
    });
    blocks.push(['> [!NOTE] Answer', said.join('\n>\n')].join('\n'));
  }
  return blocks;
}

function block(w: Writer, el: El, level: number): string[] {
  switch (el.name) {
    case 'title':
    case 'sage':
    case 'raw':
    case 'idx':
      // The title is the heading; the empty Sage cell and the sorting
      // animations, drawn by Runestone's scripts, are left out
      return [];
    case 'p':
      return mixed(w, el.children, level);
    case 'dl': {
      // reStructuredText's `::` before a block, left as a definition list
      // whose term is `::`: only the block it introduces
      const items = elements(el, 'li');
      if (items.length === 1 && titleText(items[0]) === '::') {
        return mixed(
          w,
          items[0].children.filter((node) => !isEl(node) || node.name !== 'title'),
          level,
        );
      }
      return [list(w, el)];
    }
    case 'ul':
    case 'ol':
      return [list(w, el)];
    case 'pre':
    case 'doctest_block':
      return [fenced('text', codeText(plainText(el)))];
    case 'program':
      return [fenced('python', codeText(plainText(child(el, 'input') ?? el)))];
    case 'datafile':
      return [
        fenced('text', codeText(plainText(child(el, 'pre'))), `title="${el.attrs.filename}"`),
      ];
    case 'me':
    case 'math_block':
      return [displayMath(plainText(el))];
    case 'image':
      return [picture(w, el, '')];
    case 'video':
      return [`[Video on YouTube](https://www.youtube.com/watch?v=${el.attrs.youtube})`];
    case 'figure': {
      const caption = captionText(child(el, 'caption'));
      const words = `Figure ${w.numbers.number.get(el)}.${caption ? ` ${caption}` : ''}`;
      const shown = picture(w, child(el, 'image'), words, caption);
      w.figures.set(el, pictureId(/\]\(([^ )]+)/.exec(shown)![1]));
      return [shown];
    }
    case 'listing': {
      const caption = captionText(child(el, 'caption'));
      const words = `Listing ${w.numbers.number.get(el)}.${caption ? ` ${caption}` : ''}`;
      if (words.includes('"')) throw new Error(`${id(el)}: a quote in the listing's title`);
      const code = child(el, 'program') ?? child(el, 'pre');
      const language = code.name === 'program' ? 'python' : 'text';
      const text = codeText(
        plainText(code.name === 'program' ? (child(code, 'input') ?? code) : code),
      );
      return [fenced(language, text, `title="${words}"`)];
    }
    case 'table': {
      const tabular = child(el, 'tabular');
      const title = child(tabular, 'title');
      // Its title as the figures' captions are, plain words
      const words = `**Table ${w.numbers.number.get(el)}.**${title ? ` ${escapeText(captionText(title))}` : ''}`;
      // A `|` splits a table's cell even inside code, so every one is
      // escaped there, and a line break is the `<br>` a cell takes
      const rows = elements(tabular, 'row').map((row) =>
        elements(row, 'cell').map((cell) =>
          line(inline(w, cell.children))
            .replace(/\\\n/g, '<br>')
            .replace(/\n/g, ' ')
            .replace(/(?<!\\)\|/g, '\\|'),
        ),
      );
      const width = Math.max(...rows.map((row) => row.length));
      const cells = (row: string[]) =>
        `| ${[...row, ...Array(width - row.length).fill('')].join(' | ')} |`;
      const header = elements(tabular, 'row')[0]?.attrs.header === 'yes' ? rows.shift()! : [];
      return [words, [cells(header), `|${' --- |'.repeat(width)}`, ...rows.map(cells)].join('\n')];
    }
    case 'paragraphs':
    case 'section':
    case 'subsection':
    case 'subsubsection':
    case 'exercises':
    case 'acknowledgement':
      return division(w, el, level + 1);
    case 'exercise':
      return exercise(w, el, level);
    default:
      throw new Error(`${w.chapter.name}: <${el.name}> the converter doesn't know`);
  }
}

// A division: its heading, numbered as online, then what it holds
function division(w: Writer, el: El, level: number): string[] {
  const number = w.numbers.number.get(el);
  let words =
    el.name === 'acknowledgement'
      ? 'Acknowledgements'
      : inline(w, child(el, 'title')?.children ?? []).trim();
  if (el.name === 'exercises' && !words) words = 'Exercises';
  const blocks = [heading(w, level, number ? `${number} ${words}` : words, el)];
  for (const node of el.children) {
    if (isEl(node)) blocks.push(...block(w, node, level));
    // The acknowledgement ends on its authors' names, written as text
    else if (node.trim() && el.name === 'acknowledgement') {
      blocks.push(
        ...node
          .split('\n')
          .map((name) => line(escapeText(name)))
          .filter(Boolean),
      );
    }
  }
  return blocks;
}

// ------------------------------------------------------------------ book

const parse = (text: string) =>
  unified().use(remarkParse).use(remarkGfm).use(remarkMath).parse(text) as Root;

// Every heading of a chapter in order, with its id, made as the reader and
// `checkBooks` make them
function headingIds(text: string): { id: string; text: string }[] {
  const slugger = new GithubSlugger();
  return parse(text)
    .children.filter((node): node is Heading => node.type === 'heading')
    .map((node) => ({ id: slugger.slug(headingText(node)), text: headingText(node) }));
}

// The text, code and math left out: fenced blocks and inline code
const prose = (text: string) =>
  text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '')
    .replace(/\$\$[\s\S]*?\$\$/g, '');

// A chapter with its dashes rewritten; refuses an edit that doesn't find
// its text exactly once, and a dash left in the prose but those that join
// two words and stay
function withoutDashes(chapter: string, text: string): string {
  let out = text;
  for (const [from, to] of DASHES.edits[chapter] ?? []) {
    const found = out.split(from).length - 1;
    if (found !== 1) throw new Error(`${chapter}: "${from}" is there ${found} times, not once`);
    out = out.replace(from, () => to);
  }
  let left = prose(out);
  for (const kept of DASHES.keep) left = left.split(kept).join('');
  // A range of numbers keeps its dash: lines 7–8
  left = left.replace(/\d–\d/g, '');
  // A table's line under its header is the only place `--` stays
  const rows = left.split('\n').filter((l) => !/^\|[\s|:-]+\|$/.test(l.trim()));
  const dashes = rows.join('\n').match(/.{0,40}(—|–|--).{0,40}/g);
  if (dashes) throw new Error(`${chapter}: dashes left:\n${dashes.join('\n')}`);
  return out;
}

const LICENCE = `# Problem Solving with Algorithms and Data Structures using Python

Problem Solving with Algorithms and Data Structures using Python: The
Interactive Edition, by Bradley N. Miller, David L. Ranum and Roman
Yasinovskyy.
Online: ${ONLINE}/

From the book's colophon: "The paper version of this book is available
through Franklin Beedle & Associates. We are greatful to them for their
vision in allowing us to publish an interactive edition online for free."
Copyright 2023 Franklin Beedle & Associates. The online version of this
work is made available under the Creative Commons Attribution, Share Alike,
Non-Commercial license.

CyberStars publishes it as web pages, one per chapter, converted from the
book's PreTeXt source (https://github.com/${REPO}, commit ${COMMIT}).
What changed: the programs are not runnable here, the sorting animations
are left out, the answers of the self-check questions are shown under each
question, and each dash is written with a comma, a full stop or brackets.

## Licence

This work is licensed under the Creative Commons
Attribution-NonCommercial-ShareAlike 4.0 International License
(CC BY-NC-SA 4.0), and so is this web version of it.

Full license text: https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode
`;

async function main() {
  const root = await load('main.ptx');
  const bookEl = child(root, 'book');
  const front = child(bookEl, 'frontmatter');
  const preface = child(front, 'preface');
  const acknowledgement = child(front, 'acknowledgement');

  const chapters: Chapter[] = [
    {
      el: { name: 'preface', attrs: {}, children: [...preface.children, acknowledgement] },
      name: 'preface',
      title: titleText(preface),
      page: `${id(preface)}.html`,
    },
  ];
  elements(bookEl, 'chapter').forEach((el, i) => {
    const title = titleText(el);
    // PreTeXt names a chapter's page after its id, or its place in the book
    // (the title page, the front matter and the preface come before)
    chapters.push({
      el,
      number: String(i + 1),
      name: slugOf(title),
      title,
      page: `${id(el) ?? `pythonds-${i + 4}`}.html`,
    });
  });
  const numbers = numberBook(chapters);

  const texts = new Map<string, string>();
  const files = new Map<string, string>();
  const ids = new Map<El, string>();
  const figures = new Map<El, string>();
  const drafts = chapters.map((chapter) => {
    const w: Writer = {
      chapter,
      numbers,
      headings: [],
      files: new Map(),
      figures,
    };
    const blocks = [
      heading(
        w,
        1,
        chapter.number ? `${chapter.number} ${chapter.title}` : chapter.title,
        chapter.el,
      ),
    ];
    for (const node of elements(chapter.el)) blocks.push(...block(w, node, 1));
    const text = `${blocks.join('\n\n')}\n`;
    const found = headingIds(text);
    if (found.length !== w.headings.length) {
      throw new Error(`${chapter.name}: ${found.length} headings, ${w.headings.length} written`);
    }
    w.headings.forEach((el, i) => el && ids.set(el, found[i].id));
    for (const [file, source] of w.files) files.set(file, source);
    return { chapter, text };
  });

  // Each reference leads to its target: a figure to its picture, a listing
  // or a table to the heading of the division it sits in
  for (const { chapter, text } of drafts) {
    const resolved = text.replace(/\(XREF:([^)]+)\)/g, (_match, key: string) => {
      const target = numbers.targets.get(key)!;
      const anchor =
        target.el.name === 'figure'
          ? figures.get(target.el)
          : target.division && ids.get(target.division);
      const file = target.chapter === chapter.name ? '' : `${target.chapter}.md`;
      return `(${file}${anchor ? `#${anchor}` : ''})`;
    });
    texts.set(chapter.name, withoutDashes(chapter.name, resolved));
  }

  const lessons: BookLessonLink[] = LESSON_LINKS.map(([lesson, number, section]) => {
    const chapter = chapters.find((c) => c.number === String(number))!;
    const heading = headingIds(texts.get(chapter.name)!).find(
      (h) => h.text.replace(/^[\d.]+ /, '') === section,
    );
    if (!heading) throw new Error(`${lesson}: chapter ${number} has no section "${section}"`);
    return { lesson, chapter: chapter.name, section: heading.id };
  });

  const book: Book = {
    title: titleText(bookEl),
    authors: ['Bradley N. Miller', 'David L. Ranum', 'Roman Yasinovskyy'],
    edition: '3',
    publisher: 'Franklin, Beedle & Associates',
    course: 'trees-graphs',
    licence: {
      name: 'CC BY-NC-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    source: {
      url: `https://github.com/${REPO}/tree/${COMMIT}/pretext`,
      version: COMMIT.slice(0, 10),
    },
    changes:
      'converted to web pages; the programs are not runnable here, the sorting animations are left out, the self-check answers are shown under each question, and each dash is written with a comma, a full stop or brackets',
    math: true,
    chapters: chapters.map(
      (chapter): BookChapter => ({
        name: chapter.name,
        title: chapter.title,
        ...(chapter.number ? { number: chapter.number } : {}),
        original: `${ONLINE}/${chapter.page}`,
      }),
    ),
    lessons,
  };

  const pictures = new Map<string, Buffer>();
  for (const [file, source] of files) {
    pictures.set(file, await download(`${RAW}/assets/${source}`));
  }

  clearBook(OUT);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
  for (const chapter of chapters) {
    fs.writeFileSync(path.join(OUT, `${chapter.name}.md`), texts.get(chapter.name)!);
  }
  for (const [file, content] of pictures) {
    fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
    fs.writeFileSync(path.join(OUT, file), content);
  }
  console.log(
    `books/${BOOK_NAME}: ${chapters.length} chapters, ${pictures.size} pictures, ${lessons.length} lesson links`,
  );
}

await main();
