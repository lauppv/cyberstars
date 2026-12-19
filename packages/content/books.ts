// Reads the books in books/<book>/ and checks each one before it is
// published: its book.json (packages/shared/books.ts), its files and what
// its chapters may hold. `gen:content` stops on any problem; books.test.ts
// runs the same checks on every book and on broken ones.
import fs from 'fs';
import path from 'path';
import GithubSlugger from 'github-slugger';
import type { Nodes, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { ALGO_COURSE_KEYS } from '@cyberstars/shared/constants';
import { assetPaths } from '@cyberstars/shared/webFiles';
import {
  BOOK_CODE_META,
  BOOK_DEMO_LANG,
  BOOK_NAME,
  BOOK_NOTE_KINDS,
  BOOK_PICTURE_EXTENSIONS,
  type Book,
  type BookChapter,
  type BookLessonLink,
  parseBookDemo,
} from '@cyberstars/shared/books';

export const LICENCE_FILE = 'LICENSE.md';

// What a book may point its lessons at: the courses of the curriculum, each
// with its lessons' slugs
export type CourseLessons = Map<string, Set<string>>;

// The curriculum's courses, challenge sets left out, each with its lessons
export function courseLessons(
  courses: readonly { key: string }[],
  lessons: readonly { courseKey: string; slug: string }[],
): CourseLessons {
  const map: CourseLessons = new Map();
  for (const { key } of courses) {
    if (!(ALGO_COURSE_KEYS as readonly string[]).includes(key)) map.set(key, new Set());
  }
  for (const { courseKey, slug } of lessons) map.get(courseKey)?.add(slug);
  return map;
}

export interface CheckedBook {
  name: string;
  dir: string;
  book: Book;
  // Every file to publish, relative to the book's folder
  files: string[];
}

const BOOK_KEYS = new Set([
  'title',
  'authors',
  'illustrators',
  'edition',
  'publisher',
  'course',
  'licence',
  'codeLicence',
  'source',
  'changes',
  'math',
  'chapters',
  'lessons',
]);
const CHAPTER_KEYS = new Set(['name', 'title', 'number', 'original', 'part']);
const LESSON_KEYS = new Set(['lesson', 'chapter', 'section']);

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== '';
const isWebAddress = (value: unknown): value is string =>
  isText(value) && /^https?:\/\/\S+$/.test(value);
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function unknownKeys(value: Record<string, unknown>, known: Set<string>, where: string): string[] {
  return Object.keys(value)
    .filter((key) => !known.has(key))
    .map((key) => `${where}: unknown key "${key}"`);
}

// book.json's own shape, before any file is looked at
function readBookJson(raw: unknown, courses: CourseLessons): { book?: Book; errors: string[] } {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(`book.json: ${message}`);
  if (!isObject(raw)) return { errors: ['book.json: not an object'] };
  errors.push(...unknownKeys(raw, BOOK_KEYS, 'book.json'));

  if (!isText(raw.title)) fail('no title');
  if (!Array.isArray(raw.authors) || !raw.authors.length || !raw.authors.every(isText)) {
    fail('no authors');
  }
  if (
    raw.illustrators !== undefined &&
    (!Array.isArray(raw.illustrators) || !raw.illustrators.every(isText))
  ) {
    fail('illustrators must be a list of names');
  }
  if (raw.edition !== undefined && !isText(raw.edition)) fail('an edition must be a text');
  if (raw.publisher !== undefined && !isText(raw.publisher)) fail('the publisher must be a name');
  if (!isText(raw.course) || !courses.has(raw.course)) {
    fail(`course "${String(raw.course)}" is not a course of the curriculum`);
  }
  if (!isObject(raw.licence) || !isText(raw.licence.name) || !isWebAddress(raw.licence.url)) {
    fail('no licence with a name and a link');
  } else {
    errors.push(...unknownKeys(raw.licence, new Set(['name', 'url']), 'book.json: licence'));
  }
  if (raw.codeLicence !== undefined) {
    if (
      !isObject(raw.codeLicence) ||
      !isText(raw.codeLicence.name) ||
      !isWebAddress(raw.codeLicence.url)
    ) {
      fail('the code licence needs a name and a link');
    } else {
      errors.push(
        ...unknownKeys(raw.codeLicence, new Set(['name', 'url']), 'book.json: codeLicence'),
      );
    }
  }
  if (!isObject(raw.source) || !isWebAddress(raw.source.url) || !isText(raw.source.version)) {
    fail('no source with a link and a version');
  } else {
    errors.push(...unknownKeys(raw.source, new Set(['url', 'version']), 'book.json: source'));
  }
  if (!isText(raw.changes)) fail('no changes: say what we changed');
  if (raw.math !== undefined && typeof raw.math !== 'boolean') fail('math must be true or false');

  if (!Array.isArray(raw.chapters) || !raw.chapters.length) {
    fail('no chapters');
  } else {
    const names = new Set<string>();
    const numbers = new Set<string>();
    const partsDone = new Set<string>();
    let lastPart: string | undefined;
    raw.chapters.forEach((chapter: unknown, i) => {
      const where = `chapter ${i + 1}`;
      if (!isObject(chapter)) return fail(`${where} is not an object`);
      errors.push(...unknownKeys(chapter, CHAPTER_KEYS, `book.json: ${where}`));
      if (!isText(chapter.name) || !BOOK_NAME.test(chapter.name)) {
        fail(`${where}: the name "${String(chapter.name)}" is not lowercase ASCII with dashes`);
      } else if (names.has(chapter.name)) {
        fail(`${where}: "${chapter.name}" is listed twice`);
      } else {
        names.add(chapter.name);
      }
      if (!isText(chapter.title)) fail(`${where}: no title`);
      if (chapter.number !== undefined) {
        if (typeof chapter.number !== 'string' || !/^[0-9A-Z]{1,4}$/.test(chapter.number)) {
          fail(`${where}: the number must be as the book writes it, as "1" or "A"`);
        } else if (numbers.has(chapter.number)) {
          fail(`${where}: number ${chapter.number} is another chapter's`);
        } else {
          numbers.add(chapter.number);
        }
      }
      if (!isWebAddress(chapter.original)) fail(`${where}: no address in the original`);
      if (chapter.part !== undefined) {
        if (!isText(chapter.part)) return fail(`${where}: the part must be a name`);
        if (chapter.part !== lastPart && partsDone.has(chapter.part)) {
          fail(`${where}: the chapters of part "${chapter.part}" don't follow each other`);
        }
        partsDone.add(chapter.part);
      }
      lastPart = isText(chapter.part) ? chapter.part : undefined;
    });
  }

  if (!Array.isArray(raw.lessons)) {
    fail('no lessons: write [] for a book no lesson links to');
  } else {
    raw.lessons.forEach((link: unknown, i) => {
      const where = `lesson link ${i + 1}`;
      if (!isObject(link)) return fail(`${where} is not an object`);
      errors.push(...unknownKeys(link, LESSON_KEYS, `book.json: ${where}`));
      if (!isText(link.lesson) || !isText(link.chapter)) {
        fail(`${where}: needs a lesson and a chapter`);
      }
      if (link.section !== undefined && !isText(link.section)) {
        fail(`${where}: the section must be a heading id`);
      }
    });
  }
  return errors.length ? { errors } : { book: raw as unknown as Book, errors };
}

// The text of a piece of a chapter, as the reader shows it before math is
// drawn: words, code and the formula's source. A heading's id is made from it
export function headingText(node: Nodes): string {
  if ('value' in node && node.type !== 'html') return node.value;
  if ('children' in node) return node.children.map((child) => headingText(child)).join('');
  return '';
}

// A picture's id: its file name without the folder and extension
export function pictureId(file: string): string {
  return new GithubSlugger().slug(path.basename(file, path.extname(file)));
}

const NOTE_MARK = /^\[!([A-Za-z]+)\]/;
const OUTSIDE_LINK = /^(https?:|mailto:)/;
const BREAK = /^<br\s*\/?>$/i;

interface ParsedChapter {
  tree: Root;
  // Heading and picture ids, for the links that point here
  ids: Set<string>;
}

function parseChapter(text: string, math: boolean): ParsedChapter {
  const processor = unified().use(remarkParse).use(remarkGfm);
  if (math) processor.use(remarkMath);
  const tree = processor.parse(text) as Root;
  const ids = new Set<string>();
  const slugger = new GithubSlugger();
  visit(tree, 'heading', (node) => {
    ids.add(slugger.slug(headingText(node)));
  });
  return { tree, ids };
}

// The pictures a chapter shows, each checked and its id added to the
// chapter's, so a link can lead to it
function collectPictures(
  chapter: BookChapter,
  parsed: ParsedChapter,
  dir: string,
): { errors: string[]; pictures: string[] } {
  const errors: string[] = [];
  const pictures: string[] = [];
  const headingIds = new Set(parsed.ids);
  // Each picture's id and the file that has it, so no two share one
  const shownIds = new Map<string, string>();
  visit(parsed.tree, 'image', (node) => {
    const fail = (message: string) =>
      errors.push(`${chapter.name}.md:${node.position?.start.line ?? '?'}: ${message}`);
    const file = node.url;
    if (OUTSIDE_LINK.test(file) || path.isAbsolute(file) || file.split('/').includes('..')) {
      return fail(`the picture "${file}" must be a file of the book`);
    }
    if (!BOOK_PICTURE_EXTENSIONS.some((ext) => file.toLowerCase().endsWith(ext))) {
      return fail(`"${file}" is not a picture the reader shows`);
    }
    if (!fs.existsSync(path.join(dir, file))) return fail(`the picture "${file}" is missing`);
    const id = pictureId(file);
    const before = shownIds.get(id);
    if (before === path.normalize(file)) {
      fail(`the picture "${file}" is shown twice in the chapter`);
    } else if (before !== undefined) {
      fail(`the picture "${file}" has the id of "${before}", "${id}"`);
    } else if (headingIds.has(id)) {
      fail(`the picture "${file}" has the id of a heading, "${id}"`);
    }
    shownIds.set(id, before ?? path.normalize(file));
    parsed.ids.add(id);
    pictures.push(path.normalize(file));
  });
  // A live example's pictures, at the paths its page names them by
  visit(parsed.tree, 'code', (node) => {
    if (node.lang !== BOOK_DEMO_LANG) return;
    const read = parseBookDemo(node.value);
    if ('error' in read) return;
    for (const file of assetPaths(`${read.demo.html}<style>${read.demo.css}</style>`)) {
      const fail = (message: string) =>
        errors.push(`${chapter.name}.md:${node.position?.start.line ?? '?'}: ${message}`);
      // A path the page writes encoded (%2e%2e) reads as one that climbs out
      if (path.relative(dir, path.join(dir, file)).split(path.sep).includes('..')) {
        fail(`the demo's picture "${file}" must be a file of the book`);
      } else if (!BOOK_PICTURE_EXTENSIONS.some((ext) => file.toLowerCase().endsWith(ext))) {
        fail(`the demo names "${file}", not a picture the reader shows`);
      } else if (!fs.existsSync(path.join(dir, file))) {
        fail(`the demo's picture "${file}" is missing`);
      } else {
        pictures.push(path.normalize(file));
      }
    }
  });
  return { errors, pictures };
}

// What a chapter holds that the reader can't show, and links that lead nowhere
function checkChapter(
  chapter: BookChapter,
  parsed: ParsedChapter,
  chapters: Map<string, ParsedChapter>,
): string[] {
  const errors: string[] = [];
  const fail = (node: Nodes, message: string) =>
    errors.push(`${chapter.name}.md:${node.position?.start.line ?? '?'}: ${message}`);
  // A picture by reference is refused on its own line, so its address isn't
  // reported again as a link, unless a link by reference uses it too
  const pictureRefs = new Set<string>();
  const linkRefs = new Set<string>();
  visit(parsed.tree, (node) => {
    if (node.type === 'imageReference') pictureRefs.add(node.identifier);
    else if (node.type === 'linkReference') linkRefs.add(node.identifier);
  });
  visit(parsed.tree, (node, _index, parent) => {
    switch (node.type) {
      case 'imageReference':
        fail(node, `the picture "${node.alt ?? ''}" is written by reference: write ![alt](file)`);
        break;
      case 'html':
        if (!(BREAK.test(node.value.trim()) && parent?.type === 'tableCell')) {
          fail(node, `HTML is not allowed, only <br> in a table cell: ${node.value.slice(0, 60)}`);
        }
        break;
      case 'code':
        if (node.lang === BOOK_DEMO_LANG) {
          const read = parseBookDemo(node.value);
          if ('error' in read) fail(node, read.error);
          else if (node.meta) fail(node, 'a demo says nothing after its fence');
        } else if (node.lang && /^(numbers|title=)/.test(node.lang)) {
          fail(node, 'a code block with line numbers or a title but no language: write `text`');
        } else if (node.meta && !BOOK_CODE_META.test(node.meta)) {
          fail(node, `a code block says "${node.meta}": only numbers, numbers=<n> and title="..."`);
        }
        break;
      case 'blockquote': {
        const first = node.children[0];
        // The parser may cut `[!NOTE]` into several pieces of text
        const mark = first?.type === 'paragraph' ? NOTE_MARK.exec(headingText(first)) : null;
        if (mark && !(BOOK_NOTE_KINDS as readonly string[]).includes(mark[1])) {
          fail(node, `[!${mark[1]}] is not a note: ${BOOK_NOTE_KINDS.join(', ')}`);
        }
        break;
      }
      case 'link':
      case 'definition': {
        const url = node.url;
        if (OUTSIDE_LINK.test(url)) break;
        if (
          node.type === 'definition' &&
          pictureRefs.has(node.identifier) &&
          !linkRefs.has(node.identifier)
        ) {
          break;
        }
        // Only the first # ends the file: the rest, # included, is the id
        const cut = url.indexOf('#');
        const file = cut === -1 ? url : url.slice(0, cut);
        const hash = cut === -1 ? undefined : url.slice(cut + 1);
        // The parser writes a non-ASCII id percent-encoded, as in an address
        const id = hash === undefined ? undefined : safeDecode(hash);
        const target = file === '' ? parsed : chapters.get(file.replace(/\.md$/, ''));
        if (file !== '' && (!file.endsWith('.md') || !target)) {
          fail(node, `the link "${url}" leads to no chapter of the book`);
        } else if (id !== undefined && !target?.ids.has(id)) {
          fail(node, `the link "${url}" leads to no section`);
        }
        break;
      }
    }
  });
  return errors;
}

function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

// Every file under a folder, relative to it
function filesUnder(dir: string, prefix = ''): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(prefix, entry.name);
    return entry.isDirectory() ? filesUnder(path.join(dir, entry.name), rel) : [rel];
  });
}

