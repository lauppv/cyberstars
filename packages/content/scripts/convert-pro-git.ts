// Converts Pro Git, 2nd edition, by Scott Chacon and Ben Straub, into a book
// of books/pro-git/ (#832). Run it again whenever the book changes:
//
//   npm run books:pro-git -w @cyberstars/content
//
// It clones progit/progit2 at a pinned release, makes book/contributors.txt
// as the book's Rakefile does, reads progit.asc with Asciidoctor, which
// follows every include as the book's own build does, and writes each
// chapter as Markdown through a converter of its own, with its pictures.
// The chapters read as on git-scm.com: the front matter unnumbered, the
// chapters 1 to 10 and the appendices A1 to A3, sections numbered (2.1,
// A1.1), figures numbered across the book, index terms gone, references
// leading to their section. The text is not edited, but for its dashes:
// each ` -- ` and each spaced en dash is written with a comma, a full stop
// or brackets, as pro-git-dashes.json says. Running it again at the same
// release changes no file.
import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { ConverterBase, ConverterFactory, loadFile } from '@asciidoctor/core';
import GithubSlugger from 'github-slugger';
import type { Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { Book, BookChapter, BookLessonLink } from '@cyberstars/shared/books';
import { headingText, pictureId } from '../books.js';
import { clearBook } from './bookConvert.js';

const REPO = 'progit/progit2';
const TAG = '2.1.450';
const COMMIT = 'a013e3230a1207cfa5ae94d28ba7d2021063c337';
const ONLINE = 'https://git-scm.com/book/en/v2';
const PICTURES = 'pictures';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'books', 'pro-git');
// Each chapter's dashes, rewritten by meaning: the text holding one (once in
// the chapter) and the same text with a comma, a full stop or brackets
const DASHES = JSON.parse(
  fs.readFileSync(path.join(HERE, 'pro-git-dashes.json'), 'utf8'),
) as Record<string, [from: string, to: string][]>;

// Each chapter's page on git-scm.com: its first section's, which also shows
// the chapter's opening text. The front matter isn't online: its original
// is its file in the repo
const CHAPTER_PAGES: Record<string, string> = {
  'getting-started': 'Getting-Started-About-Version-Control',
  'git-basics': 'Git-Basics-Getting-a-Git-Repository',
  'git-branching': 'Git-Branching-Branches-in-a-Nutshell',
  'git-on-the-server': 'Git-on-the-Server-The-Protocols',
  'distributed-git': 'Distributed-Git-Distributed-Workflows',
  github: 'GitHub-Account-Setup-and-Configuration',
  'git-tools': 'Git-Tools-Revision-Selection',
  'customizing-git': 'Customizing-Git-Git-Configuration',
  'git-and-other-systems': 'Git-and-Other-Systems-Git-as-a-Client',
  'git-internals': 'Git-Internals-Plumbing-and-Porcelain',
  'git-in-other-environments': 'Appendix-A:-Git-in-Other-Environments-Graphical-Interfaces',
  'embedding-git-in-your-applications':
    'Appendix-B:-Embedding-Git-in-your-Applications-Command-line-Git',
  'git-commands': 'Appendix-C:-Git-Commands-Setup-and-Config',
};

const FRONT_MATTER: Record<string, string> = {
  'book-license': 'book/license.asc',
  'preface-by-scott-chacon': 'book/preface_schacon.asc',
  'preface-by-ben-straub': 'book/preface_ben.asc',
  dedications: 'book/dedication.asc',
  contributors: 'book/contributors.asc',
  introduction: 'book/introduction.asc',
};

