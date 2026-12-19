// What the converters of books written in Pandoc's Markdown share (#830):
// Beej's guides and The Little Book of Semaphores. Pandoc reads the source
// into its tree, the converter changes the tree into what a chapter may hold
// (CLAUDE.md, Books) and Pandoc writes it back as Markdown, so its quotes,
// dashes, footnotes, tables and math come out as they do online, where
// Pandoc built the book too. Pandoc runs in Docker, pinned to one image, so
// running a converter again writes the same files.
import { spawnSync } from 'child_process';
import fs from 'fs';
import net from 'net';
import os from 'os';
import path from 'path';
import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { headingText } from '../books.js';

// A slow network answers past Node's 250 ms for each address it tries
net.setDefaultAutoSelectFamilyAttemptTimeout(2000);

// pandoc 3.6.4
const PANDOC_IMAGE =
  'pandoc/core:3.6@sha256:5b8a29d9b70d5d8ca766e5d1dcfc41916b23ab79276a80527be70516110f4c1e';

// What Pandoc writes: CommonMark with GitHub's footnotes, tables and task
// lists, and math between dollars
const WRITER = 'commonmark+footnotes+pipe_tables+tex_math_dollars+strikeout+task_lists';

// Pulls the image once, before the first run: `docker run` would write the
// pull's progress on stderr, which `pandoc` takes as Pandoc's own warnings
let pulled = false;
function pullImage() {
  if (pulled) return;
  const have = spawnSync('docker', ['image', 'inspect', PANDOC_IMAGE], { stdio: 'ignore' });
  if (have.error) throw have.error;
  if (have.status !== 0) {
    const pull = spawnSync('docker', ['pull', '--quiet', PANDOC_IMAGE], { encoding: 'utf8' });
    if (pull.error) throw pull.error;
    if (pull.status !== 0) throw new Error(`docker pull ${PANDOC_IMAGE}: ${pull.stderr}`);
  }
  pulled = true;
}

// Runs Pandoc on a text; `dir`, when given, is its working folder, for the
// files the text names (a bibliography)
export function pandoc(args: string[], input: string, dir?: string): string {
  pullImage();
  const docker = ['run', '--rm', '-i', '--pull=never'];
  if (dir) docker.push('-v', `${dir}:/data:ro`, '-w', '/data');
  const run = spawnSync('docker', [...docker, PANDOC_IMAGE, ...args], {
    input,
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
  });
  if (run.error) throw run.error;
  if (run.status !== 0) throw new Error(`pandoc ${args.join(' ')}: ${run.stderr}`);
  if (run.stderr.trim()) throw new Error(`pandoc ${args.join(' ')} warns: ${run.stderr}`);
  return run.stdout;
}

// Pandoc's tree, as its JSON has it: every node a `t` and its content `c`,
// whose shape depends on the kind of node
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Content = any;
export interface Node {
  t: string;
  c?: Content;
}
export interface Doc {
  'pandoc-api-version': number[];
  meta: Record<string, unknown>;
  blocks: Node[];
}

// Reads a text into Pandoc's tree; a later -f in `args` reads another
// flavour of Markdown
export function readDoc(text: string, args: string[] = [], dir?: string): Doc {
  return JSON.parse(pandoc(['-f', 'markdown', '-t', 'json', ...args], text, dir)) as Doc;
}

function writeMarkdown(doc: Doc): string {
  return pandoc(['-f', 'json', '-t', WRITER, '--wrap=preserve'], JSON.stringify(doc));
}

const INLINES = new Set([
  'Str',
  'Emph',
  'Underline',
  'Strong',
  'Strikeout',
  'Superscript',
  'Subscript',
  'SmallCaps',
  'Quoted',
  'Cite',
  'Code',
  'Space',
  'SoftBreak',
  'LineBreak',
  'Math',
  'RawInline',
  'Link',
  'Image',
  'Note',
  'Span',
]);

const isNode = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && typeof (value as Node).t === 'string';

// Every list of nodes in a tree, its inner lists first, through `change`,
// which gives the list that takes its place
export function mapLists(
  value: Content,
  change: (list: Node[], inline: boolean) => Node[],
): Content {
  if (Array.isArray(value)) {
    const inner = value.map((item) => mapLists(item, change));
    if (inner.length && inner.every(isNode)) return change(inner, INLINES.has(inner[0].t));
    return inner;
  }
  if (typeof value === 'object' && value !== null) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = mapLists(item, change);
    return out;
  }
  return value;
}

