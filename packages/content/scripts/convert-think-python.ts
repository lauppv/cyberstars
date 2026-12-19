// Converts Think Python, 3rd edition, by Allen B. Downey, into a book of
// books/think-python/ (#826). Run it again whenever the book changes:
//
//   npm run books:think-python -w @cyberstars/content
//
// It reads the notebooks of the built site (`_sources/chapNN.ipynb` on the
// gh-pages branch, which hold the outputs and the diagrams) at a pinned
// commit and writes one Markdown chapter each, with its pictures, so a
// chapter shows what the online book shows: cells tagged `remove-cell` go,
// `remove-input` keeps only the output and `remove-output` only the code.
// The text is not edited. Only the notebook markup becomes the book format
// (CLAUDE.md, Books): MyST labels go and the links to them lead to their
// section, tracebacks lose their colour codes, pictures become files. The
// one change to the text: each double dash is written with a comma or a
// full stop, rarely brackets, as think-python-dashes.json says.
// Running it again at the same commit changes no file.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { headingText } from '../books.js';

const REPO = 'AllenDowney/ThinkPython';
// gh-pages: the built site, its notebooks with their outputs
const SITE_COMMIT = 'd006fa23180dd1a224a7f351c22a936b35b48d45';
// v3: the two pictures chapter 4's exercises show from the repo
const V3_COMMIT = '685577f433c5e2dc4d486d11c96fcb9f6c80d5b7';
const ONLINE = 'https://allendowney.github.io/ThinkPython';
const CHAPTERS = 20; // chap00 (the Preface) to chap19
const PICTURES = 'pictures';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'think-python');
// Each chapter's double dashes, rewritten by meaning: the text holding one
// (once in the chapter) and the same text with a comma or a full stop
const DASHES = JSON.parse(
  fs.readFileSync(path.join(HERE, 'think-python-dashes.json'), 'utf8'),
) as Record<string, [from: string, to: string][]>;

// Each lesson that shows "Read more in the book": the lesson, the chapter's
// number and the heading of the section that explains the same idea, as its
// text reads (code without its backticks)
const LESSON_LINKS: [lesson: string, chapter: number, section: string][] = [
  ['print', 2, 'The print function'],
  ['variables-str', 2, 'Variables'],
  ['variables-int', 2, 'Variables'],
  ['comment', 2, 'Comments'],
  ['import', 2, 'The import statement'],
  ['math-module', 2, 'The import statement'],
  ['operators', 1, 'Arithmetic operators'],
  ['functions', 3, 'Defining new functions'],
  ['for', 3, 'Repetition'],
  ['scope', 3, 'Variables and parameters are local'],
  ['keyword-args', 4, 'Encapsulation and generalization'],
  ['booleans', 5, 'Boolean Expressions'],
  ['if-else', 5, 'The else clause'],
  ['if-elif-else', 5, 'Chained conditionals'],
  ['input', 5, 'Keyboard input'],
  ['recursion-intro', 5, 'Recursion'],
  ['return', 6, 'Some functions have return values'],
  ['problem-decomposition', 6, 'Incremental development'],
  ['recursion-practice', 6, 'Recursion with return values'],
  ['read-file', 7, 'Reading the word list'],
  ['read-lines', 7, 'Reading the word list'],
  ['pattern-counter', 7, 'Looping and counting'],
  ['linear-search', 7, 'Search'],
  ['slicing-steps', 8, 'String slices'],
  ['strings-methods', 8, 'String methods'],
  ['write-file', 8, 'Writing files'],
  ['break-continue', 8, 'Writing files'],
  ['lists', 9, 'A list is a sequence'],
  ['lists-for', 9, 'Looping through a list'],
  ['split-join', 9, 'Lists and strings'],
  ['dictionaries', 10, 'A dictionary is a mapping'],
  ['frequency-dict', 10, 'A collection of counters'],
  ['dictionaries-loop', 10, 'Looping and dictionaries'],
  ['nested-data', 10, 'Lists and dictionaries'],
  ['pattern-accumulator', 10, 'Accumulating a list'],
  ['tuples', 11, 'Tuples are like lists'],
  ['multiple-return', 11, 'Tuples as return values'],
  ['args', 11, 'Argument packing'],
  ['enumerate', 11, 'Zip'],
  ['zip', 11, 'Zip'],
  ['sorted-key', 11, 'Comparing and Sorting'],
  ['default-params', 12, 'Optional parameters'],
  ['random-module', 12, 'Random numbers'],
  ['print-f', 13, 'f-strings'],
  ['classes-objects', 14, 'Programmer-defined types'],
  ['methods', 15, 'Defining methods'],
  ['str-method', 15, 'The __str__ method'],
  ['init', 15, 'The init method'],
  ['class-attributes', 17, 'Card attributes'],
  ['comparing-objects', 17, 'Comparing cards'],
  ['inheritance', 17, 'Parents and children'],
  ['overriding', 17, 'Specialization'],
  ['sets', 18, 'Sets'],
  ['collections-module', 18, 'Counters'],
  ['list-comprehension', 18, 'List comprehensions'],
  ['generator-expressions', 18, 'any and all'],
  ['kwargs', 18, 'Packing keyword arguments'],
];

