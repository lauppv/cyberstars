// Books: free books published as they are, with credit, one or more per
// course. Each lives in packages/content/books/<book>/: one Markdown file
// per chapter, its pictures, a LICENSE.md with the book's own licence and a
// book.json of this shape. `npm run gen:content` checks every book
// (packages/content/books.ts) and publishes it to public/books/, with
// public/books/index.json listing them all.

// Book and chapter names become addresses (/books/:book/:chapter), so they
// are lowercase ASCII words joined by dashes
export const BOOK_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// A note in a chapter is a quote that opens with one of these, as on GitHub:
// `> [!NOTE]`, optionally followed by its own title (`> [!NOTE] Hints`)
export const BOOK_NOTE_KINDS = ['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION'] as const;

// What a code block may say after its language: `numbers` for line numbers
// from 1, `numbers=<n>` to start from n, `title="..."` for a title above it.
// For example: ```c numbers=10 title="Thread A"
export const BOOK_CODE_META = /^(?:\s*(?:numbers(?:=\d+)?|title="[^"]*"))*\s*$/;

// The picture files a chapter may show
export const BOOK_PICTURE_EXTENSIONS = ['.svg', '.png', '.jpg', '.jpeg', '.gif', '.webp'] as const;

// A live example (```demo, a fence of its own with no words after it): a
// small page's HTML and CSS, which the reader shows in tabs the reader may
// edit, with the page they make in a sandboxed frame beside them. The fence
// holds JSON of this shape; `tab` is the tab that opens first, HTML when it
// names none. A picture the page names (`images/dog.jpg`, a `url()` in the
// CSS) is a file of the book, at that path from the book's folder.
export interface BookDemo {
  html: string;
  css: string;
  tab?: 'html' | 'css';
}

export const BOOK_DEMO_LANG = 'demo';

// A demo fence's JSON read, or what is wrong with it
export function parseBookDemo(text: string): { demo: BookDemo } | { error: string } {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { error: 'a demo holds JSON: {"html": "...", "css": "...", "tab": "css"}' };
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { error: 'a demo is an object with html and css' };
  }
  const demo = raw as Record<string, unknown>;
  const unknown = Object.keys(demo).find((key) => !['html', 'css', 'tab'].includes(key));
  if (unknown) return { error: `a demo has no "${unknown}": only html, css and tab` };
  if (typeof demo.html !== 'string' || typeof demo.css !== 'string') {
    return { error: 'a demo needs its html and its css, each a text (empty when it has none)' };
  }
  if (demo.tab !== undefined && demo.tab !== 'html' && demo.tab !== 'css') {
    return { error: 'a demo opens on its html or its css tab' };
  }
  return { demo: demo as unknown as BookDemo };
}

export interface BookChapter {
  // The file's name without .md, and the chapter's address
  name: string;
  title: string;
  // Its number as the book writes it (`1`, `A` for an appendix), when the
  // book numbers it; none for a preface
  number?: string;
  // The same chapter in the original; the book's page when the book has no
  // page per chapter
  original: string;
  // The part of the book it belongs to, when the book has parts; the
  // chapters of one part follow each other
  part?: string;
}

// A lesson that shows "Read more in the book", and where it leads: a
// chapter, or a section of it by its heading id
export interface BookLessonLink {
  lesson: string;
  chapter: string;
  section?: string;
}

export interface Book {
  title: string;
  authors: string[];
  illustrators?: string[];
  // The edition, when the book has one (a site read on a day has none)
  edition?: string;
  // Who publishes the book on paper, when someone does
  publisher?: string;
  // The course key from the curriculum; a lesson link points to a lesson of
  // this course
  course: string;
  licence: { name: string; url: string };
  // The code's own licence, when the book gives its code another one than
  // its text (Think Python: text CC BY-NC-SA 4.0, code MIT)
  codeLicence?: { name: string; url: string };
  // Where the text was taken from: a repo and its commit or tag, a file and
  // its hash, or a site and the date it was read
  source: { url: string; version: string };
  // What we changed, shown in the Sources: "converted to web pages, text
  // unchanged" for a book that allows no other change
  changes: string;
  // When set, `$...$` and `$$...$$` are math; otherwise a `$` is a dollar
  math?: boolean;
  chapters: BookChapter[];
  lessons: BookLessonLink[];
  // Why the book has no translation in a language, said to whoever reads the
  // site in it: a note in that language and a page that tells more (The
  // Linux Command Line: its author allows a translation only with his
  // permission, and never a machine one)
  notTranslated?: Partial<Record<BookLanguage, { note: string; url: string }>>;
}

// The languages a book may be translated into, beside its English
export const BOOK_LANGUAGES = ['ro'] as const;
export type BookLanguage = (typeof BOOK_LANGUAGES)[number];

// A translation lives in the book's folder, in a folder named by its
// language (ro/): one chapter per English one, with the same file name, and
// a book.json of this shape. Each chapter keeps the English one's headings
// (each Romanian heading ends with ` {#id}`, the English heading's id), its
// top-level blocks in the same order, its pictures at the same paths from
// the book's folder, and its code, inline code, math and link addresses as
// they are, so bookmarks, lesson links and links between chapters lead to
// the same place in both. Its licence is the original's.
export interface BookTranslation {
  title: string;
  translators: string[];
  // The day the translation was finished, YYYY-MM-DD
  date: string;
  // Each chapter's title, by chapter name
  chapters: Record<string, string>;
  // Each part's name, by its English name, when the book has parts
  parts?: Record<string, string>;
  // What we changed, in the translation's language, when it is said
  changes?: string;
}

// A heading of a translated chapter ends with the English heading's id
export const BOOK_HEADING_ID = /[ \t]*\{#([^}\s]+)\}[ \t]*$/;

// public/books/index.json: every book, with its name and, once every
// chapter is translated, its translation into each language
export type BookIndex = (Book & {
  name: string;
  translations?: Partial<Record<BookLanguage, BookTranslation>>;
})[];
