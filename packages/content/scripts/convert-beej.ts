// Converts two of Beej's guides by Brian "Beej Jorgensen" Hall into books
// of books/ (#830): Beej's Guide to C Programming (books/beej-c/) and
// Beej's Guide to Interprocess Communication (books/beej-ipc/). Run it
// again whenever a guide changes:
//
//   npm run books:beej -w @cyberstars/content
//
// It reads each guide's Markdown (`src/<guide>_part_*.md`) at a pinned
// commit and writes one chapter per file. The guides are CC BY-NC-ND 3.0:
// the text stays exactly as it is, only its format changes, so the result
// reads as the online guide does. Beej's own markup goes the way his build
// does it online: index marks and hyphenation hints leave nothing, a link
// macro becomes a link plus a footnote with its address, HTML comments go.
// Pandoc then reads it as online (pandoc-book.ts), and the converter only
// numbers the chapters and their sections as online, writes the code
// blocks, tables and pictures in the book format and points the links
// inside the guide at our chapters. Running it again at the same commit
// changes no file.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import {
  codeBlock,
  downloadRepo,
  dropPieces,
  eachNode,
  headingIds,
  listRepo,
  mapLists,
  numberHeadings,
  numbered,
  plain,
  readDoc,
  writeChapters,
  type LinkTarget,
  type Node,
} from './pandoc-book.js';
import { clearBook } from './bookConvert.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOOKS = path.join(HERE, '..', 'books');
const PICTURES = 'pictures';

interface Guide {
  // The folder under books/
  folder: string;
  // Beej's id for it, the start of its files' names and of its address
  id: string;
  repo: string;
  commit: string;
  title: string;
  version: string;
  // Pictures of the source folder, by the name the text gives them, and the
  // file the web pages show in their place
  pictures: Record<string, string>;
  // Each lesson that shows "Read more in the book": the lesson, the
  // chapter's online name and the title of its section, as it reads
  // (without its number), or none for the whole chapter
  lessons: [lesson: string, chapter: string, section?: string][];
  // The date of its version, as its Makefile has it
  dated: string;
}

const AUTHOR = 'Brian “Beej Jorgensen” Hall';

const BGC: Guide = {
  folder: 'beej-c',
  id: 'bgc',
  repo: 'beejjorgensen/bgc',
  commit: '388654e4e2a660008087fc84bb8bf8dda4e71b5b',
  title: "Beej's Guide to C Programming",
  version: '1.1.0',
  pictures: {},
  lessons: [
    ['print', 'hello-world', 'Hello, World!'],
    ['comment', 'hello-world', 'Hello, World!'],
    ['variables-int', 'variables-and-statements', 'Variable Types'],
    ['variables-float', 'variables-and-statements', 'Variable Types'],
    ['operators', 'variables-and-statements', 'Arithmetic'],
    ['ternary', 'variables-and-statements', 'Ternary Operator'],
    ['booleans', 'variables-and-statements', 'Boolean Operators'],
    ['if-else', 'variables-and-statements', 'The if-else statement'],
    ['if-else-if', 'variables-and-statements', 'The if-else statement'],
    ['while', 'variables-and-statements', 'The while statement'],
    ['do-while', 'variables-and-statements', 'The do-while statement'],
    ['for', 'variables-and-statements', 'The for statement'],
    ['functions', 'functions'],
    ['pointers', 'pointers', 'Memory and Variables'],
    ['pointers-functions', 'pointers', 'Passing Pointers as Arguments'],
    ['arrays', 'arrays', 'Easy Example'],
    ['arrays-for', 'arrays', 'Easy Example'],
    ['arrays-2d', 'arrays', 'Multidimensional Arrays'],
    ['strings', 'strings'],
    ['strings-functions', 'strings', 'Getting String Length'],
    ['structs', 'structs', 'Declaring a Struct'],
    ['structs-pointers', 'structs', 'The Arrow Operator'],
    ['file-io', 'file-inputoutput'],
    ['read-until-end', 'file-inputoutput', 'End of File: EOF'],
    ['input', 'file-inputoutput', 'Formatted Input'],
    ['typedef', 'typedef-making-new-types'],
    ['pointers-arrays', 'pointers2', 'Array/Pointer Equivalence'],
    ['qsort', 'pointers2', 'void Pointers'],
    ['malloc-free', 'manual-memory-allocation', 'Allocating and Deallocating, malloc() and free()'],
    ['realloc', 'manual-memory-allocation', 'Changing Allocated Size with realloc()'],
    ['char-codes', 'types-ii-way-more-types', 'Character Types'],
    ['text-to-number', 'types-iii-conversions', 'String to Numeric Value'],
    ['static-scope', 'types-iv-qualifiers-and-specifiers', 'static'],
    ['environment', 'the-outside-environment', 'Environment Variables'],
    ['preprocessor', 'the-c-preprocessor'],
    ['linked-list', 'structs-ii-more-fun-with-structs', 'Self-Referential structs'],
    ['linked-list-delete', 'structs-ii-more-fun-with-structs', 'Self-Referential structs'],
    ['enums', 'enumerated-types-enum'],
    ['function-pointers', 'pointers-iii-pointers-to-pointers-and-more', 'Pointers to Functions'],
    ['bitwise', 'bitwise-operations'],
    ['os-threads', 'multithreading', 'Creating and Waiting for Threads'],
    ['thread-args', 'multithreading', 'Creating and Waiting for Threads'],
    ['condition-variables', 'multithreading', 'Condition Variables'],
  ],
  dated: 'November 24, 2026',
};

