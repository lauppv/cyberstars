// Converts the HTML & CSS Guidebook, by Josiah Spence, into a book of
// books/html-css-guidebook/ (#833). The book has no public source, so it is
// read from its published pages, kept in html-css-guidebook/ beside this
// script with the pictures they show and the day they were read:
//
//   npm run books:html-css-guidebook -w @cyberstars/content -- --fetch
//
// reads the site again into that copy, and without --fetch the book is
// written from the copy alone, so running it again changes no file.
//
// One chapter per page, in the order of the site's table of contents, with
// its parts. The page's text, code and lists become Markdown as they are;
// what the reader can't show changes, as book.json's `changes` says:
// - the live examples (<pen-demo>) become demo blocks, the reader's own live
//   example, and so does the Box Model page's widget, with its script;
// - the video lessons and the quizzes become links to them;
// - "On This Page", the chapter links and the table of contents go, since
//   the reader has its own;
// - a list of terms (<dl>) becomes each term in bold over its text, the
//   challenges (<details>) sections, the checklist a task list;
// - each long dash is written with a comma or a full stop, rarely brackets,
//   as html-css-guidebook-dashes.json says.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';
import type { Book, BookChapter, BookDemo, BookLessonLink } from '@cyberstars/shared/books';
import { assetPaths } from '@cyberstars/shared/webFiles';
import { pictureId } from '../books.js';
import {
  download,
  fenced,
  headingsOf,
  parseChapter,
  readDashes,
  withoutDashes,
} from './bookConvert.js';

const SITE = 'https://htmlandcssguidebook.com';
const HERE = path.dirname(fileURLToPath(import.meta.url));
// The copy of the site the book is made from
const SAVED = path.join(HERE, 'html-css-guidebook');
const OUT = path.join(HERE, '..', 'books', 'html-css-guidebook');
const DASHES = readDashes(path.join(HERE, 'html-css-guidebook-dashes.json'));

