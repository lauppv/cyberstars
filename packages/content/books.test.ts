import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterEach, describe, expect, it } from 'vitest';
import { checkBook, checkBooks, courseLessons, pictureId, type CourseLessons } from './books.js';
import { courses, lessons } from './curriculum.js';
import { BOOKS_DIR } from './paths.js';

const COURSES: CourseLessons = new Map([
  ['python', new Set(['print', 'variables', 'loops'])],
  ['c', new Set(['pointers'])],
]);

const BOOK_JSON = {
  title: 'A Small Book',
  authors: ['Ada Writer'],
  edition: '1st edition',
  course: 'python',
  licence: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
  source: { url: 'https://example.org/book', version: 'abc1234' },
  changes: 'converted to web pages, text unchanged',
  chapters: [
    { name: 'one', title: 'One', original: 'https://example.org/book/one' },
    { name: 'two', title: 'Two', original: 'https://example.org/book/two' },
  ],
  lessons: [{ lesson: 'print', chapter: 'one', section: 'printing' }],
};

const CHAPTERS: Record<string, string> = {
  'one.md': '# One\n\n## Printing\n\nSee [the loop](two.md#loops).\n',
  'two.md': '# Two\n\n## Loops\n\nBack to [printing](one.md#printing).\n',
};

let root: string;

// A book that passes, in a folder of its own, with what a test changes on top
function makeBook(
  options: {
    name?: string;
    json?: Record<string, unknown>;
    files?: Record<string, string | null>;
    root?: string;
  } = {},
): string {
  root = options.root ?? fs.mkdtempSync(path.join(os.tmpdir(), 'books-'));
  const dir = path.join(root, options.name ?? 'small-book');
  fs.mkdirSync(dir, { recursive: true });
  const files: Record<string, string | null> = {
    'book.json': JSON.stringify({ ...BOOK_JSON, ...options.json }),
    'LICENSE.md': 'CC BY 4.0\n',
    ...CHAPTERS,
    ...options.files,
  };
  for (const [file, text] of Object.entries(files)) {
    if (text === null) continue;
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  }
  return dir;
}

const errorsOf = (options: Parameters<typeof makeBook>[0] = {}) =>
  checkBook(makeBook(options), COURSES).errors;

afterEach(() => {
  if (root) fs.rmSync(root, { recursive: true, force: true });
});

