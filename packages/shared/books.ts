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
  edition: string;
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
}

// public/books/index.json: every book, with its name
export type BookIndex = (Book & { name: string })[];
