// Converts The Little Book of Semaphores by Allen B. Downey into a book of
// books/ (#830). Run it again whenever the book changes:
//
//   npm run books:little-book-of-semaphores -w @cyberstars/content
//
// It reads the Quarto sources the website is built from, at a pinned
// commit: _quarto.yml for the order of the chapters and their parts, a .qmd
// file per chapter, the bibliography and the one picture. Pandoc reads them
// as Quarto does (its citations through citeproc, as on the website), and
// the converter numbers the chapters and their sections as online, writes
// the code blocks and the definition lists in the book format, points the
// links between chapters at ours and draws the picture, an EPS file the
// browser can't show, as SVG (eps-to-svg.ts). The book is CC BY-NC-SA 4.0,
// which lets us change it: as in Think Python, each em dash in the prose is
// written with a comma, a full stop or brackets, by meaning, from
// little-book-of-semaphores-dashes.json (the text holding it, once in the
// chapter, and the same text rewritten). Running it again at the same
// commit changes no file.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { epsToSvg } from './eps-to-svg.js';
import {
  codeBlock,
  downloadRepo,
  dropPieces,
  eachNode,
  headingIds,
  mapLists,
  numberHeadings,
  numbered,
  plain,
  prose,
  readDoc,
  str,
  writeChapters,
  type LinkTarget,
  type Node,
} from './pandoc-book.js';
import { clearBook } from './bookConvert.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'little-book-of-semaphores');
const DASHES = path.join(HERE, 'little-book-of-semaphores-dashes.json');

const REPO = 'AllenDowney/LittleBookOfSemaphores';
const COMMIT = 'd3bbeed584e6a095611e82ace85aef9a51f887d6';
const SITE = 'https://allendowney.github.io/LittleBookOfSemaphores';
const PICTURES = 'pictures';

// The picture of the dining philosophers: its file, the height the book
// gives it (2 inches) and what it shows, for a reader who can't see it;
// online its caption is the word "image", which says nothing, so it has none
const TABLE = {
  source: 'quarto/assets/book/table.eps',
  file: 'table.svg',
  height: 192,
  alt: 'Five philosophers, numbered 0 to 4, around a round table with a bowl of spaghetti in the middle; each has a plate, and between each two plates lies a fork, also numbered 0 to 4',
};

// Each lesson that shows "Read more in the book": the lesson, the chapter
// and the title of its section, as it reads (without its number), or none
// for the whole chapter
const LESSON_LINKS: [lesson: string, chapter: string, section?: string][] = [
  ['os-semaphores-signal', 'signaling'],
  ['producer-consumer', 'producer-consumer-with-a-finite-buffer'],
  ['deadlock', 'dining-philosophers', 'Deadlock #5'],
  ['os-semaphores', 'semaphores-2'],
];

interface Source {
  file: string;
  part?: string;
}

// The chapters and their parts, in order, as _quarto.yml lists them
function chaptersOf(yml: string): Source[] {
  const list = yml.slice(yml.indexOf('  chapters:\n'), yml.indexOf('\nbibliography:'));
  const out: Source[] = [];
  let part: string | undefined;
  for (const line of list.split('\n').slice(1)) {
    const partLine = /^ {4}- part: (.+)$/.exec(line);
    const inPart = /^ {8}- (\S+\.qmd)$/.exec(line);
    const alone = /^ {4}- (\S+\.qmd)$/.exec(line);
    if (partLine) part = partLine[1];
    else if (inPart && part) out.push({ file: `quarto/${inPart[1]}`, part });
    else if (alone) {
      part = undefined;
      out.push({ file: `quarto/${alone[1]}` });
    } else if (line.trim() && !/^ {6}chapters:$/.test(line)) {
      throw new Error(`_quarto.yml: a line not known: ${line}`);
    }
  }
  return out;
}