// Each lesson that shows "Read more in the book": the lesson, the chapter's
// number and the heading of the section that explains the same idea, as its
// text reads without its number. Where two headings of a chapter read the
// same, the first is meant ("Client-Side Hooks": Git Hooks, not the policy)
const LESSON_LINKS: [lesson: string, chapter: string, section: string][] = [
  ['meet-git', '1', 'What is Git?'],
  ['git-config', '1', 'First-Time Git Setup'],
  ['config-levels', '1', 'First-Time Git Setup'],
  ['git-restore', '2', 'Undoing things with git restore'],
  ['restore-staged', '2', 'Undoing things with git restore'],
  ['git-status', '2', 'Checking the Status of Your Files'],
  ['git-add', '2', 'Tracking New Files'],
  ['gitignore', '2', 'Ignoring Files'],
  ['git-diff', '2', 'Viewing Your Staged and Unstaged Changes'],
  ['git-diff-staged', '2', 'Viewing Your Staged and Unstaged Changes'],
  ['git-commit', '2', 'Committing Your Changes'],
  ['commit-all', '2', 'Skipping the Staging Area'],
  ['git-rm', '2', 'Removing Files'],
  ['rm-cached', '2', 'Removing Files'],
  ['git-mv', '2', 'Moving Files'],
  ['git-log', '2', 'Viewing the Commit History'],
  ['log-graph', '2', 'Viewing the Commit History'],
  ['log-author', '2', 'Limiting Log Output'],
  ['log-since', '2', 'Limiting Log Output'],
  ['log-grep', '2', 'Limiting Log Output'],
  ['log-path', '2', 'Limiting Log Output'],
  ['git-alias', '2', 'Git Aliases'],
  ['git-init', '2', 'Initializing a Repository in an Existing Directory'],
  ['git-clone', '2', 'Cloning an Existing Repository'],
  ['git-tag', '2', 'Tagging'],
  ['fix-tag', '2', 'Tagging'],
  ['detached-head', '2', 'Checking out Tags'],
  ['git-remote', '2', 'Working with Remotes'],
  ['fetch-prune', '2', 'Working with Remotes'],
  ['git-fetch', '2', 'Fetching and Pulling from Your Remotes'],
  ['git-push', '2', 'Pushing to Your Remotes'],
  ['branch-delete', '3', 'Branch Management'],
  ['branch-merged', '3', 'Branch Management'],
  ['branch-rename', '3', 'Changing a branch name'],
  ['push-new-branch', '3', 'Pushing'],
  ['track-remote-branch', '3', 'Tracking Branches'],
  ['git-pull', '3', 'Pulling'],
  ['delete-remote-branch', '3', 'Deleting Remote Branches'],
  ['git-rebase', '3', 'The Basic Rebase'],
  ['pull-rebase', '3', 'Rebase When You Rebase'],
  ['release-branch', '3', 'Long-Running Branches'],
  ['git-branch', '3', 'Creating a New Branch'],
  ['git-switch', '3', 'Switching Branches'],
  ['switch-create', '3', 'Switching Branches'],
  ['merge-fast-forward', '3', 'Basic Branching'],
  ['merge-commit', '3', 'Basic Merging'],
  ['merge-conflict', '3', 'Basic Merge Conflicts'],
  ['practice-conflicts', '3', 'Basic Merge Conflicts'],
  ['commit-messages', '5', 'Commit Guidelines'],
  ['push-rejected', '5', 'Private Small Team'],
  ['merge-squash', '5', 'Forked Public Project'],
  ['cherry-pick', '5', 'Integrating Contributed Work'],
  ['git-describe', '5', 'Generating a Build Number'],
  ['git-archive', '5', 'Preparing a Release'],
  ['shortlog', '5', 'The Shortlog'],
  ['changelog', '5', 'The Shortlog'],
  ['upstream-remote', '6', 'Keep your GitHub public repository up-to-date'],
  ['reset-soft', '7', 'The Role of Reset'],
  ['reset-mixed', '7', 'The Role of Reset'],
  ['reset-hard', '7', 'The Role of Reset'],
  ['git-show', '7', 'Single Revisions'],
  ['relative-refs', '7', 'Ancestry References'],
  ['ranges', '7', 'Commit Ranges'],
  ['merge-abort', '7', 'Aborting a Merge'],
  ['git-revert', '7', 'Reverse the commit'],
  ['git-blame', '7', 'File Annotation'],
  ['git-bisect', '7', 'Binary Search'],
  ['bisect-run', '7', 'Binary Search'],
  ['commit-amend', '7', 'Changing the Last Commit'],
  ['fixup-autosquash', '7', 'Squashing Commits'],
  ['git-grep', '7', 'Git Grep'],
  ['log-pickaxe', '7', 'Git Log Searching'],
  ['git-stash', '7', 'Stashing Your Work'],
  ['stash-list', '7', 'Stashing Your Work'],
  ['stash-untracked', '7', 'Creative Stashing'],
  ['stash-branch', '7', 'Creating a Branch from a Stash'],
  ['git-clean', '7', 'Cleaning your Working Directory'],
  ['hook-pre-commit', '8', 'Client-Side Hooks'],
  ['hook-commit-msg', '8', 'Client-Side Hooks'],
  ['inside-git', '10', 'Plumbing and Porcelain'],
  ['git-reflog', '10', 'Data Recovery'],
];