interface Output {
  output_type: 'stream' | 'execute_result' | 'display_data' | 'error';
  name?: string;
  text?: string | string[];
  data?: Record<string, string | string[]>;
  traceback?: string[];
}

interface Cell {
  cell_type: 'markdown' | 'code' | 'raw';
  source: string | string[];
  metadata?: { tags?: string[] };
  outputs?: Output[];
}

const joined = (text: string | string[] | undefined) =>
  Array.isArray(text) ? text.join('') : (text ?? '');

// The colour codes a traceback carries
// eslint-disable-next-line no-control-regex
const ANSI = /\u001b\[[0-9;]*[A-Za-z]/g;

// A MyST label, `(section_x)=`, on its own line before the heading it names
const LABEL = /^\(([A-Za-z_][\w-]*)\)=[ \t]*$/gm;
// A link to a label: `[text](section_x)`, the text possibly empty
const REF = /\[([^\]]*)\]\(([A-Za-z_][\w-]*)\)/g;
// Where a label stood, until its heading's id is known
const LABEL_MARK = 'THINK-PYTHON-LABEL-';
// A picture of the repo that chapter 4 shows
const REPO_PICTURE = new RegExp(
  `!\\[([^\\]]*)\\]\\(https://github\\.com/${REPO}/raw/v3/([\\w.-]+)\\)`,
  'g',
);

