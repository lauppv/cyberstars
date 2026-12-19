// What a crawler, an AI answer engine or a link preview reads on a public
// page: the content as plain HTML with real links, no editor, no script. A
// browser that runs scripts never shows it (public/boot.js hides it before the
// first paint) and gets the app instead. The landing page is the exception:
// it's the app's own LandingPage, see scripts/prerender.tsx.
import i18n from 'i18next';
import { Children, isValidElement, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import { remarkGreen } from '../components/markdown/remarkGreen';
import { parseFilm } from '../components/terminal/git/parseFilm';
import { parseGuess } from '../components/terminal/git/parseGuess';
import { parseMessages } from '../components/terminal/git/parseMessages';
import { fullNameOf, GIT_TEAM, type Speaker } from '../components/terminal/git/team';
import { parseWiring } from '../components/embedded/parseWiring';
import { wireInWords } from '../components/embedded/wireInWords';
import { parseSignal, type SignalFrame } from '../components/embedded/parseSignal';
import { parseFoundIn } from '../components/embedded/parseFoundIn';
import { twinPath } from '../i18n';
import type { Link, Page } from './pages';

function Links({ links }: { links: (Link & { description?: string })[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.path}>
          <a href={link.path}>{link.label}</a>
          {link.description && <p>{link.description}</p>}
        </li>
      ))}
    </ul>
  );
}

// Text with `code` in it, as the Git course's captions and messages write it
function Words({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(`[^`\n]+`)/)
        .map((piece, i) =>
          /^`[^`]+`$/.test(piece) ? <code key={i}>{piece.slice(1, -1)}</code> : piece,
        )}
    </>
  );
}

// A fenced block's language and text, from the code element ReactMarkdown
// puts inside its pre
function fenceOf(children: ReactNode): { lang: string; source: string } | null {
  const code = Children.toArray(children)[0];
  if (!isValidElement<{ className?: string; children?: ReactNode }>(code)) return null;
  const lang = /language-(\S+)/.exec(code.props.className ?? '')?.[1];
  // an empty fence, as ```team is, has no text at all
  const source = code.props.children ?? '';
  return lang && typeof source === 'string' ? { lang, source } : null;
}

// A Git lesson's own fences (#737), which the app draws, in the words a
// crawler can read instead of their JSON: a film as its steps' captions, a
// guess as its command and why, the team's chat as a quote, the team as
// its names and roles, a drawn panel as its marks' words and a playground as
// a line saying the lesson page has one. A fence the app's parsers can't read stays a code
// block, as every other fence does.
function gitFence(lang: string, source: string, lng: string): ReactNode | null {
  const t = i18n.getFixedT(lng);
  if (lang === 'repo' || lang === 'places') {
    const read = parseFilm(lang, source);
    if (!('film' in read)) return null;
    return (
      <ol>
        {read.film.steps.map((step, i) => (
          <li key={i}>
            {step.command && (
              <>
                <code>{step.command}</code>:{' '}
              </>
            )}
            <Words text={step.caption} />
          </li>
        ))}
      </ol>
    );
  }
  if (lang === 'guess') {
    const read = parseGuess(source);
    if (!('guess' in read)) return null;
    return (
      <>
        <p>
          <code>{read.guess.command}</code>
        </p>
        <p>
          <Words text={read.guess.why} />
        </p>
      </>
    );
  }
  if (lang === 'message') {
    const read = parseMessages(source);
    if (!('messages' in read)) return null;
    const nameOf = (speaker: Speaker) =>
      speaker === 'you' ? t('gitTeam.you') : fullNameOf(speaker).split(' ')[0];
    return (
      <blockquote>
        {read.messages.map((message, i) => (
          <p key={i}>
            <strong>{nameOf(message.from)}</strong>: <Words text={message.text} />
          </p>
        ))}
      </blockquote>
    );
  }
  if (lang === 'playground') {
    return <p>{t('playground.onPage')}</p>;
  }
  if (lang === 'team') {
    return (
      <ul>
        {GIT_TEAM.map((member) => (
          <li key={member.key}>
            {member.name}, {t(`gitTeam.roles.${member.key}`)}
          </li>
        ))}
      </ul>
    );
  }
  return null;
}

const signalLines = (frame: SignalFrame) => (
  <ul>
    {frame.lines.map((line) => (
      <li key={line.name}>
        <code>{line.name}</code>: {line.words}
      </li>
    ))}
  </ul>
);

// An embedded lesson's own fences (#756), in words the same way: the wiring
// as a list of its wires, signals as their caption and each line's levels,
// step by step when they have steps, the chip as what it shows, and the card
// that ends the lesson as its title, words and uses
function embeddedFence(lang: string, source: string, lng: string): ReactNode | null {
  const t = i18n.getFixedT(lng);
  if (lang === 'wiring') {
    const read = parseWiring(source);
    if (!('wires' in read)) return null;
    return (
      <ul>
        {read.wires.map((wire) => (
          <li key={wire.pin}>{wireInWords(wire, t)}</li>
        ))}
      </ul>
    );
  }
  if (lang === 'signal') {
    const read = parseSignal(source);
    if (!('signal' in read)) return null;
    const { caption, frames } = read.signal;
    return (
      <>
        {caption && (
          <p>
            <Words text={caption} />
          </p>
        )}
        {frames.length === 1 ? (
          signalLines(frames[0])
        ) : (
          <ol>
            {frames.map((frame, i) => (
              <li key={i}>
                <Words text={frame.caption ?? ''} />
                {signalLines(frame)}
              </li>
            ))}
          </ol>
        )}
      </>
    );
  }
  if (lang === 'chip') return <p>{t('embeddedBlocks.chipInWords')}</p>;
  if (lang === 'found-in') {
    const read = parseFoundIn(source);
    if (!('foundIn' in read)) return null;
    return (
      <>
        <p>
          <strong>{t('embeddedBlocks.foundInTitle')}</strong>
        </p>
        <p>
          <Words text={read.foundIn.text} />
        </p>
        <ul>
          {read.foundIn.uses.map((use) => (
            <li key={use.icon}>
              <Words text={use.text} />
            </li>
          ))}
        </ul>
      </>
    );
  }
  return null;
}