// What the converter reads of Asciidoctor's nodes
interface Node {
  context: string;
  nodeName: string;
  document: { catalog: { refs: Record<string, Node> } };
  id: string | null;
  level: number;
  sectname: string;
  numbered: boolean;
  title: string | null;
  caption: string | null;
  style: string | null;
  type: string | null;
  target: string | null;
  text: string | null;
  attributes: Record<string, string | undefined>;
  contentModel: string;
  blocks: Node[];
  items: Node[];
  parent: Node | null;
  rows: { head: Cell[][]; body: Cell[][]; foot: Cell[][] };
  getAttribute(name: string): string | undefined;
  hasTitle(): boolean;
  captionedTitle(): string;
  getAlt(): string;
  hasBlocks(): boolean;
  convert(): Promise<string>;
  content(): Promise<string> | string;
}

interface Cell {
  text: string;
  style: string | null;
  content(): Promise<string[]>;
}

// The converter writes Markdown into Asciidoctor's text as marks, the way
// the HTML converter writes tags: Asciidoctor goes on substituting the text
// between them (an emphasis inside quotes, a link inside code), and once
// it is done the text around the marks, still escaped for HTML, is written
// as Markdown. A mark holds Markdown syntax, which plain words leave out,
// or words, which they keep. Like a tag, it starts with a < and ends with a
// >, so a link Asciidoctor finds next to one ends and starts as by a tag
const SYNTAX = '<\uE000';
const WORDS = '<\uE005';
const END = '\uE001>';
const MARK = /<([\uE000\uE005])([^\uE001]*)\uE001>/g;
// The syntax marks around code, made a code span once every substitution
// inside it is done
const CODE_START = '\uE004';
const CODE_END = '\uE006';
// A link to an Asciidoctor id, written once every heading's id is known
const REF_OPEN = '\uE002';
const REF_CLOSE = '\uE003';
const REF = /\uE002([^\uE003]+)\uE003/g;

const syntax = (markdown: string) => `${SYNTAX}${markdown}${END}`;
const words = (text: string) => `${WORDS}${text}${END}`;

const ENTITIES: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };

// Asciidoctor's HTML escapes and typographic replacements as characters;
// the zero-width space it puts after an ellipsis goes, and the thin spaces
// around the em dash of ` -- ` are plain ones
function decode(text: string): string {
  return text
    .replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (match, dec, hex, name) => {
      if (dec) return String.fromCodePoint(Number(dec));
      if (hex) return String.fromCodePoint(parseInt(hex, 16));
      return ENTITIES[name] ?? match;
    })
    .replace(/\u200B/g, '')
    .replace(/\u2009\u2014\u2009/g, ' \u2014 ');
}

// Every .asc file of the book, one after the other, for asWritten
let source = '';

// Asciidoctor's typographic replacements and the characters they replace
const TYPOGRAPHIC: [glyph: string, ascii: string][] = [
  ['\u2026', '...'],
  ['\u2192', '->'],
  ['\u21D2', '=>'],
  ['\u2190', '<-'],
  ['\u21D0', '<='],
  ['\u2014', '--'],
  ['\u2019', "'"],
  ['\u00A9', '(C)'],
  ['\u00AE', '(R)'],
  ['\u2122', '(TM)'],
];

// Code as the book's source writes it: Asciidoctor makes `A...B` read
// `A…B` too, which a terminal doesn't take. The source is what tells a
// replacement from a character written so (`.setWorkTree(…)`)
function asWritten(code: string): string {
  if (!TYPOGRAPHIC.some(([glyph]) => code.includes(glyph))) return code;
  const ascii = TYPOGRAPHIC.reduce((text, [glyph, to]) => text.replaceAll(glyph, to), code);
  if (source.includes(ascii)) return ascii;
  if (source.includes(code)) return code;
  throw new Error(`code the source doesn't hold, as written or replaced: ${code}`);
}