const BGIPC: Guide = {
  folder: 'beej-ipc',
  id: 'bgipc',
  repo: 'beejjorgensen/bgipc',
  commit: 'c7f2f1562a64da4a8ec00fed4609085132946912',
  title: "Beej's Guide to Interprocess Communication",
  version: '1.5.6',
  // The PDF's picture; the web pages show the SVG beside it
  pictures: { 'pipe1.pdf': 'pipe1.svg' },
  lessons: [
    ['os-fork', 'fork'],
    ['exit-status', 'fork'],
    ['zombies-orphans', 'fork'],
    ['signals', 'signals', 'Catching Signals for Fun and Profit!'],
    ['sigaction', 'signals-part-ii', 'Blocking Signals'],
    ['os-pipes', 'pipes'],
    ['exec', 'pipes', 'The search for Pipe as we know it'],
    ['dup2', 'pipes', 'The search for Pipe as we know it'],
    ['pipeline', 'pipes', 'The search for Pipe as we know it'],
    ['fifo', 'fifos'],
    ['shared-memory', 'mmap'],
  ],
  dated: 'October 15, 2026',
};

// Where Beej's link macros lead, as his build has them online
const WIKIPEDIA = 'https://en.wikipedia.org/wiki/';
const MAN = 'https://man.archlinux.org/man/';
const linkMacros = (guide: Guide): Record<string, string> => ({
  fl: '',
  flw: WIKIPEDIA,
  flm: MAN,
  flx: `https://beej.us/guide/${guide.id}/source/examples/`,
  flr: 'https://beej.us/guide/url/',
  flbg: 'https://beej.us/guide/',
});

// What leaves nothing online: index marks, `[i[entry]flags]` and
// `[is[entry==>see ...]]`, and hyphenation hints, `[nh[word]]`. His build
// writes each as a LaTeX command, which Pandoc reads as raw TeX and the
// web pages leave out; so do we, the entry left out, as it never shows
const INDEX = '\\index{x}';
const HYPHENATION = '\\hyphenation{x}';

// A tab goes to the next tab stop, every 4 columns, as Pandoc reads it
function expandTabs(line: string): string {
  let out = '';
  let column = 0;
  for (const char of line) {
    const width = char === '\t' ? 4 - (column % 4) : 1;
    out += char === '\t' ? ' '.repeat(width) : char;
    column += width;
  }
  return out;
}