// Every node of a tree, in the order it reads
export function eachNode(value: Content, visitor: (node: Node) => void): void {
  if (Array.isArray(value)) {
    value.forEach((item) => eachNode(item, visitor));
  } else if (typeof value === 'object' && value !== null) {
    if (isNode(value)) visitor(value);
    Object.values(value).forEach((item) => eachNode(item, visitor));
  }
}

// The text of a list of inlines as it reads: words, code and formulas, the
// quotes as the reader sees them; a footnote's words left out
export function plain(inlines: Node[]): string {
  return inlines
    .map((node): string => {
      switch (node.t) {
        case 'Str':
          return node.c;
        case 'Code':
        case 'Math':
          return node.c[1];
        case 'Space':
        case 'SoftBreak':
        case 'LineBreak':
          return ' ';
        case 'Quoted':
          return node.c[0].t === 'DoubleQuote' ? `“${plain(node.c[1])}”` : `‘${plain(node.c[1])}’`;
        case 'Note':
        case 'RawInline':
          return '';
        case 'Link':
        case 'Image':
        case 'Span':
        case 'Cite':
          // Each holds its words second, after its attributes or citations
          return plain(node.c[1]);
        default:
          return Array.isArray(node.c) ? plain(node.c.filter(isNode)) : '';
      }
    })
    .join('');
}

const blank = (node: Node) => node.t === 'Space' || node.t === 'SoftBreak';

// A list of inlines with the space that a dropped piece left behind folded:
// one space or line end between words, none at the ends
function tidyInlines(list: Node[], trim: boolean): Node[] {
  const out: Node[] = [];
  for (const node of list) {
    if (node.t === 'Str' && node.c === '') continue;
    const last = out[out.length - 1];
    if (blank(node) && last && blank(last)) {
      if (node.t === 'SoftBreak') out[out.length - 1] = node;
      continue;
    }
    out.push(node);
  }
  if (trim) {
    while (out.length && blank(out[0])) out.shift();
    // A line break that ends a paragraph breaks nothing
    while (out.length && (blank(out[out.length - 1]) || out[out.length - 1].t === 'LineBreak')) {
      out.pop();
    }
  }
  return out;
}

// The inlines that wrap a list of inlines, by where the list is in `c`:
// the whole of it, or its second item
const STYLES = new Set([
  'Emph',
  'Strong',
  'Strikeout',
  'Underline',
  'Superscript',
  'Subscript',
  'SmallCaps',
]);
const WRAPPERS_AT_1 = new Set(['Span', 'Link', 'Quoted']);

// The space at either end of a wrapper's words moved out of it: Markdown
// reads `* foo*` and `**x **` as plain text with asterisks. A style with
// nothing left in it goes
function spaceOut(list: Node[]): Node[] {
  return list.flatMap((node): Node[] => {
    const at1 = WRAPPERS_AT_1.has(node.t);
    if (!at1 && !STYLES.has(node.t)) return [node];
    const words: Node[] = at1 ? node.c[1] : node.c;
    let start = 0;
    let end = words.length;
    while (start < end && blank(words[start])) start++;
    while (end > start && blank(words[end - 1])) end--;
    if (start === 0 && end === words.length) return [node];
    const inner = words.slice(start, end);
    const kept = at1
      ? [{ ...node, c: [node.c[0], inner, ...node.c.slice(2)] }]
      : inner.length
        ? [{ ...node, c: inner }]
        : [];
    return [...words.slice(0, start), ...kept, ...words.slice(end)];
  });
}

// The blocks that hold a list of inlines of their own
const INLINE_BLOCKS = new Set(['Para', 'Plain']);

// Drops the pieces `drop` names, then the space and the paragraphs they
// leave empty
export function dropPieces(blocks: Node[], drop: (node: Node) => boolean): Node[] {
  return mapLists(blocks, (list, inline) => {
    const kept = list.filter((node) => !drop(node));
    if (inline) return tidyInlines(spaceOut(kept), false);
    return kept
      .map((node) => {
        if (INLINE_BLOCKS.has(node.t)) return { ...node, c: tidyInlines(node.c, true) };
        if (node.t === 'Header') {
          return { ...node, c: [node.c[0], node.c[1], tidyInlines(node.c[2], true)] };
        }
        return node;
      })
      .filter((node) => !(INLINE_BLOCKS.has(node.t) && node.c.length === 0));
  }) as Node[];
}