// Plain text as Markdown: every character that could start markup escaped
function escapeText(text: string): string {
  return text.replace(/[\\`*_[\]~<]/g, (c) => `\\${c}`).replace(/&(?=#?\w+;)/g, '&amp;');
}

// Asciidoctor's text as Markdown (or as its words alone): the text escaped,
// the marks as they say, code as a code span of its words
function write(text: string | null | undefined, wordsOnly: boolean): string {
  if (!text) return '';
  let out = '';
  let code: string | null = null;
  let last = 0;
  const add = (piece: string, raw: boolean) => {
    if (code !== null) code += raw ? decode(piece) : piece;
    else out += raw && !wordsOnly ? escapeText(decode(piece)) : raw ? decode(piece) : piece;
  };
  for (const match of text.matchAll(MARK)) {
    add(text.slice(last, match.index), true);
    last = match.index + match[0].length;
    const [, kind, content] = match;
    if (kind === '\uE005') {
      add(content, false);
    } else if (content === CODE_START) {
      if (code !== null) throw new Error(`code inside code: ${text}`);
      code = '';
    } else if (content === CODE_END) {
      if (code === null) throw new Error(`code closed but never opened: ${text}`);
      // No code in the book holds a backtick: one here is two code spans
      // Asciidoctor.js read as one, unlike the Ruby Asciidoctor of git-scm.com
      if (code.includes('`')) throw new Error(`a backtick inside code: ${text}`);
      code = asWritten(code);
      out += wordsOnly ? code : codeSpan(code);
      code = null;
    } else if (code === null && !wordsOnly) {
      out += content;
    }
  }
  add(text.slice(last), true);
  if (code !== null) throw new Error(`code opened but never closed: ${text}`);
  return out;
}

const render = (text: string | null | undefined) => write(text, false);
// The words alone, for a caption or code
const plain = (text: string | null | undefined) => write(text, true);

