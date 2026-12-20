import GithubSlugger from 'github-slugger';
import type { Properties } from 'hast';
import type { Nodes, Paragraph, PhrasingContent, Root, RootContent } from 'mdast';
import { visit, SKIP } from 'unist-util-visit';
import { BOOK_HEADING_ID, BOOK_NOTE_KINDS } from '@cyberstars/shared/books';

// What a book's chapter needs before it is drawn, done on its Markdown tree
// with the same rules as the book's check (packages/content/books.ts), so a
// link the check passed leads to an id the page has: heading ids made the
// GitHub way, a picture's id from its file name, notes from GitHub's alert
// marks, a picture alone in its paragraph as a figure with its caption, the
// code's line numbers and title, links between chapters as the reader's
// addresses, and no HTML but a line break in a table cell. A translated
// chapter's headings end with the English ones' ids (` {#id}`), which become
// their ids and are not shown.

export type BookNoteKind = (typeof BOOK_NOTE_KINDS)[number];

const NOTE_MARK = /^\[!([A-Za-z]+)\][ \t]*/;
const BREAK = /^<br\s*\/?>$/i;
const OUTSIDE_LINK = /^(https?:|mailto:)/;
const CODE_NUMBERS = /(?:^|\s)numbers(?:=(\d+))?(?=\s|$)/;
const CODE_TITLE = /(?:^|\s)title="([^"]*)"/;
const CODE_TITLES = /(?:^|\s)title="[^"]*"/g;

// The text of a piece of a chapter, as the check reads it: words, code and a
// formula's source. A heading's id is made from it
function nodeText(node: Nodes): string {
  if ('value' in node && node.type !== 'html') return node.value;
  if ('children' in node) return node.children.map((child) => nodeText(child as Nodes)).join('');
  return '';
}

// A picture's id: its file name without the folder and extension, as the
// check makes it
export function pictureId(file: string): string {
  const name = file.split('/').pop() ?? file;
  const dot = name.lastIndexOf('.');
  return new GithubSlugger().slug(dot > 0 ? name.slice(0, dot) : name);
}

// The reader's address for a link a chapter holds: another chapter's file
// becomes its page, a section the same page's, an outside link stays. The
// query (`?lang=en`, the English text read in the Romanian interface) goes
// with every address in the book, so its links keep the text's language
export function chapterHref(url: string, book: string, query = ''): string {
  if (OUTSIDE_LINK.test(url)) return url;
  if (url.startsWith('#')) return `${query}${url}`;
  const cut = url.indexOf('#');
  const file = cut === -1 ? url : url.slice(0, cut);
  const hash = cut === -1 ? '' : url.slice(cut);
  if (!file.endsWith('.md')) return url;
  return `/books/${book}/${file.slice(0, -'.md'.length)}${query}${hash}`;
}

// A translated heading's id, cut off its end: the id, or null when it has none
function takeHeadingId(heading: Extract<RootContent, { type: 'heading' }>): string | null {
  const found = BOOK_HEADING_ID.exec(nodeText(heading));
  if (!found) return null;
  // The id is read as the heading's text (an escaped `\_` is `_`), and cut
  // off the text at its end
  let left = found[0].length;
  for (let i = heading.children.length - 1; i >= 0 && left > 0; i--) {
    const child = heading.children[i];
    if (child.type !== 'text') break;
    const cut = Math.min(left, child.value.length);
    child.value = child.value.slice(0, child.value.length - cut);
    left -= cut;
    if (!child.value) heading.children.splice(i, 1);
  }
  return found[1];
}

function setData(node: Nodes, hName: string | undefined, hProperties: Properties) {
  const data = (node.data ??= {});
  if (hName) data.hName = hName;
  data.hProperties = { ...data.hProperties, ...hProperties };
}

// Text nodes next to each other become one, so a mark cut into several pieces
// reads whole
function mergeTexts(children: PhrasingContent[]): PhrasingContent[] {
  const merged: PhrasingContent[] = [];
  for (const child of children) {
    const last = merged[merged.length - 1];
    if (child.type === 'text' && last?.type === 'text') {
      merged[merged.length - 1] = { ...last, value: last.value + child.value };
    } else {
      merged.push(child);
    }
  }
  return merged;
}

