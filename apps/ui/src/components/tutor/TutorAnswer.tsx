import { lazy, Suspense, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router';
import { CopyButton } from '../code/CopyButton';

// The phone's panel covers the page, so a link it follows would open out of
// sight. There the panel steps aside; on a wider screen it stays beside the page.
const PHONE = '(max-width: 767px)';

// The parsers only load once an answer holds a code block that names its language
const HighlightedCode = lazy(() =>
  import('../code/HighlightedCode').then((m) => ({ default: m.HighlightedCode })),
);

// The part of the markdown tree react-markdown hands a component
interface Node {
  type: string;
  value?: string;
  children?: Node[];
}

function textOf(node: Node): string {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(textOf).join('');
}

// A code block with a button that copies it as written, coloured or not. Kept
// out of components() so it stays the same component on every render and the
// note survives an answer still arriving.
function CodeBlock({ node, children }: { node?: Node; children?: ReactNode }) {
  return (
    <div className="tutor-code code-copy-host">
      <pre>{children}</pre>
      {/* The block's text ends on the newline before the closing fence */}
      <CopyButton text={() => (node ? textOf(node).replace(/\n$/, '') : '')} />
    </div>
  );
}

// An in-app path changes the page without a reload; anything else opens in a
// new tab. A lesson chat keeps the student on the lesson, so there an in-app
// link stays plain words. Code stays plain code: an answer is something to
// read, not to run.
function components(onInAppLink: (() => void) | null): Components {
  return {
    pre: CodeBlock,
    code({ className, children }) {
      const lang = /language-(\S+)/.exec(className ?? '')?.[1];
      if (!lang) return <code className={className}>{children}</code>;
      const code = String(children).replace(/\n$/, '');
      return (
        <Suspense fallback={<code>{code}</code>}>
          <HighlightedCode lang={lang} code={code} />
        </Suspense>
      );
    },
    a({ href, children }) {
      if (href?.startsWith('/') && !href.startsWith('//')) {
        if (!onInAppLink) return <>{children}</>;
        return (
          <Link
            to={href}
            onClick={() => {
              if (window.matchMedia(PHONE).matches) onInAppLink();
            }}
          >
            {children}
          </Link>
        );
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    },
  };
}

export function TutorAnswer({
  text,
  onInAppLink,
  streaming,
}: {
  text: string;
  // Null where in-app links are not followed.
  onInAppLink: (() => void) | null;
  // Still arriving: it ends on a blinking caret
  streaming?: boolean;
}) {
  return (
    <div className={`tutor-answer ${streaming ? 'tutor-streaming' : ''}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components(onInAppLink)}
        disallowedElements={['img']}
        unwrapDisallowed
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