// Each lesson that shows "Read more in the book": the lessons, the chapter's
// title and the heading of the section that explains the same idea, as its
// text reads (code without its backticks), or none for the whole chapter
const LESSON_LINKS: [lessons: string[], chapter: string, section: string | null][] = [
  [['first-page'], 'HTML Introduction', 'Elements'],
  [['attributes-and-lang'], 'HTML Introduction', 'Attributes'],
  [['second-page'], 'File Structure', 'Home Page'],
  [['page-frame'], 'Skeleton Code', 'Overview'],
  [['any-letter', 'viewport'], 'Skeleton Code', 'Meta'],
  [['page-title'], 'Skeleton Code', 'Title'],
  [['headings', 'headings-by-meaning'], 'Basic HTML Text Elements', 'Headings'],
  [['paragraphs'], 'Basic HTML Text Elements', 'Paragraph and Small'],
  [
    ['bold-italic-and-friends', 'more-text-tags'],
    'Basic HTML Text Elements',
    'Strong and Emphasis',
  ],
  [['lists', 'ordered-lists'], 'Basic HTML Text Elements', 'Lists'],
  [['paragraphs-and-line-breaks', 'line-breaks'], 'Basic HTML Text Elements', 'Breaking Elements'],
  [['links'], 'Links', 'Absolute Links'],
  [['paths'], 'Links', 'Relative Links'],
  [['jump-links'], 'Links', 'Anchor Links'],
  [['email-links'], 'Links', 'Email Links'],
  [['new-tab-links'], 'Links', 'Optional Attributes'],
  [['class-or-id'], 'IDs & Classes', 'Usage Rules'],
  [['ids'], 'IDs & Classes', 'IDs'],
  [['landmarks'], 'Semantic Elements', null],
  [['header-and-footer'], 'Semantic Elements', 'Header'],
  [['main-element'], 'Semantic Elements', 'Main'],
  [['article-element'], 'Semantic Elements', 'Article'],
  [['section-element'], 'Semantic Elements', 'Section'],
  [['aside-element'], 'Semantic Elements', 'Aside'],
  [['nav'], 'Semantic Elements', 'Nav'],
  [['figure-and-figcaption'], 'Semantic Elements', 'Figure & Figcaption'],
  [['div-and-span', 'span'], 'Divs & Spans', 'Div versus Span'],
  [['images-and-alt', 'alt-text', 'image-size'], 'Images', 'The Image Element'],
  [['forms', 'form-action'], 'Forms', 'The Form Element'],
  [['text-fields', 'input-types', 'number-fields'], 'Forms', 'The Input Element'],
  [['textareas'], 'Forms', 'The Textarea Element'],
  [['select-lists'], 'Forms', 'Select & Option'],
  [['field-names'], 'Forms', 'The Name Attribute'],
  [['labels'], 'Forms', 'The Label Element'],
  [['button-types'], 'Forms', 'Submit Buttons'],
  [['placeholder', 'required-fields'], 'Forms', 'Additional Attributes'],
  [['what-is-css'], 'Introduction to CSS', 'CSS Files'],
  [['css-rules'], 'Introduction to CSS', 'Syntax'],
  [
    ['two-rules', 'cascade-specificity-inheritance', 'order-wins', 'inheritance'],
    'Introduction to CSS',
    'The Cascade',
  ],
  [['browser-styles'], 'Introduction to CSS', 'Default Styles'],
  [['selectors'], 'CSS Selectors', 'Class Selector'],
  [['combinators'], 'CSS Selectors', 'Decendant Combinator'],
  [['attribute-selectors'], 'CSS Selectors', 'Attribute Selector'],
  [
    ['child-combinator', 'sibling-combinators', 'first-last-nth'],
    'CSS Selectors',
    'Advanced Selectors',
  ],
  [['units'], 'Common Size Units', 'Pixels'],
  [['rem'], 'Common Size Units', 'Rems'],
  [['hex-colors'], 'CSS Color Definitions', 'Hexadecimal'],
  [['rgb-and-alpha'], 'CSS Color Definitions', 'RGB & RGBA'],
  [['colors'], 'CSS Color Definitions', 'Named Colors'],
  [['text-and-fonts'], 'Typographic Properties', 'Font-Family'],
  [['weight-and-style'], 'Typographic Properties', 'Font-Weight'],
  [['text-spacing'], 'Typographic Properties', 'Line-Height'],
  [['nested-lists'], 'Styling Lists', 'Nested Lists'],
  [['box-model'], 'The Box Model', null],
  [['box-sizing-and-sizes'], 'The Box Model', 'Width & Height'],
  [['margins', 'one-side-or-four'], 'The Box Model', 'Margin'],
  [['margins-and-centering'], 'The Box Model', 'Horizontal Centering with Margin'],
  [['borders', 'one-border'], 'The Box Model', 'Border'],
  [['border-box'], 'The Box Model', 'Box Sizing'],
  [['pseudo-classes'], 'Link States', 'Hover'],
  [['focus'], 'Link States', 'Focus'],
  [['background-color'], 'Background Colors & Images', 'Background Color'],
  [['backgrounds-and-gradients'], 'Background Colors & Images', 'Background Image'],
  [['shadows'], 'Special Effects', 'Box Shadow'],
  [['borders-radius-shadows'], 'Special Effects', 'Rounded Corners'],
  [['images-that-fit', 'min-and-max'], 'Fluid Width', 'Max-Width & Min-Width'],
  [['mobile-first'], 'Responsive Design', 'Mobile First'],
  [['media-queries', 'breakpoints', 'layout-by-width'], 'Responsive Design', 'Media Queries'],
  [['display'], 'The Display Property', null],
  [['inline-and-block'], 'The Display Property', 'Block'],
  [['position-relative'], 'The Position Property', 'Relative'],
  [['position-absolute'], 'The Position Property', 'Absolute'],
  [['position-fixed'], 'The Position Property', 'Fixed'],
  [['transitions', 'transition-timing'], 'CSS Transitions & Animation', 'Transitions'],
  [['keyframes'], 'CSS Transitions & Animation', 'Keyframe Animation'],
  [['translate', 'rotate-and-scale'], 'Transform', 'Common Transform Functions'],
  [['display-flex'], 'Flexbox', 'Activating Flexbox'],
  [['flex-direction'], 'Flexbox', 'Flex Direction'],
  [['justify-content'], 'Flexbox', 'Justify Content'],
  [['margin-auto'], 'Flexbox', 'Margin: Auto'],
  [['align-items'], 'Flexbox', 'Align Items'],
  [['display-grid'], 'Grid', 'Activating Grid'],
  [['fr-unit', 'grid-rows', 'repeat'], 'Grid', 'Grid Template'],
  [['gap'], 'Grid', 'Grid Gap'],
  [['grid-cell-align'], 'Grid', 'Justify Items'],
  [['grid-span', 'grid-lines'], 'Grid', 'Positioning Grid Children'],
  [['custom-properties'], 'Variables', 'Defining Variables'],
  [['theme-variables'], 'Variables', 'Redefining and Overriding'],
  [['pseudo-elements', 'more-pseudo-elements'], 'CSS-Generated Content', 'Pseudo-Elements'],
];