// Beej's markup, as his build reads it: each macro ends at the first `]`
// or `|` that can end it, over several lines too
function unmacro(text: string, guide: Guide): string {
  let out = text.split('\n').map(expandTabs).join('\n');
  for (const [macro, base] of Object.entries(linkMacros(guide))) {
    out = out.replace(
      new RegExp(`\\[${macro}\\[(.+?)\\|(.+?)\\]\\]`, 'gs'),
      (_m, words: string, to: string) => `[${words}](${base}${to})^[${base}${to}]`,
    );
  }
  out = out.replace(/\[nh\[(.+?)\]\]/gs, HYPHENATION);
  out = out.replace(/\[i\[(.+?)\](.*?)\]/gs, INDEX);
  out = out.replace(/\[is\[(.+?)\]\]/gs, INDEX);
  // Every one left, outside code: C reads `a[i[0]]` too
  const prose = out.replace(/```[\s\S]*?```/g, '').replace(/(`+)(?:(?!\n\n)[\s\S])*?\1/g, '');
  for (const left of prose.matchAll(/\[(\w+)\[[^\]]*\]/g)) {
    if (/^(i|is|nh|fl\w*|ix\w*|nobr)$/.test(left[1])) {
      throw new Error(`${guide.id}: a macro is left: ${left[0]}`);
    }
  }
  return out;
}

// What a code block's class says, as a language of the book format
const LANGUAGES: Record<string, string> = {
  c: 'c',
  zsh: 'shell',
  python: 'python',
  default: 'text',
};

function transform(blocks: Node[], guide: Guide): Node[] {
  return mapLists(blocks, (list, inline) => {
    if (inline) {
      return list.flatMap((node) => {
        // A link whose words are its address stays one link
        if (node.t === 'Link' && node.c[1].length === 1 && node.c[1][0].t === 'Link') {
          return [{ ...node, c: [node.c[0], node.c[1][0].c[1], node.c[2]] }];
        }
        // A bare address, as in a footnote, written as one, so nothing in it
        // is escaped
        if (node.t === 'Str' && /^https?:\/\/\S+$/.test(node.c)) {
          return [{ t: 'Link', c: [['', [], []], [node], [node.c, '']] }];
        }
        // A span only carries an id, which leads to its section
        if (node.t === 'Span') return node.c[1];
        // An address written as a link without mailto:, which online leads
        // nowhere, becomes the email it is
        if (node.t === 'Link' && /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(node.c[2][0])) {
          return [{ ...node, c: [node.c[0], node.c[1], [`mailto:${node.c[2][0]}`, node.c[2][1]]] }];
        }
        if (node.t === 'Image') {
          const file = guide.pictures[node.c[2][0]];
          if (!file) throw new Error(`${guide.id}: a picture of no file known: ${node.c[2][0]}`);
          return [{ ...node, c: [node.c[0], node.c[1], [`${PICTURES}/${file}`, node.c[2][1]]] }];
        }
        return [node];
      });
    }
    // Two bullet lists one after the other, which an index mark between
    // them kept apart in the source, are one list as they read online
    const joined: Node[] = [];
    for (const node of list) {
      const last = joined[joined.length - 1];
      if (node.t === 'BulletList' && last?.t === 'BulletList') {
        joined[joined.length - 1] = { t: 'BulletList', c: [...last.c, ...node.c] };
      } else {
        joined.push(node);
      }
    }
    return joined.map((node) => {
      switch (node.t) {
        case 'CodeBlock': {
          const [[, classes, pairs], code] = node.c as [
            [string, string[], [string, string][]],
            string,
          ];
          const kind = classes.find((name) => name !== 'numberLines') ?? 'default';
          const language = LANGUAGES[kind];
          if (!language) throw new Error(`${guide.id}: code of a kind not known: ${kind}`);
          const start = pairs.find(([key]) => key === 'startFrom')?.[1];
          const numbers = classes.includes('numberLines') ? Number(start ?? 1) : undefined;
          return codeBlock(language, code, numbers);
        }
        case 'Figure': {
          // A picture alone in its paragraph: online its alt text is the
          // caption under it, as its title here
          const [, [, caption], body] = node.c;
          const image = body[0]?.c?.[0];
          if (body.length !== 1 || image?.t !== 'Image') throw new Error('a figure of no picture');
          const words = plain(caption.flatMap((block: Node) => block.c));
          return {
            t: 'Para',
            c: [{ ...image, c: [image.c[0], image.c[1], [image.c[2][0], words]] }],
          };
        }
        case 'Div':
        case 'LineBlock':
        case 'DefinitionList':
          throw new Error(`${guide.id}: a ${node.t}, which the guides didn't have`);
        default:
          return node;
      }
    });
  }) as Node[];
}

