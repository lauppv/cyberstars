import { lazy, memo, Suspense } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import { CodeCell } from '../code/CodeCell';
import { StringIndexTable } from './StringIndexTable';
import { remarkGreen } from './remarkGreen';
import { parseVisual } from '../visual/parseVisual';
import { parseGuess } from '../terminal/git/parseGuess';
import { parseFilm } from '../terminal/git/parseFilm';
import { parseMessages } from '../terminal/git/parseMessages';
import { parseWiring } from '../embedded/parseWiring';
import { parseSignal } from '../embedded/parseSignal';
import { parseFoundIn } from '../embedded/parseFoundIn';
import { isSketchRun, parseSketchRun } from '../embedded/parseSketchRun';
import { PLAYGROUND_NAME, PLAYGROUND_NAME_MAX } from '@cyberstars/shared/terminal';
import type { Components } from 'react-markdown';
import { EDITABLE_LANGS } from '../code/editableLangs';

interface MarkdownRendererProps {
  content: string;
}

// A web lesson's preview cell is its own chunk too, with CodeMirror's HTML and
// CSS and the preview's builder
const WebPreviewCell = lazy(() =>
  import('../web/WebPreviewCell').then((m) => ({ default: m.WebPreviewCell })),
);
const PREVIEW_LANGS = ['html', 'css'];

// The player is its own chunk, fetched only when a lesson has a visual
const VisualPlayer = lazy(() =>
  import('../visual/VisualPlayer').then((m) => ({ default: m.VisualPlayer })),
);

// A Git lesson's guess (#702) and the history it draws, the same way
const GuessBlock = lazy(() =>
  import('../terminal/git/GuessBlock').then((m) => ({ default: m.GuessBlock })),
);

// And its films (```repo, ```places), the team's chat (```message) and the
// team itself (```team)
const GitFilm = lazy(() => import('../terminal/git/GitFilm').then((m) => ({ default: m.GitFilm })));
const TeamChat = lazy(() =>
  import('../terminal/git/TeamChat').then((m) => ({ default: m.TeamChat })),
);
const TeamCard = lazy(() =>
  import('../terminal/git/TeamCard').then((m) => ({ default: m.TeamCard })),
);

// A terminal lesson's playground (```playground), the same way
const Playground = lazy(() =>
  import('../terminal/playground/Playground').then((m) => ({ default: m.Playground })),
);

// An embedded lesson's wiring picture (```wiring), signals (```signal) and the
// card that ends it (```found-in), the same way
const WiringPicture = lazy(() =>
  import('../embedded/WiringPicture').then((m) => ({ default: m.WiringPicture })),
);
const SignalFilm = lazy(() =>
  import('../embedded/SignalFilm').then((m) => ({ default: m.SignalFilm })),
);
const FoundInCard = lazy(() =>
  import('../embedded/FoundInCard').then((m) => ({ default: m.FoundInCard })),
);
// And the chip with its pins (```chip), the same way
const ChipPicture = lazy(() =>
  import('../embedded/ChipPicture').then((m) => ({ default: m.ChipPicture })),
);

// And its examples that run in the text (```cpp run), the same way
const SketchCell = lazy(() =>
  import('../embedded/SketchCell').then((m) => ({ default: m.SketchCell })),
);