// The site's links to an id its page no longer has (most of them on the
// Reference Index), which land at the top of the page there: each leads to
// the section it names here, by the section's id on the site
const LINK_FIXES: Record<string, string> = {
  '/html/links/#relative': '/html/links/#relative-links',
  '/html/links/#absolute': '/html/links/#absolute-links',
  '/html/forms/#submit': '/html/forms/#submit-buttons',
  '/html/forms/#form': '/html/forms/#the-form-element',
  '/html/forms/#input': '/html/forms/#the-input-element',
  '/html/forms/#label': '/html/forms/#the-label-element',
  '/html/forms/#select': '/html/forms/#select-and-option',
  '/html/forms/#textarea': '/html/forms/#the-textarea-element',
  '/html/forms/#attributes': '/html/forms/#additional-attributes',
  '/html/skeleton-code/#beaking': '/html/basic-text/#breaking-elements',
  '/html/interactive/#details': '/html/interactive/#details-and-summary',
  '/html/html5-semantic/#figure': '/html/html5-semantic/#figure-and-figcaption',
  '/html/images/#element': '/html/images/#the-image-element',
  '/css/css-intro/#external': '/css/css-intro/#css-files',
  '/css/animation/#animation': '/css/animation/#keyframe-animation',
  '/css/backgrounds/#bg-attachment': '/css/backgrounds/#background-attachment',
  '/css/backgrounds/#bg-color': '/css/backgrounds/#background-color',
  '/css/backgrounds/#bg-image': '/css/backgrounds/#background-image',
  '/css/backgrounds/#bg-position': '/css/backgrounds/#background-position',
  '/css/backgrounds/#bg-repeat': '/css/backgrounds/#background-repeat',
  '/css/backgrounds/#bg-size': '/css/backgrounds/#background-size',
  '/css/box-model/#border-section': '/css/box-model/#border',
  '/css/box-model/#box-sizing-section': '/css/box-model/#box-sizing',
  '/css/effects/#radius': '/css/effects/#rounded-corners',
  '/css/effects/#box': '/css/effects/#box-shadow',
  '/css/flexbox/#display': '/css/flexbox/#activating-flexbox',
  '/css/grid/#display': '/css/grid/#activating-grid',
  '/css/grid/#positioning': '/css/grid/#positioning-grid-children',
  '/css/type-css/#family': '/css/type-css/#font-family',
  '/css/type-css/#size': '/css/type-css/#font-size',
  '/css/type-css/#style': '/css/type-css/#font-style',
  '/css/type-css/#weight': '/css/type-css/#font-weight',
  '/css/grid/#gap': '/css/grid/#grid-gap',
  '/css/grid/#template': '/css/grid/#grid-template',
  '/css/box-model/#dimensions-section': '/css/box-model/#width-and-height',
  '/css/box-model/#margin-section': '/css/box-model/#margin',
  '/css/box-model/#padding-section': '/css/box-model/#padding',
  '/css/type-css/#spacing': '/css/type-css/#letter-spacing',
  '/css/type-css/#height': '/css/type-css/#line-height',
  '/css/type-css/#decoration': '/css/type-css/#text-decoration',
  '/css/type-css/#transform': '/css/type-css/#text-transform',
  '/css/effects/#text': '/css/effects/#text-shadow',
  '/css/responsive/#queries': '/css/responsive/#media-queries',
};

// The site's colours the Box Model page's widget uses, from its style sheet
const SITE_COLOURS =
  ':root {\n\t--color-blue-dark: #4f6388;\n\t--color-orange: lightsalmon;\n}\n\n';

interface Page {
  // Its address on the site, /css/box-model/
  address: string;
  title: string;
  part: string;
}

// The copy's file of a page: css/box-model/ is css__box-model.html
const pageFile = (address: string) =>
  path.join(SAVED, 'pages', `${address.replace(/^\/|\/$/g, '').replace(/\//g, '__')}.html`);