export const str = (text: string): Node => ({ t: 'Str', c: text });
export const raw = (text: string): Node => ({ t: 'RawBlock', c: ['commonmark', text] });

// A fence longer than Content run of backticks in the code
function fenced(info: string, text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}${info}\n${text.replace(/\n+$/, '')}\n${fence}`;
}

// A code block as the book format writes it: its language (`text` for
// none), `numbers` or `numbers=<n>` and `title="..."`
export function codeBlock(language: string, text: string, numbers?: number, title?: string) {
  const meta = [
    numbers === undefined ? '' : numbers === 1 ? 'numbers' : `numbers=${numbers}`,
    title === undefined ? '' : `title="${title}"`,
  ].filter(Boolean);
  if (title?.includes('"')) throw new Error(`a code title with a quote: ${title}`);
  return raw(fenced([language, ...meta].join(' '), text));
}

// Numbers the headings as Pandoc's --number-sections does: a counter per
// level, the chapters' over the whole book; `numbered` says which headings
// take one. Gives each heading its number, or none
export function numberHeadings(headers: { level: number; numbered: boolean }[]) {
  const counters: number[] = [];
  return headers.map(({ level, numbered }) => {
    if (!numbered) return undefined;
    counters[level - 1] = (counters[level - 1] ?? 0) + 1;
    counters.length = level;
    for (let i = 0; i < level; i++) counters[i] ??= 0;
    return counters.join('.');
  });
}

// A heading with its number in front, as online
export function numbered(header: Node, number: string | undefined): Node {
  if (number === undefined) return header;
  return {
    ...header,
    c: [header.c[0], header.c[1], [str(number), { t: 'Space' }, ...header.c[2]]],
  };
}

// A Markdown table from Pandoc's table: each cell's blocks written by
// `write` on one line, its line breaks as <br>
function tableText(table: Node, write: (blocks: Node[]) => string): string {
  const [, caption, colSpecs, head, bodies, foot] = table.c;
  if (caption[0] || caption[1].length) throw new Error('a table with a caption');
  const cellText = (cell: Content): string => {
    const [, , rowSpan, colSpan, blocks] = cell;
    if (rowSpan !== 1 || colSpan !== 1)
      throw new Error('a table cell over several rows or columns');
    return (
      write(blocks)
        .trim()
        .replace(/(\\| {2,})\n/g, '<br>')
        .replace(/\n\n+/g, '<br><br>')
        .replace(/\n/g, ' ')
        // Pandoc already writes a pipe of the text as \|; only the one in
        // code is bare
        .replace(/(?<!\\)\|/g, '\\|')
    );
  };
  const rowsOf = (rows: Content[]) => rows.map((row: Content) => row[1].map(cellText));
  const headRows = rowsOf(head[1]);
  const bodyRows = bodies.flatMap((body: Content) => rowsOf([...body[2], ...body[3]]));
  const footRows = rowsOf(foot[1]);
  if (headRows.length > 1) throw new Error('a table with several heading rows');
  const width = colSpecs.length;
  const header: string[] = headRows[0] ?? Array(width).fill('');
  const aligns = colSpecs.map(([align]: [Node]) => {
    switch (align.t) {
      case 'AlignLeft':
        return ':---';
      case 'AlignRight':
        return '---:';
      case 'AlignCenter':
        return ':---:';
      default:
        return '---';
    }
  });
  const line = (cells: string[]) => `| ${cells.join(' | ')} |`;
  return [line(header), line(aligns), ...[...bodyRows, ...footRows].map(line)].join('\n');
}

// A display formula on lines of its own, as the reader's parser wants a
// block of math
function displayMath(text: string): string {
  return text.replace(/^\$\$([\s\S]+?)\$\$[ \t]*$/gm, (_m, formula: string) => {
    return `$$\n${formula.trim()}\n$$`;
  });
}

const parseBook = (text: string) =>
  unified().use(remarkParse).use(remarkGfm).use(remarkMath).parse(text) as Root;

// Every heading id of a written chapter, in order, as the reader and
// `checkBooks` make them
export function headingIds(text: string): { id: string; text: string; depth: number }[] {
  const slugger = new GithubSlugger();
  const out: { id: string; text: string; depth: number }[] = [];
  visit(parseBook(text), 'heading', (node: Heading) => {
    const words = headingText(node);
    out.push({ id: slugger.slug(words), text: words, depth: node.depth });
  });
  return out;
}

// The text, code left out: fenced blocks and inline code
export const prose = (text: string) =>
  text.replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1$/gm, '').replace(/`[^`\n]*`/g, '');

