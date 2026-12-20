// What the converters of the books (convert-*.ts) share: code fenced, the
// headings of a chapter with their ids as the reader makes them, a file
// downloaded, and the one change made to a book's text, its dashes written
// with a comma or a full stop by meaning, from a json the book keeps beside
// its converter.

import fs from 'fs';
import path from 'path';
import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { BOOK_LANGUAGES } from '@cyberstars/shared/books';
import { headingText } from '../books.js';

// A book's folder emptied for its converter to write again, but for its
// translations (`ro/`), which no converter writes
export function clearBook(dir: string): void {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    if ((BOOK_LANGUAGES as readonly string[]).includes(entry)) continue;
    fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
  }
}

// A fence longer than any run of backticks in the code, with what follows the
// language (`title="..."`) when there is some
export function fenced(language: string, text: string, meta = ''): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}${language}${meta ? ` ${meta}` : ''}\n${text.replace(/\n+$/, '')}\n${fence}`;
}

export async function download(url: string): Promise<Buffer> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
  return Buffer.from(await response.arrayBuffer());
}

export const parseChapter = (text: string, math = false) => {
  const parser = unified().use(remarkParse).use(remarkGfm);
  return (math ? parser.use(remarkMath) : parser).parse(text) as Root;
};

// Every heading of a chapter in order, with its id, made as the reader and
// `checkBooks` make them
export function headingsOf(tree: Root): { node: Heading; id: string; text: string }[] {
  const slugger = new GithubSlugger();
  return tree.children
    .filter((node): node is Heading => node.type === 'heading')
    .map((node) => ({ node, id: slugger.slug(headingText(node)), text: headingText(node) }));
}

// Each chapter's dashes, rewritten by meaning: the text holding one (once in
// the chapter) and the same text with a comma or a full stop
export type Dashes = Record<string, [from: string, to: string][]>;

export const readDashes = (file: string) => JSON.parse(fs.readFileSync(file, 'utf8')) as Dashes;

// The text, code left out: fenced blocks (indented ones in a list too, closed
// by a fence at least as long) and inline code
const prose = (text: string) =>
  text
    .replace(/^[ \t]*(`{3,})[^\n]*\n(?:[\s\S]*?\n)?[ \t]*\1`*[ \t]*$/gm, '')
    .replace(/`[^`\n]*`/g, '');

// A chapter with its dashes rewritten; refuses an edit that doesn't find its
// text exactly once, and a dash left in the prose (a table's `| --- |` row is
// no dash)
export function withoutDashes(dashes: Dashes, dash: string, chapter: string, text: string): string {
  let out = text;
  for (const [from, to] of dashes[chapter] ?? []) {
    const found = out.split(from).length - 1;
    if (found !== 1) throw new Error(`${chapter}: "${from}" is there ${found} times, not once`);
    out = out.replace(from, () => to);
  }
  const left = prose(out)
    .split('\n')
    .filter((line) => line.includes(dash) && !/^\|[\s|:-]+\|$/.test(line.trim()));
  if (left.length) throw new Error(`${chapter}: a dash is left: ${left[0]}`);
  return out;
}