// A code span longer than any run of backticks in it
function codeSpan(code: string): string {
  const longest = Math.max(0, ...(code.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(longest + 1);
  const pad = code.startsWith('`') || code.endsWith('`') ? ' ' : '';
  return `${fence}${pad}${code}${pad}${fence}`;
}

// A fence longer than any run of backticks in the code
function fenced(language: string, code: string): string {
  const longest = Math.max(0, ...(code.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}${language}\n${code.replace(/\n+$/, '')}\n${fence}`;
}

// A paragraph's lines: Asciidoctor keeps the source's line breaks, which
// Markdown reads as spaces too. A line left empty by an index term goes,
// and a line starting with what Markdown would read as markup is escaped
function paragraph(markdown: string): string {
  return markdown
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line) => line.replace(/^([#>+=|-])/, '\\$1').replace(/^(\d+)([.)])/, '$1\\$2'))
    .join('\n');
}

const SUPERSCRIPT: Record<string, string> = {
  '0': '\u2070',
  '1': '\u00B9',
  '2': '\u00B2',
  '3': '\u00B3',
  '4': '\u2074',
  '5': '\u2075',
  '6': '\u2076',
  '7': '\u2077',
  '8': '\u2078',
  '9': '\u2079',
};

const indent = (text: string, by: string) =>
  text
    .split('\n')
    .map((line, i) => (i === 0 || line === '' ? line : by + line))
    .join('\n');

interface Heading {
  chapter: string;
  // Empty for a chapter's own title
  id: string;
  picture?: boolean;
}

// Converts the book to Markdown. Each chapter is one level-1 section; a
// chapter's headings get their ids as the reader makes them, so a reference
// to an Asciidoctor id can lead there once every chapter is written
class MarkdownConverter extends ConverterBase {
  // Each Asciidoctor id: its chapter and heading id
  readonly targets = new Map<string, Heading>();
  private chapter = '';
  private slugger = new GithubSlugger();
  private chapterNumber = '';
  private sectionCount = 0;
  // Pictures by their file in the repo, and the chapter they are shown in
  readonly pictures = new Map<string, { file: string; chapter: string }>();

  constructor() {
    super('markdown');
  }

  startChapter(name: string, number: string) {
    this.chapter = name;
    this.chapterNumber = number;
    this.sectionCount = 0;
    this.slugger = new GithubSlugger();
  }

  private async blocks(node: Node): Promise<string> {
    const parts: string[] = [];
    for (const block of node.blocks) {
      const markdown = await block.convert();
      if (markdown) parts.push(markdown);
    }
    return parts.join('\n\n');
  }

  private headingId(markdown: string): string {
    const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown) as Root;
    return this.slugger.slug(headingText(tree.children[0]));
  }

  async convert_section(node: Node) {
    let title = render(node.title);
    if (node.level === 1) {
      if (node.caption) title = render(node.captionedTitle());
    } else if (node.level === 2 && this.chapterNumber) {
      this.sectionCount += 1;
      title = `${this.chapterNumber}.${this.sectionCount} ${title}`;
    }
    const heading = `${'#'.repeat(node.level)} ${title}`;
    const id = this.headingId(heading);
    if (node.id)
      this.targets.set(node.id, { chapter: this.chapter, id: node.level === 1 ? '' : id });
    const body = await this.blocks(node);
    return body ? `${heading}\n\n${body}` : heading;
  }

  async convert_paragraph(node: Node) {
    return paragraph(render(await node.content()));
  }

  async convert_listing(node: Node) {
    const code = plain(await node.content());
    return fenced(node.getAttribute('language') ?? 'text', code);
  }

  async convert_literal(node: Node) {
    return fenced('text', plain(await node.content()));
  }

  async convert_image(node: Node) {
    const target = node.getAttribute('target')!;
    const file = `${PICTURES}/${path.basename(target)}`;
    this.pictures.set(target, { file, chapter: this.chapter });
    if (node.id) {
      this.targets.set(node.id, { chapter: this.chapter, id: pictureId(file), picture: true });
    }
    const alt = escapeText(decode(node.getAlt()));
    const caption = node.hasTitle() ? plain(node.captionedTitle()).replace(/["\\]/g, '\\$&') : '';
    return `![${alt}](${file}${caption ? ` "${caption}"` : ''})`;
  }

  async convert_admonition(node: Node) {
    const kind = node.getAttribute('name')!.toUpperCase();
    const title = node.hasTitle() ? ` ${render(node.title)}` : '';
    const body =
      node.contentModel === 'compound'
        ? await this.blocks(node)
        : paragraph(render(await node.content()));
    const lines = `[!${kind}]${title}\n${body}`.split('\n');
    return lines.map((line) => (line ? `> ${line}` : '>')).join('\n');
  }

  private async item(node: Node, marker: string) {
    const text = paragraph(render(node.text));
    const blocks = node.hasBlocks() ? await this.blocks(node) : '';
    const body = blocks ? `${text}\n\n${blocks}` : text;
    return marker + indent(body, ' '.repeat(marker.length));
  }

  async convert_ulist(node: Node) {
    const items: string[] = [];
    for (const item of node.items) items.push(await this.item(item, '- '));
    return items.join('\n');
  }

  async convert_olist(node: Node) {
    const start = Number(node.getAttribute('start') ?? 1);
    const items: string[] = [];
    for (const [i, item] of node.items.entries()) {
      items.push(await this.item(item, `${start + i}. `));
    }
    return items.join('\n');
  }

  // The callouts under a listing, numbered as the (1) in its code
  async convert_colist(node: Node) {
    return this.convert_olist(node);
  }

  async convert_table(node: Node) {
    const cell = (markdown: string) =>
      markdown
        .replace(/(?<!\\)\|/g, '\\|')
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map((line) => line.trim())
        .join(' ');
    const row = (cells: string[]) => `| ${cells.join(' | ')} |`;
    const lines: string[] = [];
    const head = node.rows.head[0];
    if (!head) throw new Error('a table without a header row');
    lines.push(row(head.map((c) => cell(render(c.text)))));
    lines.push(row(head.map(() => '---')));
    for (const cells of node.rows.body) {
      const texts: string[] = [];
      for (const c of cells) {
        const paragraphs = (await c.content()).map((p) => cell(render(p)));
        texts.push(paragraphs.join('<br><br>'));
      }
      lines.push(row(texts));
    }
    const table = lines.join('\n');
    if (node.id) {
      // A table has no id of its own: a link to one leads to its section
      let parent = node.parent;
      while (parent && parent.context !== 'section') parent = parent.parent;
      if (parent?.id) this.targets.set(node.id, { ...this.targets.get(parent.id)! });
    }
    return node.hasTitle() ? `${render(node.captionedTitle())}\n\n${table}` : table;
  }

  convert_inline_quoted(node: Node) {
    const text = node.text ?? '';
    switch (node.type) {
      case 'monospaced':
        return syntax(CODE_START) + text + syntax(CODE_END);
      case 'strong':
        return syntax('**') + text + syntax('**');
      case 'emphasis':
        return syntax('*') + text + syntax('*');
      case 'double':
        return words('\u201C') + text + words('\u201D');
      case 'single':
        return words('\u2018') + text + words('\u2019');
      case 'superscript':
        return words(
          [...plain(text)]
            .map((c) => {
              if (!SUPERSCRIPT[c]) throw new Error(`no superscript for "${c}"`);
              return SUPERSCRIPT[c];
            })
            .join(''),
        );
      default:
        throw new Error(`a quoted text of no kind it knows: ${node.type}`);
    }
  }

  async convert_inline_anchor(node: Node) {
    if (node.type === 'link') {
      const url = node.target!;
      const text = node.text ?? '';
      if (decode(node.text ?? '') === url) return syntax('<') + words(url) + syntax('>');
      return syntax('[') + text + syntax(`](${/[\s()]/.test(url) ? `<${url}>` : url})`);
    }
    if (node.type === 'xref') {
      const refid = node.attributes.refid!;
      const ref = node.document.catalog.refs[refid] as
        | (Node & { xreftext(): Promise<string> })
        | undefined;
      if (!ref) throw new Error(`a reference to ${refid}, which is nowhere`);
      const text = node.text || (await ref.xreftext());
      return syntax('[') + text + syntax(`](${REF_OPEN}${refid}${REF_CLOSE})`);
    }
    throw new Error(`an anchor of no kind it knows: ${node.type}`);
  }

  convert_inline_indexterm() {
    return '';
  }

  convert_inline_callout(node: Node) {
    return words(`(${node.text})`);
  }
}

// util-linux's `column -c 120`: the names down the columns, each column as
// wide as the longest name rounded up to the next tab stop, tabs between
function columns(names: string[], width = 120): string {
  const TAB = 8;
  const length = (name: string) => [...name].length;
  const widest = (Math.max(...names.map(length)) + TAB) & ~(TAB - 1);
  const count = Math.max(1, Math.floor(width / widest));
  const rows = Math.ceil(names.length / count);
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    let line = '';
    // The column the line has reached
    let at = 0;
    let end = widest;
    for (let c = 0; c < count; c++) {
      const name = names[c * rows + r];
      if (name === undefined) break;
      line += name;
      at += length(name);
      if (names[(c + 1) * rows + r] === undefined) break;
      let next: number;
      while ((next = (at + TAB) & ~(TAB - 1)) <= end) {
        line += '\t';
        at = next;
      }
      end += widest;
    }
    lines.push(line);
  }
  return `${lines.join('\n')}\n`;
}

// book/contributors.txt as the Rakefile makes it: everyone in the release's
// history but the two authors and dependabot, sorted, in columns
function contributors(repo: string): string {
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
  const short = git('rev-parse', '--short', 'HEAD').trim();
  const names = git('shortlog', '-s', 'HEAD')
    .split('\n')
    .filter((line) => line.trim() && !/(Straub|Chacon|dependabot)/.test(line))
    .map((line) => line.split('\t').slice(1).join('\t'))
    // `sort` in the C locale: byte by byte
    .sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)));
  return `Contributors as of ${short}:\n\n${columns(names)}`;
}

const parse = (text: string) => unified().use(remarkParse).use(remarkGfm).parse(text) as Root;

// The text, code left out: fenced blocks and inline code
const prose = (text: string) => text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

// A dash used as one: an em or en dash with a space on each side
const DASH = / [\u2014\u2013] /;
// The dedication signs its two lines with a dash, which stays
const SIGNATURE = / \u2014 (Ben|Scott)\*$/;

// A chapter with its dashes rewritten; refuses an edit that doesn't find its
// text exactly once, and a dash left in the prose
// With --list-dashes it lists them instead, for writing pro-git-dashes.json
const LIST_DASHES = process.argv.includes('--list-dashes');
function withoutDashes(chapter: string, text: string): string {
  let out = text;
  for (const [from, to] of DASHES[chapter] ?? []) {
    const found = out.split(from).length - 1;
    if (found !== 1) throw new Error(`${chapter}: "${from}" is there ${found} times, not once`);
    out = out.replace(from, () => to);
  }
  const left = prose(out)
    .split('\n')
    .filter((line) => DASH.test(line) && !SIGNATURE.test(line));
  if (LIST_DASHES) {
    for (const line of left) console.log(`${chapter}\t${line}`);
  } else if (left.length) {
    throw new Error(`${chapter}: a dash is left: ${left[0]}`);
  }
  return out;
}

interface Draft {
  name: string;
  title: string;
  number?: string;
  original: string;
  text: string;
}

function lessonLinks(drafts: Draft[], texts: Map<string, string>): BookLessonLink[] {
  return LESSON_LINKS.map(([lesson, number, section]) => {
    const draft = drafts.find((d) => d.number === number)!;
    const slugger = new GithubSlugger();
    const headings = parse(texts.get(draft.name)!)
      .children.filter((node) => node.type === 'heading')
      .map((node) => {
        const text = headingText(node);
        return { id: slugger.slug(text), text: text.replace(/^[\dA-Z]+\.\d+ /, '') };
      });
    const heading = headings.find((h) => h.text === section);
    if (!heading) throw new Error(`${lesson}: chapter ${number} has no section "${section}"`);
    return { lesson, chapter: draft.name, section: heading.id };
  });
}

const LICENCE = `# Pro Git, 2nd edition

Pro Git, 2nd edition, by Scott Chacon and Ben Straub, with the help of the
people its Contributors chapter lists.
Online: ${ONLINE}

CyberStars publishes it as web pages, one per chapter, converted from the
AsciiDoc source of the book (https://github.com/${REPO}, release ${TAG},
commit ${COMMIT}). The one change to the text: each dash (\` -- \` in the
source, and a spaced en dash used as one) is written with a comma, a full
stop or brackets.

## The licence

The book is licensed under the Creative Commons
Attribution-NonCommercial-ShareAlike 3.0 Unported License (CC BY-NC-SA 3.0),
and so is this web version of it.

Full license text: https://creativecommons.org/licenses/by-nc-sa/3.0/legalcode
`;

// The refspec section's `+`: Asciidoctor.js reads two `+` code spans on
// lines one after the other as one passthrough between their pluses, the
// Ruby Asciidoctor of git-scm.com as two code spans. `{plus}` is a + both
// read the same
function plusAsAttribute(repo: string) {
  const file = path.join(repo, 'book', '10-git-internals', 'sections', 'refspec.asc');
  const source = fs.readFileSync(file, 'utf8');
  const count = source.split('`+`').length - 1;
  if (count !== 3) throw new Error(`refspec.asc: ${count} \`+\` code spans, not 3`);
  fs.writeFileSync(file, source.replaceAll('`+`', '`{plus}`'));
}

async function main() {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'progit2-'));
  try {
    const git = (...args: string[]) => execFileSync('git', args, { stdio: 'inherit' });
    git(
      'clone',
      '--quiet',
      '--filter=blob:none',
      '--no-checkout',
      `https://github.com/${REPO}.git`,
      repo,
    );
    git('-C', repo, 'checkout', '--quiet', COMMIT);
    const tagged = execFileSync('git', ['-C', repo, 'rev-parse', `${TAG}^{commit}`], {
      encoding: 'utf8',
    }).trim();
    if (tagged !== COMMIT) throw new Error(`${TAG} is ${tagged}, not ${COMMIT}`);
    const list = contributors(repo);
    fs.writeFileSync(path.join(repo, 'book', 'contributors.txt'), list);
    plusAsAttribute(repo);
    source = fs
      .readdirSync(repo, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.asc') && !file.startsWith('.git'))
      .map((file) => fs.readFileSync(path.join(repo, file), 'utf8'))
      .join('\n');

    const converter = new MarkdownConverter();
    ConverterFactory.register(converter, 'markdown');
    const doc = (await loadFile(path.join(repo, 'progit.asc'), {
      safe: 'unsafe',
      backend: 'markdown',
    })) as unknown as Node;

    const drafts: Draft[] = [];
    let chapterNumber = 0;
    let appendix = 0;
    for (const section of doc.blocks) {
      if (section.context !== 'section')
        throw new Error(`a ${section.context} outside the chapters`);
      // The licence's chapter would share its file's name with LICENSE.md
      // where names ignore case
      const slug = new GithubSlugger().slug(plain(section.title));
      const name = slug === 'license' ? 'book-license' : slug;
      let number: string | undefined;
      let original: string;
      if (section.sectname === 'chapter') {
        number = String(++chapterNumber);
      } else if (section.sectname === 'appendix') {
        number = `A${++appendix}`;
      }
      if (number) {
        if (!CHAPTER_PAGES[name]) throw new Error(`${name}: no page on git-scm.com`);
        original = `${ONLINE}/${CHAPTER_PAGES[name]}`;
      } else {
        if (!FRONT_MATTER[name]) throw new Error(`${name}: no file in the repo`);
        original = `https://github.com/${REPO}/blob/${TAG}/${FRONT_MATTER[name]}`;
      }
      converter.startChapter(name, number ?? '');
      const text = await section.convert();
      const title = plain(section.caption ? section.captionedTitle() : section.title);
      drafts.push({ name, title, number, original, text });
    }

    // A picture takes its file's name as its id, which a heading of its
    // chapter may have already: such a picture's file is named apart
    for (const draft of drafts) {
      const slugger = new GithubSlugger();
      const headings = new Set(
        parse(draft.text)
          .children.filter((node) => node.type === 'heading')
          .map((node) => slugger.slug(headingText(node))),
      );
      for (const picture of converter.pictures.values()) {
        const id = pictureId(picture.file);
        if (picture.chapter !== draft.name || !headings.has(id)) continue;
        const file = picture.file.replace(/(\.\w+)$/, '-figure$1');
        draft.text = draft.text.split(`](${picture.file}`).join(`](${file}`);
        for (const target of converter.targets.values()) {
          if (target.picture && target.chapter === draft.name && target.id === id) {
            target.id = pictureId(file);
          }
        }
        picture.file = file;
      }
    }

    // Each reference, now that every heading's id is known
    const texts = new Map<string, string>();
    for (const draft of drafts) {
      const text = draft.text.replace(REF, (_m, refid: string) => {
        const target = converter.targets.get(refid);
        if (!target)
          throw new Error(`${draft.name}: a reference to ${refid}, which is no heading or picture`);
        const file = target.chapter === draft.name && target.id ? '' : `${target.chapter}.md`;
        return file + (target.id ? `#${target.id}` : '');
      });
      const mark = /.{0,80}[\uE000-\uE006].{0,80}/.exec(text);
      if (mark) throw new Error(`${draft.name}: a mark is left: ${JSON.stringify(mark[0])}`);
      texts.set(draft.name, withoutDashes(draft.name, `${text}\n`));
    }

    const chapters: BookChapter[] = drafts.map((draft) => ({
      name: draft.name,
      title: draft.title,
      ...(draft.number ? { number: draft.number } : {}),
      original: draft.original,
    }));
    const book: Book = {
      title: 'Pro Git',
      authors: ['Scott Chacon', 'Ben Straub'],
      edition: '2',
      course: 'git',
      licence: {
        name: 'CC BY-NC-SA 3.0',
        url: 'https://creativecommons.org/licenses/by-nc-sa/3.0/',
      },
      source: {
        url: `https://github.com/${REPO}/tree/${TAG}`,
        version: `${TAG} (${COMMIT.slice(0, 10)})`,
      },
      changes: 'converted to web pages; each dash written with a comma, a full stop or brackets',
      chapters,
      lessons: lessonLinks(drafts, texts),
    };

    clearBook(OUT);
    fs.mkdirSync(path.join(OUT, PICTURES), { recursive: true });
    fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
    fs.writeFileSync(path.join(OUT, 'LICENSE.md'), LICENCE);
    for (const draft of drafts)
      fs.writeFileSync(path.join(OUT, `${draft.name}.md`), texts.get(draft.name)!);
    for (const [from, { file }] of converter.pictures) {
      fs.copyFileSync(path.join(repo, from), path.join(OUT, file));
    }
    console.log(
      `books/pro-git: ${drafts.length} chapters, ${converter.pictures.size} pictures, ${book.lessons.length} lesson links`,
    );
  } finally {
    fs.rmSync(repo, { recursive: true, force: true });
  }
}

await main();