// A request tried again, a second apart, when the network drops it
async function fetchAgain(url: string, init?: RequestInit): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, init);
      if (response.ok || attempt === 3) return response;
    } catch (error) {
      if (attempt === 3) throw error;
    }
    await new Promise((done) => setTimeout(done, 1000));
  }
}

// The files of a repo at a commit, downloaded into a new folder of the
// system's temporary one
export async function downloadRepo(repo: string, commit: string, files: string[]) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'book-'));
  for (const file of files) {
    const url = `https://raw.githubusercontent.com/${repo}/${commit}/${file}`;
    const response = await fetchAgain(url);
    if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
    const target = path.join(dir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, Buffer.from(await response.arrayBuffer()));
  }
  return dir;
}

// The files of a repo's folder at a commit, by GitHub's API
export async function listRepo(repo: string, commit: string, folder: string): Promise<string[]> {
  const url = `https://api.github.com/repos/${repo}/contents/${folder}?ref=${commit}`;
  const response = await fetchAgain(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
  const entries = (await response.json()) as { name: string; type: string }[];
  return entries.filter((entry) => entry.type === 'file').map((entry) => `${folder}/${entry.name}`);
}

const FRAGMENT = 'CYBERSTARS-FRAGMENT';

// Several lists of blocks written in one run of Pandoc, each on its own
function writeFragments(api: number[], fragments: Node[][]): string[] {
  if (!fragments.length) return [];
  eachNode(fragments, (node) => {
    if (node.t === 'Note') throw new Error('a footnote inside a fragment');
  });
  const blocks = fragments.flatMap((fragment) => [raw(FRAGMENT), ...fragment]);
  const text = writeMarkdown({ 'pandoc-api-version': api, meta: {}, blocks });
  const parts = text.split(new RegExp(`^${FRAGMENT}\\n`, 'm')).slice(1);
  if (parts.length !== fragments.length) throw new Error('a fragment was lost on the way');
  return parts;
}

// Where a link inside the book leads: a chapter, and one of its headings by
// its place among them (none for the chapter itself)
export interface LinkTarget {
  chapter: string;
  heading?: number;
}

interface Chapter {
  name: string;
  blocks: Node[];
}

// A display formula inside a paragraph, which online breaks it, as a
// block of its own between the paragraph's two halves
function splitDisplayMath(blocks: Node[]): Node[] {
  return mapLists(blocks, (list, inline) => {
    if (inline) return list;
    return list.flatMap((node) => {
      if (node.t !== 'Para' && node.t !== 'Plain') return [node];
      const out: Node[] = [];
      let words: Node[] = [];
      const flush = () => {
        const tidy = tidyInlines(words, true);
        if (tidy.length) out.push({ t: node.t, c: tidy });
        words = [];
      };
      for (const piece of node.c as Node[]) {
        if (piece.t === 'Math' && piece.c[0].t === 'DisplayMath') {
          flush();
          out.push(raw(`$$\n${piece.c[1].trim()}\n$$`));
        } else {
          words.push(piece);
        }
      }
      flush();
      return out;
    });
  }) as Node[];
}

const LINK = 'cyberstars-link:';
const NOTE_TOKEN = 'CYBERSTARSNOTE';
const NOTES_MARK = 'CYBERSTARS-NOTES';

// The marks of a table's footnotes, from their paragraph before it, into
// its cells, one after another; a table in a quote has its prefix
function cellNotes(text: string): string {
  const notes = new RegExp(
    `^([> ]*)${NOTES_MARK}\\n[> ]*\\n[> ]*((?:\\[\\^\\d+\\])+)\\n[> ]*\\n`,
    'm',
  );
  let out = text;
  for (let found = notes.exec(out); found; found = notes.exec(out)) {
    const marks = found[2].match(/\[\^\d+\]/g)!;
    const before = out.slice(0, found.index);
    let after = out.slice(found.index + found[0].length);
    for (const mark of marks) {
      if (!after.includes(NOTE_TOKEN)) throw new Error('a footnote lost its cell');
      after = after.replace(NOTE_TOKEN, mark);
    }
    out = before + after;
  }
  if (out.includes(NOTE_TOKEN) || out.includes(NOTES_MARK))
    throw new Error('a footnote left behind');
  return out;
}

// Writes every chapter: its tables first, then the whole of it, and last
// the links inside the book, which need every chapter's heading ids;
// `resolve` says where a link leads, or undefined for an address outside
export function writeChapters(
  api: number[],
  chapters: Chapter[],
  resolve: (url: string, chapter: string) => LinkTarget | undefined,
): Map<string, string> {
  const targets: LinkTarget[] = [];
  const drafts = chapters.map((chapter) => {
    let blocks = mapLists(splitDisplayMath(chapter.blocks), (list, inline) => {
      if (!inline) return list;
      return list.map((node) => {
        if (node.t !== 'Link') return node;
        const target = resolve(node.c[2][0], chapter.name);
        if (!target) return node;
        targets.push(target);
        return {
          ...node,
          c: [node.c[0], node.c[1], [`${LINK}${targets.length - 1}`, node.c[2][1]]],
        };
      });
    }) as Node[];
    // Each table named in its own attributes, so it is found again after
    // mapLists has copied it
    // Each table named in its own attributes, so it is found again after
    // mapLists has copied it
    const tables: Node[] = [];
    eachNode(blocks, (node) => {
      if (node.t !== 'Table') return;
      node.c[0] = [`cyberstars-table-${tables.length}`, [], []];
      tables.push(node);
    });
    // A footnote in a cell is written apart, in a paragraph of its own just
    // before the table, so Pandoc numbers it with the chapter's; its mark
    // then takes the token's place in the cell
    const notes: Node[][] = tables.map(() => []);
    const cells: Node[][] = [];
    tables.forEach((table, k) => {
      const [, , , head, bodies, foot] = table.c;
      const rows = [...head[1], ...bodies.flatMap((b: Content) => [...b[2], ...b[3]]), ...foot[1]];
      for (const row of rows) {
        for (const cell of row[1]) {
          // The notes in the order they read: mapLists reaches a list inside
          // emphasis or a link before the words around it
          eachNode(cell[4], (node) => {
            if (node.t === 'Note') notes[k].push(node);
          });
          cell[4] = mapLists(cell[4], (list, inline) =>
            inline ? list.map((node) => (node.t === 'Note' ? str(NOTE_TOKEN) : node)) : list,
          );
          cells.push(cell[4]);
        }
      }
    });
    const written = writeFragments(api, cells);
    let next = 0;
    const tableTexts = tables.map((table) => tableText(table, () => written[next++]));
    blocks = mapLists(blocks, (list, inline) =>
      inline
        ? list
        : list.flatMap((node) => {
            if (node.t !== 'Table') return [node];
            const k = Number(node.c[0][0].split('-').pop());
            const table = raw(tableTexts[k]);
            if (!notes[k].length) return [table];
            return [raw(NOTES_MARK), { t: 'Para', c: notes[k] }, table];
          }),
    ) as Node[];
    let headings = 0;
    eachNode(blocks, (node) => {
      if (node.t === 'Header') headings++;
    });
    const text = cellNotes(
      displayMath(writeMarkdown({ 'pandoc-api-version': api, meta: {}, blocks })),
    );
    const ids = headingIds(text);
    if (ids.length !== headings) {
      throw new Error(`${chapter.name}: ${headings} headings became ${ids.length}`);
    }
    return { name: chapter.name, text, ids };
  });
  const byName = new Map(drafts.map((draft) => [draft.name, draft]));
  return new Map(
    drafts.map((draft) => [
      draft.name,
      draft.text.replace(new RegExp(`${LINK}(\\d+)`, 'g'), (_m, n: string) => {
        const target = targets[Number(n)];
        const to = byName.get(target.chapter);
        if (!to) throw new Error(`a link to the chapter ${target.chapter}, which isn't there`);
        if (!target.heading) {
          return target.chapter === draft.name ? `#${to.ids[0].id}` : `${target.chapter}.md`;
        }
        const id = to.ids[target.heading].id;
        return target.chapter === draft.name ? `#${id}` : `${target.chapter}.md#${id}`;
      }),
    ]),
  );
}