// A fence longer than any run of backticks in the code
function fenced(language: string, text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}${language}\n${text.replace(/\n+$/, '')}\n${fence}`;
}

async function download(url: string): Promise<Buffer> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
  return Buffer.from(await response.arrayBuffer());
}

interface Draft {
  number: number;
  name: string;
  title: string;
  text: string;
  // Picture files to write, by their path in the book
  pictures: Map<string, Buffer | string>;
  labels: string[];
}

// A notebook's visible cells as Markdown, with its pictures; labels are
// left as marks and links to them as they are, for `resolveLabels`
async function draftChapter(number: number, cells: Cell[]): Promise<Draft> {
  const blocks: string[] = [];
  const pictures = new Map<string, Buffer | string>();
  const labels: string[] = [];
  let title: string | undefined;
  const picture = (extension: string, content: Buffer | string, alt: string) => {
    const file = `${PICTURES}/chap${String(number).padStart(2, '0')}-${pictures.size + 1}${extension}`;
    pictures.set(file, content);
    blocks.push(`![${alt}](${file})`);
  };

  for (const cell of cells) {
    const tags = cell.metadata?.tags ?? [];
    if (tags.includes('remove-cell')) continue;
    const source = joined(cell.source);
    if (cell.cell_type === 'markdown') {
      let text = source.replace(LABEL, (_line, label: string) => {
        labels.push(label);
        // A paragraph of its own, even right under a line of text
        return `\n${LABEL_MARK}${label}\n`;
      });
      // A formula on lines of its own: `$$` alone on the lines around it, as
      // the reader's parser wants a block of math, where MyST takes
      // `$$\begin{aligned}` ... `\end{aligned}$$` too
      text = text.replace(
        /^\$\$([\s\S]+?)\$\$[ \t]*$/gm,
        (_block, formula: string) => `$$\n${formula.trim()}\n$$`,
      );
      const shown: [string, string][] = [];
      text = text.replace(REPO_PICTURE, (_match, alt: string, file: string) => {
        shown.push([file, alt]);
        return `![${alt}](${PICTURES}/${file})`;
      });
      for (const [file] of shown) {
        pictures.set(
          `${PICTURES}/${file}`,
          await download(`https://raw.githubusercontent.com/${REPO}/${V3_COMMIT}/${file}`),
        );
      }
      title ??= /^# (.+)$/m.exec(text)?.[1].trim();
      blocks.push(text.trim());
      continue;
    }
    if (cell.cell_type !== 'code') continue;
    // An exercise's cell with its code taken out shows nothing online, not
    // even the output of the solution it kept
    if (!source.trim()) continue;
    // Blank lines around the code don't show online (Pygments drops them)
    const code = source.replace(/^\n+/, '');
    if (!tags.includes('remove-input')) blocks.push(fenced('python', code));
    if (tags.includes('remove-output')) continue;
    // Streams of one kind that follow each other are one box online
    let stream: { name: string; text: string } | undefined;
    const flush = () => {
      if (stream) blocks.push(fenced('text', stream.text));
      stream = undefined;
    };
    for (const output of cell.outputs ?? []) {
      if (output.output_type === 'stream') {
        const name = output.name ?? 'stdout';
        if (stream && stream.name !== name) flush();
        stream = { name, text: (stream?.text ?? '') + joined(output.text) };
        continue;
      }
      flush();
      const data = output.data ?? {};
      if (output.output_type === 'error') {
        blocks.push(fenced('text', (output.traceback ?? []).join('\n').replace(ANSI, '')));
      } else if (data['image/png']) {
        picture('.png', Buffer.from(joined(data['image/png']), 'base64'), 'Diagram');
      } else if (data['text/html'] && joined(data['text/html']).includes('<svg')) {
        // A file needs the namespace a drawing inside a page does without
        const svg = joined(data['text/html'])
          .trim()
          .replace(/^<svg(?![^>]*\bxmlns=)/, '<svg xmlns="http://www.w3.org/2000/svg"');
        picture('.svg', `${svg}\n`, 'Drawing');
      } else if (data['text/plain']) {
        blocks.push(fenced('text', joined(data['text/plain'])));
      } else {
        throw new Error(`chapter ${number}: an output of no kind it knows`);
      }
    }
    flush();
  }
  if (!title) throw new Error(`chapter ${number}: no title`);
  const name = new GithubSlugger().slug(title);
  return { number, name, title, text: `${blocks.join('\n\n')}\n`, pictures, labels };
}

const parse = (text: string) =>
  unified().use(remarkParse).use(remarkGfm).use(remarkMath).parse(text) as Root;

// Every heading of a chapter in order, with its id, made as the reader and
// `checkBooks` make them
function headingsOf(tree: Root): { node: Heading; id: string; text: string }[] {
  const slugger = new GithubSlugger();
  return tree.children
    .filter((node): node is Heading => node.type === 'heading')
    .map((node) => ({ node, id: slugger.slug(headingText(node)), text: headingText(node) }));
}

interface Target {
  chapter: string;
  // Empty for a label on the chapter's title
  id: string;
  text: string;
}

// Each label's heading: the one after its mark
function findLabels(draft: Draft): Map<string, Target> {
  const tree = parse(draft.text);
  const headings = headingsOf(tree);
  const found = new Map<string, Target>();
  tree.children.forEach((node, i) => {
    if (node.type !== 'paragraph') return;
    const mark = headingText(node).trim();
    if (!mark.startsWith(LABEL_MARK)) return;
    const next = tree.children[i + 1];
    const heading = headings.find((h) => h.node === next);
    if (!heading) throw new Error(`${mark}: no heading after it`);
    found.set(mark.slice(LABEL_MARK.length), {
      chapter: draft.name,
      id: heading.node.depth === 1 ? '' : heading.id,
      text: heading.text,
    });
  });
  for (const label of draft.labels) {
    if (!found.has(label)) throw new Error(`chapter ${draft.number}: label ${label} not found`);
  }
  return found;
}

// The marks go and each link to a label leads to its section, or its
// chapter, with the section's title when the link has no text, as online
function resolveLabels(draft: Draft, labels: Map<string, Target>): string {
  return draft.text
    .replace(new RegExp(`^${LABEL_MARK}[\\w-]+\\n\\n`, 'gm'), '')
    .replace(REF, (match, text: string, label: string) => {
      const target = labels.get(label);
      if (!target) return match;
      const file = target.chapter === draft.name ? '' : `${target.chapter}.md`;
      const hash = target.id ? `#${target.id}` : '';
      return `[${text || target.text}](${file + hash || `${target.chapter}.md`})`;
    });
}