// A quote that opens with `[!KIND]` becomes a note: its first line after the
// mark is the title (empty for the kind's own name), the rest its text
function makeNote(quote: Extract<RootContent, { type: 'blockquote' }>) {
  const first = quote.children[0];
  if (first?.type !== 'paragraph') return;
  const children = mergeTexts(first.children);
  const head = children[0];
  if (head?.type !== 'text') return;
  const mark = NOTE_MARK.exec(head.value);
  const kind = mark?.[1] as BookNoteKind | undefined;
  if (!mark || !kind || !BOOK_NOTE_KINDS.includes(kind)) return;
  const rest: PhrasingContent[] = [{ ...head, value: head.value.slice(mark[0].length) }];
  rest.push(...children.slice(1));
  // The title runs to the first line's end
  const title: PhrasingContent[] = [];
  const body: PhrasingContent[] = [];
  let inTitle = true;
  for (const child of rest) {
    if (!inTitle) {
      body.push(child);
    } else if (child.type === 'break') {
      inTitle = false;
    } else if (child.type === 'text' && child.value.includes('\n')) {
      const cut = child.value.indexOf('\n');
      if (cut > 0) title.push({ type: 'text', value: child.value.slice(0, cut) });
      const after = child.value.slice(cut + 1);
      if (after) body.push({ type: 'text', value: after });
      inTitle = false;
    } else {
      title.push(child);
    }
  }
  const named = title.filter((child) => child.type !== 'text' || child.value.trim() !== '');
  const titleLine: Paragraph = { type: 'paragraph', children: named };
  setData(titleLine, 'p', { className: ['book-note-title'], dataNote: kind });
  const parts: Paragraph[] = [titleLine];
  if (body.length) parts.push({ ...first, children: body });
  quote.children.splice(0, 1, ...parts);
  setData(quote, 'aside', {
    className: ['book-note', `book-note-${kind.toLowerCase()}`],
    dataNote: kind,
  });
}

export function remarkBook({
  book,
  translated = false,
  query = '',
}: {
  book: string;
  // A chapter of a translation, whose headings carry their ids
  translated?: boolean;
  query?: string;
}) {
  return (tree: Root) => {
    const slugger = new GithubSlugger();
    visit(tree, (node, index, parent) => {
      switch (node.type) {
        case 'heading': {
          const id = translated ? takeHeadingId(node) : slugger.slug(nodeText(node));
          if (id !== null) setData(node, undefined, { id });
          return;
        }
        case 'blockquote':
          makeNote(node);
          return;
        case 'paragraph': {
          // A picture alone in its paragraph is a figure, its title the caption
          const parts = node.children.filter(
            (child) => !(child.type === 'text' && child.value.trim() === ''),
          );
          const picture = parts[0];
          if (parts.length !== 1 || picture.type !== 'image') return;
          node.children = [picture];
          if (picture.title) {
            const caption: PhrasingContent = {
              type: 'emphasis',
              children: [{ type: 'text', value: picture.title }],
            };
            setData(caption, 'figcaption', {});
            node.children.push(caption);
          }
          setData(node, 'figure', { className: ['book-figure'] });
          return;
        }
        case 'image': {
          const file = node.url;
          setData(node, undefined, { id: pictureId(file) });
          node.url = `/books/${book}/${file}`;
          // Its title is the figure's caption, not a tooltip
          node.title = null;
          return;
        }
        case 'code': {
          const meta = node.meta ?? '';
          // A title's words never count as the numbers mark
          const numbers = CODE_NUMBERS.exec(meta.replace(CODE_TITLES, ' '));
          const title = CODE_TITLE.exec(meta);
          setData(node, undefined, {
            dataLang: node.lang ?? 'text',
            ...(numbers ? { dataStart: Number(numbers[1] ?? 1) } : {}),
            ...(title ? { dataTitle: title[1] } : {}),
          });
          return;
        }
        case 'link':
        case 'definition':
          node.url = chapterHref(node.url, book, query);
          return;
        case 'html':
          // Only a line break in a table cell is drawn; the check refuses any
          // other HTML, and a stray one shows nothing
          if (parent && index !== undefined) {
            if (BREAK.test(node.value.trim()) && parent.type === 'tableCell') {
              parent.children.splice(index, 1, { type: 'break' });
            } else {
              parent.children.splice(index, 1);
              return [SKIP, index];
            }
          }
          return;
      }
    });
  };
}