// The guide's own Copyright and Distribution section, which names the
// guide; the one of the IPC guide names Beej's Guide to Network
// Programming by mistake, so this one names the guide it comes with
function licenceText(guide: Guide): string {
  return `# ${guide.title}

${guide.title}, v${guide.version}, Copyright © ${guide.dated}, by
${AUTHOR}. Online: https://beej.us/guide/${guide.id}/

CyberStars publishes it as web pages, one per chapter, converted from the
Markdown of the guide (https://github.com/${guide.repo}, commit
${guide.commit}). The text is unchanged.

With specific exceptions for source code and translations, below, this
work is licensed under the Creative Commons Attribution-Noncommercial-No
Derivative Works 3.0 License. To view a copy of this license, visit
https://creativecommons.org/licenses/by-nc-nd/3.0/ or send a letter to
Creative Commons, 171 Second Street, Suite 300, San Francisco, California,
94105, USA.

One specific exception to the "No Derivative Works" portion of the
license is as follows: this guide may be freely translated into any
language, provided the translation is accurate, and the guide is
reprinted in its entirety. The same license restrictions apply to the
translation as to the original guide. The translation may also include
the name and contact information for the translator.

The C source code presented in this document is hereby granted to the
public domain, and is completely free of any license restriction.

Educators are freely encouraged to recommend or supply copies of this
guide to their students.

Contact <beej@beej.us> for more information.
`;
}

interface Section {
  chapter: string;
  heading: number;
  words: string;
}