export function checkBook(
  dir: string,
  courses: CourseLessons,
): { checked?: CheckedBook; errors: string[] } {
  const name = path.basename(dir);
  const errors: string[] = [];
  if (!BOOK_NAME.test(name)) errors.push(`the folder name is not lowercase ASCII with dashes`);
  const jsonFile = path.join(dir, 'book.json');
  if (!fs.existsSync(jsonFile)) return { errors: [...errors, 'book.json is missing'] };
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
  } catch (err) {
    return { errors: [...errors, `book.json: ${(err as Error).message}`] };
  }
  const read = readBookJson(raw, courses);
  errors.push(...read.errors);
  if (!fs.existsSync(path.join(dir, LICENCE_FILE))) errors.push(`${LICENCE_FILE} is missing`);
  if (!read.book) return { errors };
  const book = read.book;

  const chapters = new Map<string, ParsedChapter>();
  for (const chapter of book.chapters) {
    const file = path.join(dir, `${chapter.name}.md`);
    if (!fs.existsSync(file)) {
      errors.push(`${chapter.name}.md is missing`);
      continue;
    }
    chapters.set(chapter.name, parseChapter(fs.readFileSync(file, 'utf8'), book.math === true));
  }
  const shown = new Set<string>();
  const present = book.chapters.filter((chapter) => chapters.has(chapter.name));
  // Every chapter's pictures get their ids before any link is checked
  for (const chapter of present) {
    const result = collectPictures(chapter, chapters.get(chapter.name)!, dir);
    errors.push(...result.errors);
    result.pictures.forEach((file) => shown.add(file));
  }
  for (const chapter of present) {
    errors.push(...checkChapter(chapter, chapters.get(chapter.name)!, chapters));
  }

  const lessons = courses.get(book.course) ?? new Set<string>();
  const linked = new Set<string>();
  book.lessons.forEach((link: BookLessonLink) => {
    const where = `book.json: lesson "${link.lesson}"`;
    if (!lessons.has(link.lesson)) errors.push(`${where} is not a lesson of ${book.course}`);
    if (linked.has(link.lesson)) errors.push(`${where} is linked twice`);
    linked.add(link.lesson);
    const target = chapters.get(link.chapter);
    if (!book.chapters.some((chapter) => chapter.name === link.chapter)) {
      errors.push(`${where} leads to no chapter, "${link.chapter}"`);
    } else if (link.section !== undefined && target && !target.ids.has(link.section)) {
      errors.push(`${where} leads to no section, "${link.chapter}#${link.section}"`);
    }
  });

  const files = [
    'book.json',
    LICENCE_FILE,
    ...book.chapters.map((chapter) => `${chapter.name}.md`),
    ...shown,
  ];
  const listed = new Set(files.map((file) => path.normalize(file)));
  for (const file of filesUnder(dir)) {
    if (!listed.has(file)) errors.push(`${file} is not part of the book: no chapter shows it`);
  }
  return errors.length ? { errors } : { checked: { name, dir, book, files }, errors };
}

// Every book under a folder, and every problem with each, by book; a lesson
// links to one book only
export function checkBooks(
  booksDir: string,
  courses: CourseLessons,
): { books: CheckedBook[]; errors: string[] } {
  if (!fs.existsSync(booksDir)) return { books: [], errors: [] };
  const books: CheckedBook[] = [];
  const errors: string[] = [];
  const dirs = fs
    .readdirSync(booksDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const name of dirs) {
    const result = checkBook(path.join(booksDir, name), courses);
    errors.push(...result.errors.map((error) => `books/${name}: ${error}`));
    if (result.checked) books.push(result.checked);
  }
  const owner = new Map<string, string>();
  for (const { name, book } of books) {
    for (const { lesson } of book.lessons) {
      const key = `${book.course}/${lesson}`;
      const other = owner.get(key);
      if (other) errors.push(`books/${name}: the lesson ${key} already links to ${other}`);
      else owner.set(key, name);
    }
  }
  return { books, errors };
}
