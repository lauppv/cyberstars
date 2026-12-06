import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Check, Copy, X } from 'lucide-react';

// The phone's panel covers the page, so a link it follows would open out of
// sight. There the panel steps aside; on a wider screen it stays beside the page.
const PHONE = '(max-width: 767px)';

// The parsers only load once an answer holds a code block that names its language
const TutorCode = lazy(() => import('./TutorCode').then((m) => ({ default: m.TutorCode })));

// How long the copy button says it copied, or couldn't
const COPY_NOTE_MS = 2000;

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
  const { t } = useTranslation();
  const [note, setNote] = useState<'copied' | 'failed' | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    // The block's text ends on the newline before the closing fence
    const text = node ? textOf(node).replace(/\n$/, '') : '';
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      // No clipboard (a page not served over https) or the browser said no
    }
    setNote(copied ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(null), COPY_NOTE_MS);
  };

  const label =
    note === 'copied'
      ? t('tutor.copied')
      : note === 'failed'
        ? t('tutor.copyFailed')
        : t('tutor.copyCode');
  const Icon = note === 'copied' ? Check : note === 'failed' ? X : Copy;
  return (
    <div className="tutor-code">
      <pre>{children}</pre>
      <button
        type="button"
        className={`tutor-copy ${note ? `tutor-copy-${note}` : ''}`}
        onClick={() => void copy()}
        aria-label={label}
        title={label}
      >
        <Icon size={14} aria-hidden="true" />
      </button>
      <span className="sr-only" role="status">
        {note ? label : ''}
      </span>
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
          <TutorCode lang={lang} code={code} />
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