async function convert(guide: Guide) {
  const files = (await listRepo(guide.repo, guide.commit, 'src'))
    .filter((file) => new RegExp(`^src/${guide.id}_part_\\d+_\\w+\\.md$`).test(file))
    .sort();
  const pictures = Object.keys(guide.pictures).map((name) => `src/${guide.pictures[name]}`);
  const dir = await downloadRepo(guide.repo, guide.commit, [...files, ...pictures]);
  // The parts follow each other with a blank line between them, as his
  // build puts them together; each starts with its chapter's heading
  const text = files.map((file) => fs.readFileSync(path.join(dir, file), 'utf8')).join('\n\n');
  const doc = readDoc(unmacro(text, guide));
  const blocks = dropPieces(doc.blocks, (node) => {
    if (node.t !== 'RawInline' && node.t !== 'RawBlock') return false;
    const [format, content] = node.c as [string, string];
    // Several marks on lines one after another are one raw block
    const marks = content.split(/\s+/).filter(Boolean);
    if (format === 'tex' && marks.every((mark) => mark === INDEX || mark === HYPHENATION))
      return true;
    if (format === 'html' && /^<!--[\s\S]*-->\s*$/.test(content)) return true;
    // A tag of no element a browser knows, around a word: online it shows
    // only the word
    if (format === 'html' && /^<\/?(statement|operator)>$/.test(content)) return true;
    throw new Error(`${guide.id}: raw ${format} left: ${content.slice(0, 60)}`);
  });

  // Chapters: each level-1 heading and what follows it, named by its id as
  // online
  const chapters: { name: string; title: string; blocks: Node[] }[] = [];
  for (const block of blocks) {
    if (block.t === 'Header' && block.c[0] === 1) {
      chapters.push({ name: block.c[1][0], title: plain(block.c[2]), blocks: [] });
    }
    if (!chapters.length) throw new Error(`${guide.id}: text before the first chapter`);
    chapters[chapters.length - 1].blocks.push(block);
  }
  if (chapters.length !== files.length) {
    throw new Error(`${guide.id}: ${files.length} files gave ${chapters.length} chapters`);
  }

  // Every heading numbered as online, and every id it or a span has, so a
  // link to it leads to its section
  const headers: { chapter: string; index: number; node: Node }[] = [];
  const ids = new Map<string, LinkTarget>();
  const sections: Section[] = [];
  for (const chapter of chapters) {
    let index = -1;
    eachNode(chapter.blocks, (node) => {
      if (node.t === 'Header') {
        index++;
        headers.push({ chapter: chapter.name, index, node });
        sections.push({ chapter: chapter.name, heading: index, words: plain(node.c[2]) });
        ids.set(node.c[1][0], { chapter: chapter.name, heading: index });
      } else if (node.t === 'Span' && node.c[0][0]) {
        // A span's id leads to the section it is in
        ids.set(node.c[0][0], { chapter: chapter.name, heading: Math.max(index, 0) });
      }
    });
  }
  const numbers = numberHeadings(
    headers.map(({ node }) => ({
      level: node.c[0],
      numbered: !node.c[1][1].includes('unnumbered'),
    })),
  );
  headers.forEach(({ node }, i) => {
    node.c = numbered(node, numbers[i]).c;
  });
  const ready = chapters.map((chapter) => ({
    name: chapter.name,
    blocks: transform(chapter.blocks, guide),
  }));
  const texts = writeChapters(doc['pandoc-api-version'], ready, (url) => {
    if (!url.startsWith('#')) return undefined;
    const target = ids.get(url.slice(1));
    if (!target) throw new Error(`${guide.id}: a link to ${url}, which isn't there`);
    return target;
  });

  const lessons: BookLessonLink[] = guide.lessons.map(([lesson, chapter, words]) => {
    if (!chapters.some((c) => c.name === chapter))
      throw new Error(`${lesson}: no chapter ${chapter}`);
    if (!words) return { lesson, chapter };
    const found = sections.filter(
      (s) => s.chapter === chapter && s.heading > 0 && s.words === words,
    );
    if (found.length !== 1)
      throw new Error(`${lesson}: ${found.length} sections "${words}" in ${chapter}`);
    const id = headingIds(texts.get(chapter)!)[found[0].heading].id;
    return { lesson, chapter, section: id };
  });

  // Math only in a guide that has some, so a dollar in its text stays one
  let hasMath = false;
  eachNode(blocks, (node) => {
    if (node.t === 'Math') hasMath = true;
  });
  const online = `https://beej.us/guide/${guide.id}/html/split`;
  const bookChapters: BookChapter[] = chapters.map((chapter, i) => ({
    name: chapter.name,
    title: chapter.title,
    number: String(i + 1),
    original: `${online}/${chapter.name}.html`,
  }));
  const book: Book = {
    title: guide.title,
    authors: [AUTHOR],
    edition: guide.version,
    course: 'c',
    licence: {
      name: 'CC BY-NC-ND 3.0',
      url: 'https://creativecommons.org/licenses/by-nc-nd/3.0/',
    },
    codeLicence: {
      name: 'Public domain',
      url: `${online}/${chapters[0].name}.html#copyright-and-distribution`,
    },
    source: {
      url: `https://github.com/${guide.repo}/tree/${guide.commit}`,
      version: guide.commit.slice(0, 10),
    },
    changes: 'converted to web pages, text unchanged',
    math: hasMath,
    chapters: bookChapters,
    lessons,
  };

  const out = path.join(BOOKS, guide.folder);
  clearBook(out);
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(out, 'LICENSE.md'), licenceText(guide));
  for (const [name, text] of texts) fs.writeFileSync(path.join(out, `${name}.md`), text);
  if (pictures.length) fs.mkdirSync(path.join(out, PICTURES));
  for (const file of Object.values(guide.pictures)) {
    fs.copyFileSync(path.join(dir, 'src', file), path.join(out, PICTURES, file));
  }
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`books/${guide.folder}: ${chapters.length} chapters, ${lessons.length} lesson links`);
}

for (const guide of [BGC, BGIPC]) await convert(guide);