// The text with `change` run on each line outside a fenced code block, as
// Pandoc's Markdown reads a fence: three backticks or tildes or more, up
// to three spaces in, closed by a run of the same at least as long
function outsideFences(text: string, change: (line: string) => string): string {
  let fence: RegExp | undefined;
  return text
    .split('\n')
    .map((line) => {
      if (fence) {
        if (fence.test(line)) fence = undefined;
        return line;
      }
      const open = /^ {0,3}(`{3,}|~{3,})/.exec(line);
      if (open) {
        fence = new RegExp(`^ {0,3}${open[1][0]}{${open[1].length},}\\s*$`);
        return line;
      }
      return change(line);
    })
    .join('\n');
}

// A file's footnotes named apart by its place in the book: only the names
// it defines, outside code, so a character class like `[^a]` in a program
// stays as written
function apartFootnotes(text: string, place: number): string {
  const defined = new Set<string>();
  outsideFences(text, (line) => {
    const name = /^\[\^(\w+)\]:/.exec(line)?.[1];
    if (name) defined.add(name);
    return line;
  });
  // A code span is matched first, so a name inside one stays
  return outsideFences(text, (line) =>
    line.replace(/(`+)[^`]*?\1|\[\^(\w+)\]/g, (match, ticks?: string, name?: string) =>
      ticks === undefined && name !== undefined && defined.has(name)
        ? `[^${place}-${name}]`
        : match,
    ),
  );
}

// A chapter's file without its front matter, its title as a heading of its
// own; one whose sections aren't numbered says so, as Quarto's
// number-sections: false. Quarto still counts such a chapter (Synchronization,
// after the Preface and the Contributor's list, is 3), but shows no number on
// its title: its heading is .unshown
function chapterText(text: string, file: string): string {
  const front = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!front) {
    if (!/^# .+\{\.unnumbered\}\n/.test(text)) throw new Error(`${file}: no title`);
    return text;
  }
  const title = /^title: "?(.+?)"?$/m.exec(front[1]);
  if (!title) throw new Error(`${file}: no title`);
  const plainSections = /^number-sections: false$/m.test(front[1]);
  const body = text.slice(front[0].length);
  // Its sections as headings of a level below the chapter's, the class
  // joining the attributes a heading has
  const lifted = plainSections
    ? outsideFences(body, (line) =>
        line.replace(
          /^(#{2,}) (.+?)(?: \{([^}]*)\})?$/,
          (_m, level: string, words: string, attributes?: string) =>
            `${level} ${words} {${attributes ? `${attributes} ` : ''}.unnumbered}`,
        ),
      )
    : body;
  return `# ${title[1]}${plainSections ? ' {.unshown}' : ''}\n\n${lifted}`;
}

function transform(blocks: Node[]): Node[] {
  return mapLists(blocks, (list, inline) => {
    if (inline) {
      return list.flatMap((node): Node[] => {
        // A citation is the words citeproc wrote for it, as online
        if (node.t === 'Cite') return node.c[1];
        // A span only carries an id, which leads to its section
        if (node.t === 'Span') return node.c[1];
        return [node];
      });
    }
    return list.flatMap((node): Node[] => {
      switch (node.t) {
        case 'CodeBlock': {
          const [[, classes, pairs], code] = node.c as [
            [string, string[], [string, string][]],
            string,
          ];
          const known = ['numberLines', 'troff', 'mandoc'];
          const other = classes.filter((name) => !known.includes(name));
          if (other.length) throw new Error(`code of a kind not known: ${other.join(' ')}`);
          const title = pairs
            .find(([key]) => key === 'title')?.[1]
            // A LaTeX word in a title is the word, as plain text, and an
            // escaped character the character, as online
            .replace(/\{\\tt (\w+)\}/g, '$1')
            .replace(/\\([#_&%$])/g, '$1');
          if (title?.includes('\\')) throw new Error(`LaTeX left in a title: ${title}`);
          for (const [key, value] of pairs) {
            if (key !== 'title' && !(key === 'escapeinside' && value === '')) {
              throw new Error(`code with ${key}="${value}"`);
            }
          }
          const numbers = classes.includes('numberLines') ? 1 : undefined;
          return [codeBlock('text', code, numbers, title || undefined)];
        }
        case 'Figure': {
          const [, , body] = node.c;
          const image = body[0]?.c?.[0];
          if (body.length !== 1 || image?.t !== 'Image') throw new Error('a figure of no picture');
          if (!image.c[2][0].endsWith('table.eps'))
            throw new Error(`a picture not known: ${image.c[2][0]}`);
          const picture = {
            ...image,
            c: [['', [], []], [str(TABLE.alt)], [`${PICTURES}/${TABLE.file}`, '']],
          };
          return [{ t: 'Para', c: [picture] }];
        }
        case 'DefinitionList':
          // Each term in bold, its definition below it
          return node.c.flatMap(([term, definitions]: [Node[], Node[][]]) => [
            { t: 'Para', c: [{ t: 'Strong', c: term }] },
            ...definitions.flat(),
          ]);
        case 'Div': {
          const [[id, classes]] = node.c as [[string, string[]]];
          // The bibliography: an entry a paragraph
          if (id === 'refs' || classes.includes('csl-entry')) return node.c[1];
          throw new Error(`a block of class ${classes.join(' ')}`);
        }
        case 'LineBlock':
        case 'RawBlock':
          throw new Error(`a ${node.t}, which the book didn't have`);
        default:
          return [node];
      }
    });
  }) as Node[];
}

// A chapter's title as the website shows it: the digit a formula writes
// below the line as a subscript digit (Building H₂O); any other formula is
// one the converter doesn't know how to write
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
function titleText(inlines: Node[]): string {
  const title = plain(
    inlines.map((node) =>
      node.t === 'Math'
        ? str(node.c[1].replace(/_\{?(\d)\}?/g, (_: string, digit: string) => SUBSCRIPTS[+digit]))
        : node,
    ),
  );
  if (/[\\^_{}$]/.test(title)) throw new Error(`a title with a formula not known: ${title}`);
  return title;
}

// The prose with its em dashes rewritten, each edit found exactly once
function withoutDashes(name: string, text: string, edits: [string, string][]): string {
  let out = text;
  for (const [from, to] of edits) {
    const at = out.indexOf(from);
    if (at < 0 || out.indexOf(from, at + 1) >= 0) {
      throw new Error(`${name}: the dash edit "${from}" isn't in the chapter once`);
    }
    out = out.replace(from, () => to);
  }
  const left = /.{0,30}—.{0,30}/.exec(prose(out));
  if (left) throw new Error(`${name}: an em dash left in the prose: ${left[0]}`);
  return out;
}

const LICENCE = `# The Little Book of Semaphores

The Little Book of Semaphores, second edition, version 2.2.2, by
Allen B. Downey. Online: ${SITE}/

Copyright 2016 Allen B. Downey

Permission is granted to copy, distribute and/or modify this document
under the terms of the Creative Commons Attribution-NonCommercial-ShareAlike
4.0 International (CC BY-NC-SA 4.0) at
https://creativecommons.org/licenses/by-nc-sa/4.0.

CyberStars publishes it as web pages, one per chapter, converted from the
Quarto sources of the book (https://github.com/${REPO}, commit ${COMMIT}),
under the same licence. Each em dash in the prose is written with a comma,
a full stop or brackets, and the picture of the dining philosophers is
drawn as SVG from its EPS file.
`;

async function main() {
  const listing = await downloadRepo(REPO, COMMIT, ['quarto/_quarto.yml']);
  const sources = chaptersOf(fs.readFileSync(path.join(listing, 'quarto/_quarto.yml'), 'utf8'));
  fs.rmSync(listing, { recursive: true, force: true });
  const dir = await downloadRepo(REPO, COMMIT, [
    ...sources.map((source) => source.file),
    'book/book.bib',
    TABLE.source,
  ]);
  // Every chapter in one run, so citeproc's bibliography lists every
  // citation of the book, as online
  // The preface is the site's home page, index.qmd
  const names = sources.map((source) =>
    source.file === 'quarto/index.qmd' ? 'preface' : path.basename(source.file, '.qmd'),
  );
  // Each file's footnotes named apart, since every file starts again at 1;
  // the empty spans that only marked a chapter for the LaTeX book's
  // references go, as nothing links to them
  const text = sources
    .map((source, i) =>
      apartFootnotes(
        chapterText(fs.readFileSync(path.join(dir, source.file), 'utf8'), source.file),
        i,
      ).replace(/^\[\]\{#\w+ label="\w+"\}\n/gm, ''),
    )
    .join('\n\n');
  const doc = readDoc(
    text,
    // No ids made from the headings, which ours replace; one would clash
    // with an id the book gives its section ("Barrier solution {#barrier}")
    [
      '-f',
      'markdown-auto_identifiers',
      '--citeproc',
      '--bibliography=book/book.bib',
      '-M',
      'link-citations=true',
    ],
    dir,
  );
  const blocks = dropPieces(doc.blocks, () => false);

  const chapters: {
    name: string;
    title: string;
    blocks: Node[];
    numbered: boolean;
    shown: boolean;
  }[] = [];
  for (const block of blocks) {
    if (block.t === 'Header' && block.c[0] === 1) {
      chapters.push({
        name: names[chapters.length],
        title: titleText(block.c[2]),
        blocks: [],
        numbered: !block.c[1][1].includes('unnumbered'),
        shown: !block.c[1][1].includes('unshown'),
      });
    }
    if (!chapters.length) throw new Error('text before the first chapter');
    chapters[chapters.length - 1].blocks.push(block);
  }
  if (chapters.length !== sources.length) {
    throw new Error(`${sources.length} files gave ${chapters.length} chapters`);
  }
  // The bibliography citeproc wrote lands at the end of the book, in the
  // References chapter's Div, which it fills

  const headers: { node: Node }[] = [];
  const ids = new Map<string, LinkTarget>();
  const sections: { chapter: string; heading: number; words: string }[] = [];
  for (const chapter of chapters) {
    let index = -1;
    eachNode(chapter.blocks, (node) => {
      if (node.t === 'Header') {
        index++;
        headers.push({ node });
        sections.push({ chapter: chapter.name, heading: index, words: plain(node.c[2]) });
        ids.set(node.c[1][0], { chapter: chapter.name, heading: index });
      } else if ((node.t === 'Span' || node.t === 'Div') && node.c[0][0]) {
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
    // A chapter Quarto counts but shows without its number
    if (node.c[1][1].includes('unshown')) return;
    node.c = numbered(node, numbers[i]).c;
  });
  const ready = chapters.map((chapter) => ({
    name: chapter.name,
    blocks: transform(chapter.blocks),
  }));
  const texts = writeChapters(doc['pandoc-api-version'], ready, (url) => {
    // A link to another chapter, by its file
    const file = /^(?:sections\/)?([\w-]+)\.qmd$/.exec(url);
    if (file) {
      const name = file[1] === 'index' ? 'preface' : file[1];
      if (!names.includes(name)) throw new Error(`a link to ${url}, which isn't a chapter`);
      return { chapter: name };
    }
    if (!url.startsWith('#')) return undefined;
    const target = ids.get(url.slice(1));
    if (!target) throw new Error(`a link to ${url}, which isn't there`);
    return target;
  });

  const dashes = JSON.parse(fs.readFileSync(DASHES, 'utf8')) as Record<string, [string, string][]>;
  for (const name of Object.keys(dashes)) {
    if (!texts.has(name)) throw new Error(`${DASHES}: no chapter ${name}`);
  }
  for (const [name, chapterText] of texts) {
    texts.set(name, withoutDashes(name, chapterText, dashes[name] ?? []));
  }

  const lessons: BookLessonLink[] = LESSON_LINKS.map(([lesson, chapter, words]) => {
    if (!names.includes(chapter)) throw new Error(`${lesson}: no chapter ${chapter}`);
    if (!words) return { lesson, chapter };
    // A section's words are its heading's without its number
    const found = sections.filter(
      (s) => s.chapter === chapter && s.heading > 0 && s.words.replace(/^[\d.]+ /, '') === words,
    );
    if (found.length !== 1)
      throw new Error(`${lesson}: ${found.length} sections "${words}" in ${chapter}`);
    return { lesson, chapter, section: headingIds(texts.get(chapter)!)[found[0].heading].id };
  });

  let count = 0;
  const bookChapters: BookChapter[] = chapters.map((chapter, i) => {
    if (chapter.numbered) count++;
    const source = sources[i];
    const page =
      source.file === 'quarto/index.qmd'
        ? `${SITE}/`
        : `${SITE}/${source.file.replace(/^quarto\//, '').replace(/\.qmd$/, '.html')}`;
    return {
      name: chapter.name,
      title: chapter.title,
      ...(chapter.numbered && chapter.shown ? { number: String(count) } : {}),
      original: page,
      ...(source.part ? { part: source.part } : {}),
    };
  });
  const book: Book = {
    title: 'The Little Book of Semaphores',
    authors: ['Allen B. Downey'],
    edition: '2nd, version 2.2.2',
    course: 'c',
    licence: {
      name: 'CC BY-NC-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    source: { url: `https://github.com/${REPO}/tree/${COMMIT}`, version: COMMIT.slice(0, 10) },
    changes:
      'converted to web pages, each em dash in the prose written with a comma, a full stop or brackets, and the picture of the dining philosophers drawn as SVG',
    math: true,
    chapters: bookChapters,
    lessons,
  };

  clearBook(OUT);
  fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
  for (const [name, chapterText] of texts)
    fs.writeFileSync(path.join(OUT, `${name}.md`), chapterText);
  const eps = fs.readFileSync(path.join(dir, TABLE.source), 'latin1');
  fs.writeFileSync(path.join(OUT, PICTURES, TABLE.file), epsToSvg(eps, TABLE.height));
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(
    `books/little-book-of-semaphores: ${chapters.length} chapters, ${lessons.length} lesson links`,
  );
}

await main();