// The site's table of contents, on its home page: the parts and their pages
function tableOfContents(home: string): Page[] {
  const document = new JSDOM(home).window.document;
  const pages: Page[] = [];
  for (const section of document.querySelectorAll('nav.table-of-contents section')) {
    const part = section.querySelector('h3')!.textContent!.trim();
    for (const link of section.querySelectorAll('li.post a')) {
      pages.push({ address: link.getAttribute('href')!, title: link.textContent!.trim(), part });
    }
  }
  return pages;
}

// A chapter's name from its title: The Box Model is the-box-model
const chapterName = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// The page's own text: its article, without what the reader has of its own
function articleOf(html: string, address: string): Element {
  const document = new JSDOM(html, { url: SITE + address }).window.document;
  const article = document.querySelector('article#app');
  if (!article) throw new Error(`${address}: no article`);
  for (const gone of article.querySelectorAll('nav.page-nav, nav.chapter-nav')) gone.remove();
  return article;
}

// The files a page shows: its pictures, and those its live examples name,
// each by its path in the book and its address on the site
function filesOf(article: Element, address: string): Map<string, string> {
  const files = new Map<string, string>();
  for (const img of article.querySelectorAll('img')) {
    const src = img.getAttribute('src')!;
    files.set(src.replace(/^\//, ''), new URL(src, SITE + address).href);
  }
  for (const pen of article.querySelectorAll('pen-demo')) {
    const page = `${pen.getAttribute('html-code') ?? ''}<style>${pen.getAttribute('css-code') ?? ''}</style>`;
    for (const file of assetPaths(page)) {
      // The site's demo is drawn in a frame of the page, so a relative path
      // reads from the page's own folder
      const ref = page.includes(`/${file}`) ? `/${file}` : file;
      files.set(file, new URL(ref, SITE + address).href);
    }
  }
  return files;
}

// Reads the site again into the copy
async function fetchSite() {
  const home = (await download(`${SITE}/`)).toString('utf8');
  fs.rmSync(SAVED, { recursive: true, force: true });
  fs.mkdirSync(path.join(SAVED, 'pages'), { recursive: true });
  fs.writeFileSync(path.join(SAVED, 'home.html'), home);
  for (const page of tableOfContents(home)) {
    // The footer is the table of contents again, the same on every page
    const html = (await download(SITE + page.address))
      .toString('utf8')
      .replace(/<footer class="site-footer"[\s\S]*?<\/footer>/, '');
    fs.writeFileSync(pageFile(page.address), html);
    for (const [file, url] of filesOf(articleOf(html, page.address), page.address)) {
      const into = path.join(SAVED, 'files', file);
      if (fs.existsSync(into)) continue;
      fs.mkdirSync(path.dirname(into), { recursive: true });
      fs.writeFileSync(into, await download(url));
    }
  }
  const read = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(SAVED, 'read.json'), `${JSON.stringify({ read }, null, 2)}\n`);
  console.log(`html-css-guidebook: the site read on ${read}`);
}

// Markdown --------------------------------------------------------------

const INLINE = new Set([
  'A',
  'ABBR',
  'B',
  'BR',
  'CODE',
  'EM',
  'I',
  'IMG',
  'KBD',
  'LABEL',
  'SMALL',
  'SPAN',
  'STRONG',
  'SUB',
  'SUP',
]);

const isInline = (node: Node) =>
  node.nodeType === 3 || (node.nodeType === 1 && INLINE.has((node as Element).tagName));

// Text as Markdown reads it: its marks escaped, its spaces one
const escape = (text: string) =>
  text
    .replace(/\s+/g, ' ')
    .replace(/[\\`*_[\]<~|]/g, '\\$&')
    .replace(/&(?=#?\w+;)/g, '\\&');

// A paragraph that would start like a heading, a quote or a list
const escapeStart = (text: string) => text.replace(/^(#|>|[-+*] |\d+[.)] )/, '\\$1');

function inlineCode(text: string): string {
  const code = text.replace(/\s+/g, ' ');
  const longest = Math.max(0, ...(code.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(longest + 1);
  const pad = code.startsWith('`') || code.endsWith('`') ? ' ' : '';
  return `${fence}${pad}${code}${pad}${fence}`;
}

// Spaces at the ends of bold or italic text go outside its marks
function marked(mark: string, inner: string): string {
  const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(inner)!;
  return match[2] ? `${match[1]}${mark}${match[2]}${mark}${match[3]}` : inner;
}

interface Chapter {
  page: Page;
  name: string;
  // Each heading's id on the site, by its place among the chapter's headings
  headingIds: Map<string, number>;
  headings: number;
  // The last heading before each other id of the site
  otherIds: Map<string, number>;
  // Each picture's path in the book and in the copy of the site
  pictures: Map<string, string>;
}

class Writer {
  constructor(
    private chapter: Chapter,
    private inCell = false,
  ) {}

  inline(node: Node): string {
    if (node.nodeType === 3) return escape(node.textContent ?? '');
    if (node.nodeType !== 1) return '';
    const element = node as Element;
    const inner = () => Array.from(element.childNodes, (child) => this.inline(child)).join('');
    switch (element.tagName) {
      case 'CODE':
        return inlineCode(element.textContent ?? '');
      case 'STRONG':
      case 'B':
        return marked('**', inner());
      case 'EM':
      case 'I':
        return marked('*', inner());
      case 'BR':
        return this.inCell ? '<br>' : '\\\n';
      case 'ABBR': {
        // Its meaning shows on hover on the site, beside it here
        const title = element.getAttribute('title');
        return title ? `${inner()} (${escape(title)})` : inner();
      }
      case 'IMG':
        return this.picture(element);
      case 'SPAN':
        // Text the challenges give to copy, in a grey box on the site
        return element.classList.contains('selectable')
          ? inlineCode(element.textContent ?? '')
          : inner();
      case 'A': {
        const text = inner().trim();
        return text ? `[${text}](${this.link(element.getAttribute('href') ?? '')})` : '';
      }
      default:
        return inner();
    }
  }

  // A link of the page: to a chapter, a section of one, or the site
  link(href: string): string {
    const url = new URL(href, SITE + this.chapter.page.address);
    if (url.origin !== SITE) return href;
    // A file of the site (a challenge's zip) stays a link to it
    if (/\.(?!html$)\w+$/.test(url.pathname)) return url.href;
    return `LINK:${url.pathname.replace(/\.html$/, '/').replace(/\/?$/, '/')}${url.hash}`;
  }

  paragraph(nodes: Node[]): string {
    return escapeStart(
      nodes
        .map((node) => this.inline(node))
        .join('')
        .replace(/[ \t]*\\\n[ \t]*/g, '\\\n')
        .trim(),
    );
  }

  // A node's children as blocks: runs of inline nodes as paragraphs
  blocks(parent: Node): string[] {
    const out: string[] = [];
    let run: Node[] = [];
    const flush = () => {
      const text = this.paragraph(run);
      if (text) out.push(text);
      run = [];
    };
    for (const child of Array.from(parent.childNodes)) {
      if (isInline(child)) run.push(child);
      else if (child.nodeType === 1) {
        flush();
        out.push(...this.block(child as Element));
      }
    }
    flush();
    return out;
  }

  heading(element: Element, depth: number): string {
    const id = element.getAttribute('id');
    if (id) this.chapter.headingIds.set(id, this.chapter.headings);
    this.chapter.headings++;
    return `${'#'.repeat(depth)} ${this.paragraph(Array.from(element.childNodes)).replace(/^\\/, '')}`;
  }

  block(element: Element): string[] {
    const id = element.getAttribute('id');
    if (id && !/^H[1-6]$/.test(element.tagName)) {
      this.chapter.otherIds.set(id, Math.max(0, this.chapter.headings - 1));
    }
    const classes = element.classList;
    switch (element.tagName) {
      case 'H1':
        return [this.heading(element, 1)];
      case 'H2':
      case 'H3':
      case 'H4':
      case 'H5':
      case 'H6':
        return [this.heading(element, Number(element.tagName[1]))];
      case 'P': {
        const text = this.paragraph(Array.from(element.childNodes));
        if (!text) return [];
        if (classes.contains('try-this')) return [`> [!TIP] Try this\n> ${text}`];
        if (classes.contains('big-point')) return [quoted([text])];
        return [text];
      }
      case 'UL':
      case 'OL':
        return [this.list(element)];
      case 'PEN-DEMO':
        return [this.demo(element)];
      case 'CODE-BLOCK': {
        const language = element.getAttribute('lang') === 'css' ? 'css' : 'html';
        const title = classes.contains('code-example-good')
          ? 'title="Good"'
          : classes.contains('code-example-bad')
            ? 'title="Bad"'
            : '';
        return [fenced(language, element.getAttribute('code') ?? '', title)];
      }
      case 'PRE':
        return [fenced('html', element.textContent ?? '')];
      case 'FIGURE':
        return this.figure(element);
      case 'TABLE':
        return [this.table(element)];
      case 'DL':
        return this.terms(element);
      case 'DETAILS': {
        const summary = element.querySelector(':scope > summary');
        const rest = new Writer(this.chapter, this.inCell);
        summary?.remove();
        return [...(summary ? [this.heading(summary, 3)] : []), ...rest.blocks(element)];
      }
      case 'FORM':
        return [this.checklist(element)];
      case 'SVG':
      case 'svg':
      case 'NAV':
      case 'SCRIPT':
      case 'STYLE':
        return [];
      case 'DIV':
        if (classes.contains('video-demo')) {
          const src = element.querySelector('iframe')!.getAttribute('src')!;
          return [`[Watch the video lesson](${src})`];
        }
        if (classes.contains('lesson-quiz-container')) {
          const href = element.querySelector('a.quiz-link')!.getAttribute('href')!;
          return [`[Take the quiz on the Guidebook site](${new URL(href, SITE).href})`];
        }
        if (classes.contains('big-point')) return [quoted(this.blocks(element))];
        // Text the challenges give to copy, in a box of its own on the site;
        // code to copy is a code block already
        if (classes.contains('selectable') && !element.querySelector('pre')) {
          return [quoted(this.blocks(element))];
        }
        if (classes.contains('box-model-demo')) return [this.widget(element)];
        return this.blocks(element);
      default:
        return this.blocks(element);
    }
  }

  list(element: Element): string {
    const ordered = element.tagName === 'OL';
    let number = Number(element.getAttribute('start') ?? 1);
    const items = Array.from(element.children).filter((child) => child.tagName === 'LI');
    // An item's blocks, a list nested under its text without a blank line
    const texts = items.map((item) =>
      this.blocks(item).reduce(
        (text, block) =>
          text ? `${text}${/^(- |\d+\. )/.test(block) ? '\n' : '\n\n'}${block}` : block,
        '',
      ),
    );
    const loose = texts.some((text) => text.includes('\n\n'));
    return texts
      .map((text) => {
        const marker = ordered ? `${number++}. ` : '- ';
        const indent = ' '.repeat(marker.length);
        return (
          marker +
          text
            .split('\n')
            .map((line, i) => (i && line ? indent + line : line))
            .join('\n')
        );
      })
      .join(loose ? '\n\n' : '\n');
  }

  demo(element: Element): string {
    const tab = element.getAttribute('selected-tab');
    const demo: BookDemo = {
      html: element.getAttribute('html-code') ?? '',
      css: element.getAttribute('css-code') ?? '',
      ...(tab === 'html' || tab === 'css' ? { tab } : {}),
    };
    return fenced('demo', JSON.stringify(demo, null, 2));
  }

  // The Box Model page's widget: its HTML with the page's script that moves
  // it, and its style sheet with the site's colours it reads
  widget(element: Element): string {
    const document = element.ownerDocument;
    const style = Array.from(document.querySelectorAll('style'))
      .map((node) => node.textContent ?? '')
      .find((css) => css.includes('.box-model-demo'));
    const script = Array.from(document.querySelectorAll('script:not([src])'))
      .map((node) => node.textContent ?? '')
      .find((js) => js.includes('adjuster('));
    if (!style || !script) throw new Error('the Box Model widget lost its style or its script');
    const demo: BookDemo = {
      html: `${element.outerHTML}\n\n<script>${script}</script>`,
      css: SITE_COLOURS + dedent(style),
    };
    return fenced('demo', JSON.stringify(demo, null, 2));
  }

  // A picture of the site, a file of the book at the same path
  picture(img: Element, caption = ''): string {
    const file = img.getAttribute('src')!.replace(/^\//, '');
    this.chapter.pictures.set(file, file);
    const alt = (img.getAttribute('alt') ?? '').replace(/[[\]\\]/g, '\\$&');
    const title = caption ? ` "${caption.replace(/["\\]/g, '\\$&')}"` : '';
    return `![${alt}](${file}${title})`;
  }

  figure(element: Element): string[] {
    const caption = element.querySelector('figcaption');
    const img = element.querySelector('img');
    if (img) {
      return [
        this.picture(img, caption ? (caption.textContent ?? '').replace(/\s+/g, ' ').trim() : ''),
      ];
    }
    // Code with its caption under it
    caption?.remove();
    const blocks = this.blocks(element);
    return caption ? [...blocks, `*${this.paragraph(Array.from(caption.childNodes))}*`] : blocks;
  }

  table(element: Element): string {
    const cells = new Writer(this.chapter, true);
    const rows = Array.from(element.querySelectorAll('tr')).map((row) =>
      Array.from(row.children).map((cell) =>
        cells.blocks(cell).join('<br>').replace(/\n/g, ' ').replace(/\|/g, '\\|'),
      ),
    );
    const [head, ...body] = rows;
    const line = (row: string[]) => `| ${row.join(' | ')} |`;
    return [line(head), line(head.map(() => '---')), ...body.map(line)].join('\n');
  }

  // A list of terms: each term in bold over its text
  terms(element: Element): string[] {
    const out: string[] = [];
    let term: string | null = null;
    for (const child of Array.from(element.children)) {
      if (child.tagName === 'DT') {
        if (term) out.push(term);
        term = marked('**', this.paragraph(Array.from(child.childNodes)));
      } else if (child.tagName === 'DD') {
        const [first = '', ...rest] = this.blocks(child);
        out.push(term ? `${term}\\\n${first}` : first, ...rest);
        term = null;
      }
    }
    if (term) out.push(term);
    return out;
  }

  // The checklist's boxes: a task list, shown, not saved
  checklist(element: Element): string {
    return Array.from(element.querySelectorAll('input[type="checkbox"]'))
      .map((box) => {
        const label = element.querySelector(`label[for="${box.id}"]`)!;
        return `- [ ] ${this.paragraph(Array.from(label.childNodes))}`;
      })
      .join('\n');
  }
}

