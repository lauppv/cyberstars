import { memo, useContext, useMemo } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Components, Options } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Element, ElementContent } from 'hast';
import { HighlightedCode } from '../code/HighlightedCode';
import { remarkBook, type BookNoteKind } from './remarkBook';
import { BookLinkContext } from './bookLinks';
import { BookDemoBlock } from './BookDemoBlock';
import { BookDemoContext } from './bookDemoContext';
import { BOOK_DEMO_LANG } from '@cyberstars/shared/books';

// What a book that turns math on adds: remark-math and rehype-katex, loaded
// with KaTeX's styles only for such a book (bookMath.ts)
export interface BookMath {
  remark: NonNullable<Options['remarkPlugins']>[number];
  rehype: NonNullable<Options['rehypePlugins']>[number];
}

function textOf(node: ElementContent): string {
  if (node.type === 'text') return node.value;
  if (node.type === 'element') return node.children.map(textOf).join('');
  return '';
}

// A code listing as the book has it: read-only, in the editor's colours, with
// its title over it and its line numbers beside it when the book gives them
function BookCode({
  code,
  lang,
  start,
  title,
}: {
  code: string;
  lang: string;
  start?: number;
  title?: string;
}) {
  const lines = code.split('\n').length;
  return (
    <figure className="book-code">
      {title !== undefined && <figcaption className="book-code-title">{title}</figcaption>}
      <div className="book-code-body">
        {start !== undefined && (
          <pre className="book-code-numbers" aria-hidden="true">
            {Array.from({ length: lines }, (_, i) => start + i).join('\n')}
          </pre>
        )}
        <pre className="book-code-text">
          <HighlightedCode lang={lang} code={code} />
        </pre>
      </div>
    </figure>
  );
}

// Whether a node holds any text but spaces, or a picture
function hasText(node: Element | ElementContent): boolean {
  if (node.type === 'text') return node.value.trim() !== '';
  if (node.type === 'element' && node.tagName === 'img') return true;
  return 'children' in node && node.children.some(hasText);
}

function NoteTitle({ kind, children }: { kind: BookNoteKind; children: ReactNode }) {
  const { t } = useTranslation();
  const empty = Array.isArray(children) ? children.length === 0 : children == null;
  return <p className="book-note-title">{empty ? t(`books.note.${kind}`) : children}</p>;
}

// A link inside the book: whoever draws the text may take a plain click on it
// (BookLinkContext), as the reader does to show another chapter beside this
// one; a click with a key held, for a new tab, stays the browser's. A link to
// a place on this page that the book's links did not make (a footnote and its
// way back) keeps the page's query, so `?lang=en` stays
function BookLink({
  href,
  children,
  ...rest
}: { href: string; children?: ReactNode } & Omit<ComponentProps<'a'>, 'href'>) {
  const onLink = useContext(BookLinkContext);
  const { search } = useLocation();
  return (
    <Link
      {...rest}
      to={href.startsWith('#') ? { search, hash: href } : href}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (onLink?.(href)) e.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}

const components: Components = {
  pre({ node }) {
    const code = node?.children[0];
    if (code?.type !== 'element' || code.tagName !== 'code') return <pre />;
    const props = (code as Element).properties;
    if (props.dataLang === BOOK_DEMO_LANG) return <BookDemoBlock source={textOf(code)} />;
    return (
      <BookCode
        code={textOf(code).replace(/\n$/, '')}
        lang={String(props.dataLang ?? 'text')}
        start={props.dataStart === undefined ? undefined : Number(props.dataStart)}
        title={props.dataTitle === undefined ? undefined : String(props.dataTitle)}
      />
    );
  },
  p({ node, children, ...rest }) {
    const kind = node?.properties.dataNote as BookNoteKind | undefined;
    if (kind) return <NoteTitle kind={kind}>{children}</NoteTitle>;
    return <p {...rest}>{children}</p>;
  },
  a({ href = '', children, node: _node, ...rest }) {
    if (/^[#?]/.test(href) || (href.startsWith('/') && !href.startsWith('//'))) {
      return (
        <BookLink {...rest} href={href}>
          {children}
        </BookLink>
      );
    }
    return (
      <a {...rest} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  },
  img({ node: _node, ...rest }) {
    return <img {...rest} />;
  },
  // A table with no heading row has an empty one in GitHub Markdown, which
  // needs one: it is left out rather than drawn as a thin bar
  thead({ node, children, ...rest }) {
    return node && !hasText(node) ? null : <thead {...rest}>{children}</thead>;
  },
  table({ node: _node, children, ...rest }) {
    return (
      <div className="book-table">
        <table {...rest}>{children}</table>
      </div>
    );
  },
};

// A chapter's text as the book writes it: GitHub Markdown with notes, figures,
// footnotes and task lists (shown, not saved), math when the book turns it
// on, code that never runs and live examples of a page (```demo). It knows
// nothing of the lessons' blocks. Drawn `still`, as the page counter draws
// it, a live example keeps its size but loads no editor and no page. A
// chapter of a translation is `translated`: its headings carry their ids.
// `query` goes with every link in the book (`?lang=en`).
export const BookText = memo(function BookText({
  text,
  book,
  math,
  still = false,
  translated = false,
  query = '',
}: {
  text: string;
  book: string;
  math?: BookMath;
  still?: boolean;
  translated?: boolean;
  query?: string;
}) {
  const { t } = useTranslation();
  const demos = useMemo(() => ({ book, live: !still }), [book, still]);
  return (
    <BookDemoContext.Provider value={demos}>
      <ReactMarkdown
        remarkPlugins={[
          remarkGfm,
          ...(math ? [math.remark] : []),
          [remarkBook, { book, translated, query }],
        ]}
        rehypePlugins={math ? [math.rehype] : []}
        remarkRehypeOptions={{
          footnoteLabel: t('books.footnotes'),
          footnoteBackLabel: t('books.footnoteBack'),
        }}
        components={components}
      >
        {text}
      </ReactMarkdown>
    </BookDemoContext.Provider>
  );
});