const components: Components = {
  strong({ children }) {
    return <strong style={{ color: 'var(--output)' }}>{children}</strong>;
  },
  table({ children }) {
    return (
      <div className="overflow-x-auto my-4">
        <table className="w-auto border-collapse text-sm">{children}</table>
      </div>
    );
  },
  th({ children }) {
    return (
      <th className="border border-[var(--border)] bg-[rgba(123,173,219,0.12)] px-4 py-2 text-left font-semibold">
        {children}
      </th>
    );
  },
  td({ children }) {
    return <td className="border border-[var(--border)] px-4 py-2">{children}</td>;
  },
  pre({ children }) {
    return <pre style={{ margin: 0, padding: 0, background: 'transparent' }}>{children}</pre>;
  },
  code({ className, children, node, ...props }) {
    // A tag may have a hyphen, as ```found-in has
    const match = /language-([\w-]+)/.exec(className || '');
    const lang = match?.[1]?.toLowerCase();
    // Fenced blocks without a language tag (plain ```) get no className from
    // remark, same as true inline code. The only distinguishing signal is
    // that fenced content is multi-line (a real `inline code` span never is).
    // Without this, untagged multi-line fences render with inline code's box
    // model, which only pads the first/last visual line, making the block
    // look indented.
    const isInline = !className && !String(children).includes('\n');

    if (!isInline && lang === 'strindex') {
      const lines = String(children).replace(/\n$/, '').split('\n');
      const text = lines[0] ?? '';
      // A position lights blue, or green with :green ("^ 0 1:green"). Anything else, the
      // empty piece a space after the caret leaves included, lights nothing
      const highlight: number[] = [];
      const green: number[] = [];
      for (const piece of (lines[1] ?? '').replace(/^\^/, '').split(/[\s,]+/)) {
        const match = /^(\d+)(:green)?$/.exec(piece);
        if (match) (match[2] ? green : highlight).push(Number(match[1]));
      }
      return <StringIndexTable text={text} highlight={highlight} green={green} />;
    }

    // A visual the parser can't read falls through to a plain code block
    const visual = !isInline && lang === 'visual' ? parseVisual(String(children)) : null;
    if (visual) {
      return (
        <Suspense fallback={<div className="my-4 panel rounded min-h-[170px]" />}>
          <VisualPlayer visual={visual} />
        </Suspense>
      );
    }

    // A guess the parser can't read falls through to a plain code block too
    const guess = !isInline && lang === 'guess' ? parseGuess(String(children)) : null;
    if (guess && 'guess' in guess) {
      return (
        <Suspense fallback={<div className="my-4 panel rounded min-h-[300px]" />}>
          {/* Keyed by its source, so a pick never carries over to the next lesson's guess */}
          <GuessBlock key={String(children)} guess={guess.guess} />
        </Suspense>
      );
    }

    // A film or a chat the parser can't read falls through to a plain code block too
    if (!isInline && (lang === 'repo' || lang === 'places')) {
      const read = parseFilm(lang, String(children));
      if ('film' in read) {
        return (
          <Suspense fallback={<div className="my-4 panel rounded min-h-[260px]" />}>
            <GitFilm key={String(children)} film={read.film} />
          </Suspense>
        );
      }
    }
    if (!isInline && lang === 'message') {
      const read = parseMessages(String(children));
      if ('messages' in read) {
        return (
          <Suspense fallback={<div className="my-4 min-h-[60px]" />}>
            <TeamChat messages={read.messages} />
          </Suspense>
        );
      }
    }
    if (!isInline && lang === 'playground') {
      const name = String(children).trim();
      if (name.length <= PLAYGROUND_NAME_MAX && PLAYGROUND_NAME.test(name)) {
        return (
          <Suspense fallback={<div className="my-4 panel rounded min-h-[140px]" />}>
            <Playground key={name} name={name} />
          </Suspense>
        );
      }
    }
    if (!isInline && lang === 'wiring') {
      const read = parseWiring(String(children));
      if ('wires' in read) {
        return (
          <Suspense fallback={<div className="my-4 panel rounded min-h-[120px]" />}>
            <WiringPicture wires={read.wires} />
          </Suspense>
        );
      }
    }
    if (!isInline && lang === 'signal') {
      const read = parseSignal(String(children));
      if ('signal' in read) {
        return (
          <Suspense fallback={<div className="my-4 panel rounded min-h-[160px]" />}>
            <SignalFilm key={String(children)} signal={read.signal} />
          </Suspense>
        );
      }
    }
    if (!isInline && lang === 'found-in') {
      const read = parseFoundIn(String(children));
      if ('foundIn' in read) {
        return (
          <Suspense fallback={<div className="my-6 rounded min-h-[140px]" />}>
            <FoundInCard foundIn={read.foundIn} />
          </Suspense>
        );
      }
    }
    if (!isInline && lang === 'chip') {
      return (
        <Suspense fallback={<div className="my-4 panel rounded min-h-[180px]" />}>
          <ChipPicture />
        </Suspense>
      );
    }
    if (!isInline && lang === 'team') {
      return (
        <Suspense fallback={<div className="my-4 panel rounded min-h-[200px]" />}>
          <TeamCard />
        </Suspense>
      );
    }

    // ```html preview / ```css preview: the page it makes shows under it;
    // ```html preview scroll keeps the frame short, the page scrolling in it
    const meta = (node?.data as { meta?: unknown } | undefined)?.meta;
    const words = typeof meta === 'string' ? meta.trim().split(/\s+/) : [];
    if (!isInline && lang && PREVIEW_LANGS.includes(lang) && words.includes('preview')) {
      const source = String(children).replace(/\n$/, '');
      return (
        <Suspense fallback={<div className="my-4 panel rounded min-h-[140px]" />}>
          <WebPreviewCell
            key={source}
            source={source}
            language={lang}
            scroll={words.includes('scroll')}
          />
        </Suspense>
      );
    }

    // ```cpp run led: the sketch runs under its code, on a board with an LED
    if (!isInline && lang === 'cpp' && isSketchRun(words)) {
      const read = parseSketchRun(words);
      if ('scenario' in read) {
        const source = String(children).replace(/\n$/, '');
        return (
          <Suspense fallback={<div className="my-4 panel rounded min-h-[180px]" />}>
            <SketchCell key={source} source={source} scenario={read.scenario} />
          </Suspense>
        );
      }
    }

    if (!isInline && lang && EDITABLE_LANGS.includes(lang)) {
      const code = String(children).trim();
      return <CodeCell key={code} initialCode={code} language={lang} />;
    }

    if (isInline) {
      return (
        <code
          className={className}
          style={{ background: '#111820', padding: '4px 6px', borderRadius: '4px' }}
          {...props}
        >
          {children}
        </code>
      );
    }

    return (
      <code
        className={`${className ?? ''} panel`.trim()}
        style={{
          display: 'block',
          // Same gap as a CodeCell's my-4, so the text after an output block doesn't touch it
          margin: '16px 0',
          padding: '12px 16px',
          borderRadius: '6px',
        }}
        {...props}
      >
        {String(children).replace(/^\n/, '')}
      </code>
    );
  },
};

// Memoized: the lesson page renders on every key typed in the editor, and the text, with its code
// cells and visuals, only changes with the lesson
export const MarkdownRenderer = memo(function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose text-[#d0d4de] break-words [&_pre]:whitespace-pre-wrap [&_pre]:break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkDirective, remarkGreen]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});