// A lesson's code blocks stay plain, but for the Git and Embedded courses' own fences
function lessonBlocks(lng: string): Components {
  return {
    pre({ children, node: _node, ...rest }) {
      const fence = fenceOf(children);
      const drawn = fence
        ? (gitFence(fence.lang, fence.source, lng) ?? embeddedFence(fence.lang, fence.source, lng))
        : null;
      return drawn ?? <pre {...rest}>{children}</pre>;
    },
  };
}

function Content({ page }: { page: Page }): ReactNode {
  const t = i18n.getFixedT(page.lang);
  const { view } = page;
  switch (view.kind) {
    case 'courses':
      return (
        <>
          <h1>{t('nav.courses')}</h1>
          <Links links={view.courses} />
        </>
      );
    case 'course':
      return (
        <>
          <h1>{view.name}</h1>
          <p>{view.description}</p>
          <h2>{t('courses.chapters')}</h2>
          <ol>
            {view.lessons.map((lesson) => (
              <li key={lesson.path}>
                <a href={lesson.path}>{lesson.label}</a>
              </li>
            ))}
          </ol>
        </>
      );
    case 'lesson':
      return (
        <>
          <h1>{view.title}</h1>
          {/* The app's MarkdownRenderer turns code into editors, which need a
              browser; here every example stays a plain code block, and a Git
              lesson's films, guesses, chat and team become words (gitFence) */}
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkDirective, remarkGreen]}
            components={lessonBlocks(page.lang)}
          >
            {view.text}
          </ReactMarkdown>
          <nav>
            {view.previous && (
              <a href={view.previous.path} rel="prev">
                {t('lesson.previous')}: {view.previous.label}
              </a>
            )}{' '}
            {view.next && (
              <a href={view.next.path} rel="next">
                {t('lesson.next')}: {view.next.label}
              </a>
            )}
          </nav>
        </>
      );
    case 'algorithms':
      return (
        <>
          <h1>{t('nav.algorithms')}</h1>
          <Links links={view.courses} />
        </>
      );
    case 'challenges':
      return (
        <>
          <h1>{view.name}</h1>
          <p>{view.description}</p>
          <Links links={view.challenges} />
        </>
      );
    case 'almanac':
      return (
        <>
          <h1>{t('nav.almanac')}</h1>
          <Links links={view.articles} />
        </>
      );
    case 'article':
      return (
        <article>
          <h1>{view.article.title}</h1>
          {view.article.year && <p>{view.article.year}</p>}
          {view.article.photo && (
            <figure>
              <img src={view.article.photo.src} alt={view.article.photo.alt} />
              <figcaption>
                <a href={view.article.photo.source}>{view.article.photo.credit}</a>
                {`, ${view.article.photo.license}`}
              </figcaption>
            </figure>
          )}
          {view.article.fullText.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </article>
      );
    case 'projects':
      return (
        <>
          <h1>{t('nav.projects')}</h1>
          <Links links={view.languages} />
        </>
      );
    case 'projectSet':
      return (
        <>
          <h1>{view.name}</h1>
          <p>{view.description}</p>
          <Links links={view.projects} />
        </>
      );
    case 'project':
      return (
        <>
          <h1>{view.title}</h1>
          <ReactMarkdown remarkPlugins={[remarkGfm, remarkDirective, remarkGreen]}>
            {view.text}
          </ReactMarkdown>
          <nav>
            {view.previous && (
              <a href={view.previous.path} rel="prev">
                {t('projects.previous')}: {view.previous.label}
              </a>
            )}{' '}
            {view.next && (
              <a href={view.next.path} rel="next">
                {t('projects.next')}: {view.next.label}
              </a>
            )}
          </nav>
        </>
      );
    case 'landing':
      return null;
  }
}

export function StaticPage({ page }: { page: Page }) {
  const t = i18n.getFixedT(page.lang);
  const other = page.lang === 'en' ? 'ro' : 'en';
  const twin = page.alternates[other];
  return (
    <>
      <header>
        <a href={twinPath('/', page.lang)}>CyberStars</a>
        <nav>
          <a href={twinPath('/courses', page.lang)}>{t('nav.courses')}</a>{' '}
          <a href={twinPath('/algorithms', page.lang)}>{t('nav.algorithms')}</a>{' '}
          <a href={twinPath('/projects', page.lang)}>{t('nav.projects')}</a>{' '}
          <a href={twinPath('/almanac', page.lang)}>{t('nav.almanac')}</a>
          {twin && (
            <>
              {' '}
              <a href={twin} hrefLang={other} lang={other}>
                {t(`lang.${other}`)}
              </a>
            </>
          )}
        </nav>
      </header>
      <main>
        {page.breadcrumb.length > 1 && (
          <nav aria-label={t('common.breadcrumb')}>
            <ol>
              {page.breadcrumb.slice(0, -1).map((link) => (
                <li key={link.path}>
                  <a href={link.path}>{link.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Content page={page} />
      </main>
    </>
  );
}