// The text, code left out: fenced blocks and inline code
const prose = (text: string) => text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

// A chapter with its double dashes rewritten; refuses an edit that doesn't
// find its text exactly once, and a dash left in the prose (a table's
// `| --- |` row is no dash)
function withoutDashes(chapter: string, text: string): string {
  let out = text;
  for (const [from, to] of DASHES[chapter] ?? []) {
    const found = out.split(from).length - 1;
    if (found !== 1) throw new Error(`${chapter}: "${from}" is there ${found} times, not once`);
    out = out.replace(from, () => to);
  }
  const left = prose(out)
    .split('\n')
    .filter((line) => line.includes('--') && !/^\|[\s|:-]+\|$/.test(line.trim()));
  if (left.length) throw new Error(`${chapter}: a double dash is left: ${left[0]}`);
  return out;
}

function lessonLinks(drafts: Draft[], texts: Map<string, string>): BookLessonLink[] {
  return LESSON_LINKS.map(([lesson, number, section]) => {
    const draft = drafts.find((d) => d.number === number)!;
    const heading = headingsOf(parse(texts.get(draft.name)!)).find((h) => h.text === section);
    if (!heading) throw new Error(`${lesson}: chapter ${number} has no section "${section}"`);
    return { lesson, chapter: draft.name, section: heading.id };
  });
}

const LICENCE = `# Think Python, 3rd edition

Think Python: 3rd Edition, by Allen B. Downey.
Copyright 2024 Allen B. Downey.
Online: ${ONLINE}/

CyberStars publishes it as web pages, one per chapter, converted from the
notebooks of the online book (https://github.com/${REPO}, commit
${SITE_COMMIT}). The one change to the text: each double dash is written
with a comma or a full stop, rarely brackets.

## The text

The text is licensed under the Creative Commons
Attribution-NonCommercial-ShareAlike 4.0 International License
(CC BY-NC-SA 4.0), and so is this web version of it.

Full license text: https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode

## The code

The code is licensed under the MIT License:

Copyright (c) 2024 Allen B. Downey

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;

async function main() {
  const drafts: Draft[] = [];
  for (let number = 0; number < CHAPTERS; number++) {
    const file = `chap${String(number).padStart(2, '0')}.ipynb`;
    const url = `https://raw.githubusercontent.com/${REPO}/${SITE_COMMIT}/_sources/${file}`;
    const notebook = JSON.parse((await download(url)).toString('utf8')) as { cells: Cell[] };
    drafts.push(await draftChapter(number, notebook.cells));
  }
  const labels = new Map<string, Target>();
  for (const draft of drafts) {
    for (const [label, target] of findLabels(draft)) labels.set(label, target);
  }
  const texts = new Map(
    drafts.map((draft) => [draft.name, withoutDashes(draft.name, resolveLabels(draft, labels))]),
  );

  const chapters: BookChapter[] = drafts.map((draft) => ({
    name: draft.name,
    title: draft.title,
    // The preface is chap00, unnumbered
    ...(draft.number ? { number: String(draft.number) } : {}),
    original: `${ONLINE}/chap${String(draft.number).padStart(2, '0')}.html`,
  }));
  const book: Book = {
    title: 'Think Python',
    authors: ['Allen B. Downey'],
    edition: '3',
    course: 'python',
    licence: {
      name: 'CC BY-NC-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    codeLicence: { name: 'MIT License', url: 'https://mit-license.org/' },
    source: {
      url: `https://github.com/${REPO}/tree/${SITE_COMMIT}`,
      version: SITE_COMMIT.slice(0, 10),
    },
    changes: 'converted to web pages; each double dash written with a comma or a full stop',
    math: true,
    chapters,
    lessons: lessonLinks(drafts, texts),
  };

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
  for (const draft of drafts) {
    fs.writeFileSync(path.join(OUT, `${draft.name}.md`), texts.get(draft.name)!);
    for (const [file, content] of draft.pictures) fs.writeFileSync(path.join(OUT, file), content);
  }
  console.log(`books/think-python: ${drafts.length} chapters, ${book.lessons.length} lesson links`);
}

await main();