const quoted = (blocks: string[]) =>
  blocks
    .join('\n\n')
    .split('\n')
    .map((line) => (line ? `> ${line}` : '>'))
    .join('\n');

// A style sheet of the page, its indent taken off
function dedent(text: string): string {
  const lines = text
    .replace(/^\s*\n/, '')
    .replace(/\s+$/, '')
    .split('\n');
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => /^\s*/.exec(line)![0].length),
  );
  return `${lines.map((line) => line.slice(indent).replace(/\s+$/, '')).join('\n')}\n`;
}

// A chapter's text, its links to the site still marked LINK:
function draftChapter(page: Page): { chapter: Chapter; text: string } {
  const chapter: Chapter = {
    page,
    name: chapterName(page.title),
    headingIds: new Map(),
    headings: 0,
    otherIds: new Map(),
    pictures: new Map(),
  };
  const article = articleOf(fs.readFileSync(pageFile(page.address), 'utf8'), page.address);
  let text = new Writer(chapter).blocks(article).join('\n\n');
  // A picture named like a section (flex-direction.png under Flex Direction)
  // would share its id: it is the section's illustration, as its alt says
  const ids = new Set(headingsOf(parseChapter(text)).map((h) => h.id));
  for (const file of [...chapter.pictures.keys()]) {
    if (!ids.has(pictureId(file))) continue;
    const renamed = file.replace(/(\.\w+)$/, '-illustration$1');
    text = text.replace(`](${file}`, () => `](${renamed}`);
    chapter.pictures.delete(file);
    chapter.pictures.set(renamed, file);
  }
  // The pictures the live examples name are the book's files too
  const shown = new Set(chapter.pictures.values());
  for (const file of filesOf(article, page.address).keys()) {
    if (!shown.has(file)) chapter.pictures.set(file, file);
  }
  return { chapter, text: `${text}\n` };
}