describe('checkBook', () => {
  it('passes a whole book and lists the files to publish', () => {
    const result = checkBook(makeBook(), COURSES);
    expect(result.errors).toEqual([]);
    expect(result.checked?.files.sort()).toEqual(['LICENSE.md', 'book.json', 'one.md', 'two.md']);
  });

  it('fails without a licence file or a licence in book.json', () => {
    expect(errorsOf({ files: { 'LICENSE.md': null } })).toEqual(['LICENSE.md is missing']);
    expect(errorsOf({ json: { licence: undefined } })).toEqual([
      'book.json: no licence with a name and a link',
    ]);
    expect(
      errorsOf({ json: { licence: { name: 'CC BY 4.0', url: 'creativecommons.org' } } }),
    ).toEqual(['book.json: no licence with a name and a link']);
  });

  it('takes a book with no edition, but not an edition that is no text', () => {
    expect(errorsOf({ json: { edition: undefined } })).toEqual([]);
    expect(errorsOf({ json: { edition: 3 } })).toEqual(['book.json: an edition must be a text']);
  });

  it('takes a publisher, a name', () => {
    expect(errorsOf({ json: { publisher: 'Franklin, Beedle & Associates' } })).toEqual([]);
    expect(errorsOf({ json: { publisher: ' ' } })).toEqual([
      'book.json: the publisher must be a name',
    ]);
    expect(errorsOf({ json: { publisher: ['Apress'] } })).toEqual([
      'book.json: the publisher must be a name',
    ]);
  });

  it('takes a code licence of its own, with a name and a link', () => {
    const mit = { name: 'MIT License', url: 'https://mit-license.org/' };
    expect(errorsOf({ json: { codeLicence: mit } })).toEqual([]);
    expect(errorsOf({ json: { codeLicence: { name: 'MIT License' } } })).toEqual([
      'book.json: the code licence needs a name and a link',
    ]);
    expect(errorsOf({ json: { codeLicence: { ...mit, year: 2024 } } })).toEqual([
      'book.json: codeLicence: unknown key "year"',
    ]);
  });

  it('fails without a source, or one without its version', () => {
    expect(errorsOf({ json: { source: undefined } })).toEqual([
      'book.json: no source with a link and a version',
    ]);
    expect(errorsOf({ json: { source: { url: 'https://example.org/book' } } })).toEqual([
      'book.json: no source with a link and a version',
    ]);
  });

  it('fails on a missing chapter file, a chapter without its address and a file no chapter uses', () => {
    expect(errorsOf({ files: { 'two.md': null } })).toEqual([
      'two.md is missing',
      'one.md:5: the link "two.md#loops" leads to no chapter of the book',
    ]);
    const chapters = [{ name: 'one', title: 'One' }, BOOK_JSON.chapters[1]];
    expect(errorsOf({ json: { chapters } })).toEqual([
      'book.json: chapter 1: no address in the original',
    ]);
    expect(errorsOf({ files: { 'three.md': '# Three\n' } })).toEqual([
      'three.md is not part of the book: no chapter shows it',
    ]);
  });

  it('fails on a book or chapter name that is not lowercase ASCII with dashes', () => {
    expect(errorsOf({ name: 'Small_Book' })).toEqual([
      'the folder name is not lowercase ASCII with dashes',
    ]);
    const chapters = [{ ...BOOK_JSON.chapters[0], name: 'Capitolul-ă' }, BOOK_JSON.chapters[1]];
    expect(errorsOf({ json: { chapters } })[0]).toBe(
      'book.json: chapter 1: the name "Capitolul-ă" is not lowercase ASCII with dashes',
    );
  });

  it('fails on a course that is not in the curriculum, and on an unknown key', () => {
    expect(errorsOf({ json: { course: 'cobol' } })).toEqual([
      'book.json: course "cobol" is not a course of the curriculum',
    ]);
    expect(errorsOf({ json: { license: 'MIT' } })).toEqual(['book.json: unknown key "license"']);
  });

  it('fails on a lesson link to a lesson, chapter or section that does not exist', () => {
    expect(errorsOf({ json: { lessons: [{ lesson: 'pointers', chapter: 'one' }] } })).toEqual([
      'book.json: lesson "pointers" is not a lesson of python',
    ]);
    expect(errorsOf({ json: { lessons: [{ lesson: 'print', chapter: 'three' }] } })).toEqual([
      'book.json: lesson "print" leads to no chapter, "three"',
    ]);
    expect(
      errorsOf({ json: { lessons: [{ lesson: 'print', chapter: 'one', section: 'loops' }] } }),
    ).toEqual(['book.json: lesson "print" leads to no section, "one#loops"']);
  });

  it('fails on a lesson linked twice', () => {
    const lessons = [
      { lesson: 'print', chapter: 'one' },
      { lesson: 'print', chapter: 'two' },
    ];
    expect(errorsOf({ json: { lessons } })).toEqual(['book.json: lesson "print" is linked twice']);
  });

  it('fails on a link between chapters that leads nowhere', () => {
    expect(errorsOf({ files: { 'one.md': '# One\n\n## Printing\n\n[x](three.md)\n' } })).toEqual([
      'one.md:5: the link "three.md" leads to no chapter of the book',
    ]);
    expect(errorsOf({ files: { 'one.md': '# One\n\n## Printing\n\n[x](two.md#nope)\n' } })).toEqual(
      ['one.md:5: the link "two.md#nope" leads to no section'],
    );
    expect(errorsOf({ files: { 'one.md': '# One\n\n## Printing\n\n[x](#nope)\n' } })).toEqual([
      'one.md:5: the link "#nope" leads to no section',
    ]);
    expect(errorsOf({ files: { 'one.md': '# One\n\n## Printing\n\n[x](two.html)\n' } })).toEqual([
      'one.md:5: the link "two.html" leads to no chapter of the book',
    ]);
    expect(
      errorsOf({ files: { 'one.md': '# One\n\n## Printing\n\n[x](two.md#loops#x)\n' } }),
    ).toEqual(['one.md:5: the link "two.md#loops#x" leads to no section']);
  });

  it('follows a link to a heading in other letters, or to a picture of a later chapter', () => {
    const files = {
      'one.md': '# One\n\n## Printing\n\n[x](two.md#café-au-lait) and ![a](pics/cup.svg "A cup")\n',
      'two.md': '# Two\n\n## Café au lait\n\n## Loops\n\n[the cup](one.md#cup)\n',
      'pics/cup.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>',
    };
    expect(errorsOf({ files })).toEqual([]);
  });

  it('allows <br> in a table cell and no other HTML', () => {
    const table = '| a | b |\n| - | - |\n| one<br>two | three<br/>four |\n';
    expect(errorsOf({ files: { 'two.md': `# Two\n\n## Loops\n\n${table}` } })).toEqual([]);
    expect(errorsOf({ files: { 'two.md': '# Two\n\n## Loops\n\none<br>two\n' } })).toEqual([
      'two.md:5: HTML is not allowed, only <br> in a table cell: <br>',
    ]);
    expect(
      errorsOf({ files: { 'two.md': '# Two\n\n## Loops\n\n| a |\n| - |\n| <b>x</b> |\n' } }),
    ).toEqual([
      'two.md:7: HTML is not allowed, only <br> in a table cell: <b>',
      'two.md:7: HTML is not allowed, only <br> in a table cell: </b>',
    ]);
    expect(errorsOf({ files: { 'two.md': '# Two\n\n## Loops\n\n<!-- note -->\n' } })).toEqual([
      'two.md:5: HTML is not allowed, only <br> in a table cell: <!-- note -->',
    ]);
  });

  it('checks pictures: a file of the book, one the reader shows, not named like a heading', () => {
    const chapter = (picture: string) => ({ 'two.md': `# Two\n\n## Loops\n\n![a](${picture})\n` });
    expect(errorsOf({ files: chapter('missing.png') })).toEqual([
      'two.md:5: the picture "missing.png" is missing',
    ]);
    expect(errorsOf({ files: chapter('https://example.org/a.png') })).toEqual([
      'two.md:5: the picture "https://example.org/a.png" must be a file of the book',
    ]);
    expect(errorsOf({ files: chapter('../a.png') })).toEqual([
      'two.md:5: the picture "../a.png" must be a file of the book',
    ]);
    expect(errorsOf({ files: { ...chapter('a.eps'), 'a.eps': 'x' } })).toEqual([
      'two.md:5: "a.eps" is not a picture the reader shows',
      'a.eps is not part of the book: no chapter shows it',
    ]);
    expect(errorsOf({ files: { ...chapter('loops.png'), 'loops.png': 'x' } })).toEqual([
      'two.md:5: the picture "loops.png" has the id of a heading, "loops"',
    ]);
  });

  it('gives every picture of a chapter an id of its own', () => {
    const files = {
      'two.md': '# Two\n\n## Loops\n\n![a](a/fig.png)\n\n![b](b/fig.png)\n\n![c](a/fig.png)\n',
      'a/fig.png': 'x',
      'b/fig.png': 'x',
    };
    expect(errorsOf({ files })).toEqual([
      'two.md:7: the picture "b/fig.png" has the id of "a/fig.png", "fig"',
      'two.md:9: the picture "a/fig.png" is shown twice in the chapter',
    ]);
    // In two chapters the same picture is fine: each has ids of its own
    const twice = {
      'one.md': '# One\n\n## Printing\n\n![a](a/fig.png)\n',
      'two.md': '# Two\n\n## Loops\n\n![a](a/fig.png)\n',
      'a/fig.png': 'x',
    };
    expect(errorsOf({ files: twice })).toEqual([]);
  });

  it('refuses a picture written by reference, inside or outside the book', () => {
    const chapter = (address: string) => ({
      'two.md': `# Two\n\n## Loops\n\n![a][r]\n\n[r]: ${address}\n`,
    });
    expect(errorsOf({ files: chapter('https://example.org/a.png') })).toEqual([
      'two.md:5: the picture "a" is written by reference: write ![alt](file)',
    ]);
    expect(errorsOf({ files: { ...chapter('pics/a.svg'), 'pics/a.svg': 'x' } })).toEqual([
      'two.md:5: the picture "a" is written by reference: write ![alt](file)',
      'pics/a.svg is not part of the book: no chapter shows it',
    ]);
    expect(
      errorsOf({
        files: { 'two.md': '# Two\n\n## Loops\n\n![a][r] and [b][r]\n\n[r]: nowhere.md\n' },
      }),
    ).toEqual([
      'two.md:5: the picture "a" is written by reference: write ![alt](file)',
      'two.md:7: the link "nowhere.md" leads to no chapter of the book',
    ]);
  });

  it('knows the notes and what a code block may say after its language', () => {
    const chapter = (text: string) => ({ 'two.md': `# Two\n\n## Loops\n\n${text}\n` });
    expect(
      errorsOf({
        files: chapter('> [!TIP] Hints\n> Try it.\n\n```c numbers=10 title="Thread A"\nx;\n```'),
      }),
    ).toEqual([]);
    expect(errorsOf({ files: chapter('> [!HINT]\n> Try it.') })).toEqual([
      'two.md:5: [!HINT] is not a note: NOTE, TIP, IMPORTANT, WARNING, CAUTION',
    ]);
    expect(errorsOf({ files: chapter('```c lines\nx;\n```') })).toEqual([
      'two.md:5: a code block says "lines": only numbers, numbers=<n> and title="..."',
    ]);
    expect(errorsOf({ files: chapter('``` numbers\nx;\n```') })).toEqual([
      'two.md:5: a code block with line numbers or a title but no language: write `text`',
    ]);
  });

  it('reads a live example and publishes the pictures its page names', () => {
    const demo = (json: unknown, after = '') => ({
      'two.md': `# Two\n\n## Loops\n\n\`\`\`demo${after}\n${JSON.stringify(json)}\n\`\`\`\n`,
    });
    const page = {
      html: '<img src="/images/dog.jpg" alt="A dog">',
      css: '.box { background: url("images/tulip.gif"); }',
      tab: 'css',
    };
    const dir = makeBook({
      files: { ...demo(page), 'images/dog.jpg': 'x', 'images/tulip.gif': 'x' },
    });
    const { checked, errors } = checkBook(dir, COURSES);
    expect(errors).toEqual([]);
    expect(checked?.files).toEqual(expect.arrayContaining(['images/dog.jpg', 'images/tulip.gif']));
    expect(errorsOf({ files: demo(page) })).toEqual([
      'two.md:5: the demo\'s picture "images/dog.jpg" is missing',
      'two.md:5: the demo\'s picture "images/tulip.gif" is missing',
    ]);
    expect(
      errorsOf({ files: demo({ html: '', css: 'p { background: url(%2e%2e/%2e%2e/x.png) }' }) }),
    ).toEqual(['two.md:5: the demo\'s picture "../../x.png" must be a file of the book']);
    expect(errorsOf({ files: demo({ html: '<video src="v.webm"></video>', css: '' }) })).toEqual([
      'two.md:5: the demo names "v.webm", not a picture the reader shows',
    ]);
    expect(errorsOf({ files: demo({ html: '<p>x</p>' }) })).toEqual([
      'two.md:5: a demo needs its html and its css, each a text (empty when it has none)',
    ]);
    expect(errorsOf({ files: demo({ html: '', css: '', js: 'x' }) })).toEqual([
      'two.md:5: a demo has no "js": only html, css and tab',
    ]);
    expect(errorsOf({ files: demo({ html: '', css: '', tab: 'js' }) })).toEqual([
      'two.md:5: a demo opens on its html or its css tab',
    ]);
    expect(errorsOf({ files: demo({ html: '', css: '' }, ' numbers') })).toEqual([
      'two.md:5: a demo says nothing after its fence',
    ]);
    expect(
      errorsOf({ files: { 'two.md': '# Two\n\n## Loops\n\n```demo\n<p>x</p>\n```\n' } }),
    ).toEqual(['two.md:5: a demo holds JSON: {"html": "...", "css": "...", "tab": "css"}']);
  });

  it("takes a chapter's number as the book writes it, once", () => {
    const numbered = (one: unknown, two: unknown) => ({
      chapters: [
        { ...BOOK_JSON.chapters[0], number: one },
        { ...BOOK_JSON.chapters[1], number: two },
      ],
    });
    expect(errorsOf({ json: numbered('1', 'A') })).toEqual([]);
    expect(errorsOf({ json: numbered(1, 'one') })).toEqual([
      'book.json: chapter 1: the number must be as the book writes it, as "1" or "A"',
      'book.json: chapter 2: the number must be as the book writes it, as "1" or "A"',
    ]);
    expect(errorsOf({ json: numbered('2', '2') })).toEqual([
      "book.json: chapter 2: number 2 is another chapter's",
    ]);
  });

  it('keeps the chapters of a part together', () => {
    const chapters = [
      { ...BOOK_JSON.chapters[0], part: 'A' },
      { ...BOOK_JSON.chapters[1], part: 'B' },
      { name: 'three', title: 'Three', original: 'https://example.org/3', part: 'A' },
    ];
    expect(errorsOf({ json: { chapters }, files: { 'three.md': '# Three\n' } })).toEqual([
      `book.json: chapter 3: the chapters of part "A" don't follow each other`,
    ]);
  });

  it('reads math only in a book that turns it on', () => {
    const files = { 'two.md': '# Two\n\n## Loops\n\n$$\n<b>x</b>\n$$\n' };
    expect(errorsOf({ json: { math: true }, files })).toEqual([]);
    expect(errorsOf({ files })).toEqual([
      'two.md:6: HTML is not allowed, only <br> in a table cell: <b>',
      'two.md:6: HTML is not allowed, only <br> in a table cell: </b>',
    ]);
    expect(errorsOf({ json: { math: 'yes' } })).toEqual(['book.json: math must be true or false']);
  });

  it('names a picture by its file', () => {
    expect(pictureId('pics/Fig 1.2.svg')).toBe('fig-12');
  });
});

describe('checkBooks', () => {
  it('fails on a lesson that links to two books', () => {
    const first = makeBook({ name: 'first-book' });
    makeBook({ name: 'second-book', root: path.dirname(first) });
    expect(checkBooks(path.dirname(first), COURSES).errors).toEqual([
      'books/second-book: the lesson python/print already links to first-book',
    ]);
  });

  // One test per book, so each stays under the time limit as books are added;
  // the build runs checkBooks on them all, a lesson linked from two books too
  const repoBooks = fs
    .readdirSync(BOOKS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  it.each(repoBooks)('finds no problem in the book %s of the repo', (name) => {
    expect(checkBook(path.join(BOOKS_DIR, name), courseLessons(courses, lessons)).errors).toEqual(
      [],
    );
  });

  // The sample book the reader's tests read, which the site doesn't publish
  it('finds no problem in the sample book of the test fixtures', () => {
    const fixtures = path.join(import.meta.dirname, 'test-fixtures', 'books');
    const result = checkBooks(fixtures, courseLessons(courses, lessons));
    expect(result.errors).toEqual([]);
    expect(result.books.map((book) => book.name)).toEqual(['sample-book']);
  });
});