// Every link to the site leads to its chapter, or its section; a link to
// an id no page has is a problem, named in `problems`
function resolveLinks(
  draft: { chapter: Chapter; text: string },
  chapters: Map<string, { chapter: Chapter; ids: string[] }>,
  problems: string[],
): string {
  return draft.text.replace(/\(LINK:([^)]*)\)/g, (_, link: string) => {
    const [address, site = ''] = (LINK_FIXES[link] ?? link).split('#');
    const target = chapters.get(address);
    if (!target) return `(${SITE}${link})`;
    const file = `${target.chapter.name}.md`;
    const place = site
      ? (target.chapter.headingIds.get(decodeURIComponent(site)) ??
        target.chapter.otherIds.get(decodeURIComponent(site)))
      : 0;
    if (place === undefined) {
      problems.push(`${draft.chapter.page.address}: the link to ${link} leads to no section`);
      return `(${file})`;
    }
    // The chapter's title has no section of its own
    if (place === 0) return `(${file})`;
    const here = target.chapter.name === draft.chapter.name ? '' : file;
    return `(${here}#${target.ids[place]})`;
  });
}

function lessonLinks(texts: Map<string, string>, chapters: Chapter[]): BookLessonLink[] {
  return LESSON_LINKS.flatMap(([lessons, title, section]) => {
    const chapter = chapters.find((c) => c.page.title === title);
    if (!chapter) throw new Error(`${lessons[0]}: no chapter "${title}"`);
    let id: string | undefined;
    if (section) {
      const heading = headingsOf(parseChapter(texts.get(chapter.name)!)).find(
        (h) => h.text === section,
      );
      if (!heading) throw new Error(`${lessons[0]}: "${title}" has no section "${section}"`);
      id = heading.id;
    }
    return lessons.map((lesson) => ({
      lesson,
      chapter: chapter.name,
      ...(id ? { section: id } : {}),
    }));
  });
}

const licence = (read: string) => `# HTML & CSS Guidebook

HTML & CSS Guidebook, by Josiah Spence.
Online: ${SITE}/

This book is made available under a Creative Commons
Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0), and so
is this version of it.

Full license text: https://creativecommons.org/licenses/by-nc/4.0/legalcode

CyberStars publishes it as web pages, one per chapter, converted from the
pages of the site as they read on ${read}. The changes: the live examples
are drawn by the CyberStars reader, the video lessons and the quizzes are
links to them on their sites, and each long dash is written with a comma or
a full stop, rarely brackets.
`;

function convert() {
  const pages = tableOfContents(fs.readFileSync(path.join(SAVED, 'home.html'), 'utf8'));
  const { read } = JSON.parse(fs.readFileSync(path.join(SAVED, 'read.json'), 'utf8')) as {
    read: string;
  };
  const drafts = pages.map(draftChapter);
  const byAddress = new Map(
    drafts.map((draft) => {
      const ids = headingsOf(parseChapter(draft.text)).map((h) => h.id);
      if (ids.length !== draft.chapter.headings) {
        throw new Error(
          `${draft.chapter.page.address}: ${ids.length} headings, not ${draft.chapter.headings}`,
        );
      }
      return [draft.chapter.page.address, { chapter: draft.chapter, ids }];
    }),
  );
  const problems: string[] = [];
  const texts = new Map(
    drafts.map((draft) => [
      draft.chapter.name,
      withoutDashes(DASHES, '\u2014', draft.chapter.name, resolveLinks(draft, byAddress, problems)),
    ]),
  );

  if (problems.length) throw new Error(problems.join('\n'));
  const chapters: BookChapter[] = drafts.map(({ chapter }, i) => ({
    name: chapter.name,
    title: chapter.page.title,
    number: String(i + 1),
    part: chapter.page.part,
    original: SITE + chapter.page.address,
  }));
  const book: Book = {
    title: 'HTML & CSS Guidebook',
    authors: ['Josiah Spence'],
    course: 'web-dev',
    licence: { name: 'CC BY-NC 4.0', url: 'https://creativecommons.org/licenses/by-nc/4.0/' },
    source: { url: `${SITE}/`, version: `read on ${read}` },
    changes:
      'converted to web pages; videos and quizzes replaced by links; each long dash written with a comma or a full stop',
    chapters,
    lessons: lessonLinks(
      texts,
      drafts.map((d) => d.chapter),
    ),
  };

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'book.json'), `${JSON.stringify(book, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT, 'LICENSE.md'), licence(read));
  for (const { chapter } of drafts) {
    fs.writeFileSync(path.join(OUT, `${chapter.name}.md`), texts.get(chapter.name)!);
    for (const [file, saved] of chapter.pictures) {
      fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
      fs.copyFileSync(path.join(SAVED, 'files', saved), path.join(OUT, file));
    }
  }
  console.log(
    `books/html-css-guidebook: ${chapters.length} chapters, ${book.lessons.length} lesson links`,
  );
}

if (process.argv.includes('--fetch')) await fetchSite();
convert();
