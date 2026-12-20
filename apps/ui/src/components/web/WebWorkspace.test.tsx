import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState, type ReactNode } from 'react';
import { WEB_MAX_FILES, parseWebFiles, serializeWebFiles } from '@cyberstars/shared/webFiles';
import WebWorkspace from './WebWorkspace';

const SITE = serializeWebFiles([
  { path: 'index.html', content: '<h1>Station</h1><a href="crew.html">crew</a>' },
  { path: 'crew.html', content: '<h2>Crew</h2>' },
  { path: 'css/style.css', content: 'h1 {}' },
  { path: 'img/logo.png', content: '', image: true },
]);

// The lesson holds the text, as LessonPage does
function Lesson({
  start = SITE,
  onText,
  banner,
  ...rest
}: {
  start?: string;
  onText?: (text: string) => void;
  banner?: ReactNode;
  runTests?: ReactNode;
  testsError?: string | null;
  verdictShown?: number;
  devMode?: boolean;
  onPanelsReset?: (reset: (() => void) | null) => void;
}) {
  const [text, setText] = useState(start);
  return (
    <WebWorkspace
      value={text}
      onChange={(next) => {
        setText(next);
        onText?.(next);
      }}
      courseKey="web-dev"
      lessonSlug="first-page"
      onConsole={consoleSpy}
      lesson={<p>The lesson text</p>}
      actions={<button type="button">Lesson actions</button>}
      banner={banner}
      {...rest}
    />
  );
}

const consoleSpy = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  vi.spyOn(window, 'confirm').mockReturnValue(true);
});

const paths = (text: string) => parseWebFiles(text).map((f) => f.path);

async function frame() {
  const iframe = await screen.findByTitle(/Preview of/);
  return iframe as HTMLIFrameElement;
}

// A message as the preview sends it, from the frame's window
function fromPreview(iframe: HTMLIFrameElement, data: Record<string, unknown>) {
  act(() => {
    window.dispatchEvent(
      new MessageEvent('message', {
        data: { source: 'cyberstars-preview', ...data },
        source: iframe.contentWindow,
      }),
    );
  });
}

describe('WebWorkspace', () => {
  it("shows the lesson's banner over the lesson, the code and the site alike", async () => {
    render(<Lesson banner={<p role="alert">Your saved code didn't load</p>} />);
    await frame();
    const banner = screen.getByRole('alert');
    expect(banner).toHaveTextContent("Your saved code didn't load");
    // Above the sides, so switching between them keeps it in sight
    const sides = screen.getByRole('group', { name: 'What the left side shows' });
    fireEvent.click(within(sides).getByRole('button', { name: 'Code' }));
    expect(screen.getByRole('alert')).toBe(banner);
    expect(banner.compareDocumentPosition(screen.getByTitle(/Preview of/))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('lists the files, folders first, and opens index.html in a tab', () => {
    render(<Lesson />);
    const tree = screen.getAllByRole('listitem').map((li) => li.firstElementChild!.textContent);
    expect(tree.slice(0, 2)).toEqual(['css', 'style.css']);
    expect(screen.getByRole('tab', { name: 'index.html' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(document.querySelector('.cm-content')!.textContent).toContain('<h1>Station</h1>');
  });

  it('opens the first page once the files arrive after it mounted', () => {
    const props = {
      courseKey: 'web-dev',
      lessonSlug: 'first-page',
      onChange: vi.fn(),
      lesson: null,
      actions: null,
    };
    const { rerender } = render(<WebWorkspace value="" {...props} />);
    expect(screen.queryByRole('tab', { name: 'index.html' })).toBeNull();
    rerender(<WebWorkspace value={SITE} {...props} />);
    expect(screen.getByRole('tab', { name: 'index.html' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('makes a new file in the folder picked, and opens it', () => {
    const onText = vi.fn();
    render(<Lesson onText={onText} />);
    fireEvent.click(screen.getByRole('button', { name: 'css' }));
    fireEvent.click(screen.getByRole('button', { name: 'New file' }));
    const box = screen.getByRole('textbox', { name: /Name of the new file/ });
    expect(box).toHaveValue('css/');
    fireEvent.change(box, { target: { value: 'css/print.css' } });
    fireEvent.submit(box);
    expect(paths(onText.mock.calls[0][0])).toContain('css/print.css');
    expect(screen.getByRole('tab', { name: 'print.css' })).toHaveAttribute('aria-selected', 'true');
  });

  it('says why a name is refused and keeps the box open', () => {
    render(<Lesson />);
    fireEvent.click(screen.getByRole('button', { name: 'New file' }));
    const box = screen.getByRole('textbox', { name: /Name of the new file/ });
    fireEvent.change(box, { target: { value: 'index.html' } });
    fireEvent.submit(box);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Your site already has a file or folder there.',
    );
    fireEvent.change(box, { target: { value: 'notes' } });
    fireEvent.submit(box);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'end with .html, .css, .js, .json, .txt or .vtt',
    );
    fireEvent.keyDown(box, { key: 'Escape' });
    expect(screen.queryByRole('textbox', { name: /Name of the new file/ })).toBeNull();
  });

  it('keeps a site to its number of files', () => {
    const full = serializeWebFiles(
      Array.from({ length: WEB_MAX_FILES }, (_, i) => ({ path: `p${i}.txt`, content: '' })),
    );
    render(<Lesson start={full} />);
    // By its label: a role query names all of the site's buttons, and with 60 files that ran past 5s on CI
    fireEvent.click(screen.getByLabelText('New file'));
    const box = screen.getByRole('textbox', { name: /Name of the new file/ });
    fireEvent.change(box, { target: { value: 'one-more.txt' } });
    fireEvent.submit(box);
    expect(screen.getByRole('alert')).toHaveTextContent(`at most ${WEB_MAX_FILES} files`);
  });

  it('renames a folder with its files, deletes a file, and closes the tabs that go', () => {
    const onText = vi.fn();
    render(<Lesson onText={onText} />);
    fireEvent.click(screen.getByRole('button', { name: 'style.css' }));
    fireEvent.click(screen.getByRole('button', { name: 'Rename css' }));
    const box = screen.getByRole('textbox', { name: 'New name of css' });
    fireEvent.change(box, { target: { value: 'styles' } });
    fireEvent.submit(box);
    expect(paths(onText.mock.calls[0][0])).toContain('styles/style.css');
    expect(screen.getByRole('tab', { name: 'style.css' })).toHaveAttribute(
      'title',
      'styles/style.css',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Delete styles/style.css' }));
    expect(window.confirm).toHaveBeenCalledWith('Delete styles/style.css?');
    expect(paths(onText.mock.calls[1][0])).not.toContain('styles/style.css');
    expect(screen.queryByRole('tab', { name: 'style.css' })).toBeNull();
  });

  it("shows a lesson's image read-only, with no way to rename or delete it", () => {
    render(<Lesson />);
    fireEvent.click(screen.getByRole('button', { name: 'logo.png' }));
    expect(screen.getByRole('img', { name: 'img/logo.png' })).toHaveAttribute(
      'src',
      '/lessons/web-dev/assets/img/logo.png',
    );
    expect(screen.queryByRole('button', { name: 'Delete img/logo.png' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Rename img' })).toBeNull();
  });

  it('sends the page to the preview once it is ready, and only to it', async () => {
    render(<Lesson />);
    const iframe = await frame();
    expect(iframe.getAttribute('sandbox')).toBe('allow-scripts allow-forms allow-modals');
    const post = vi.spyOn(iframe.contentWindow!, 'postMessage');
    // From anywhere else, the same message does nothing
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', { data: { source: 'cyberstars-preview', type: 'runtime' } }),
      );
    });
    expect(post).not.toHaveBeenCalled();
    fromPreview(iframe, { type: 'runtime' });
    expect(post).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'cyberstars-render',
        html: expect.stringContaining('Station'),
      }),
      '*',
    );
  });

  it('shows what the page says in the console, and gives it to the tutor', async () => {
    render(<Lesson />);
    const iframe = await frame();
    fromPreview(iframe, { type: 'console', level: 'warn', text: 'careful', file: 'a.js', line: 3 });
    fromPreview(iframe, { type: 'console', level: 'shout', text: 'nope' });
    fromPreview(iframe, { type: 'outsideLink', href: 'https://example.com' });
    fromPreview(iframe, { type: 'formSent', fields: 'name=Ana' });
    fromPreview(iframe, { type: 'navigate', path: 'nowhere.html' });
    const log = screen.getByRole('log', { name: 'Console' });
    expect(log).toHaveTextContent('careful');
    expect(log).toHaveTextContent('a.js:3');
    expect(log).not.toHaveTextContent('nope');
    expect(log).toHaveTextContent(
      "Links to other sites don't open in the preview: https://example.com",
    );
    expect(log).toHaveTextContent('The form was sent: name=Ana');
    expect(log).toHaveTextContent('There is no page nowhere.html in your site.');
    expect(consoleSpy).toHaveBeenLastCalledWith(expect.stringContaining('warn: careful (a.js:3)'));
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(log).toHaveTextContent('What your page logs');
  });

  it('moves to the page a link leads to', async () => {
    render(<Lesson />);
    fromPreview(await frame(), { type: 'navigate', path: 'crew.html' });
    await waitFor(() => expect(screen.getByTitle('Preview of crew.html')).toBeInTheDocument());
  });

  it('shows the page last opened from the files, and only a page', async () => {
    render(<Lesson />);
    await frame();
    fireEvent.click(screen.getByRole('button', { name: 'crew.html' }));
    await waitFor(() => expect(screen.getByTitle('Preview of crew.html')).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: 'style.css' }));
    fireEvent.click(screen.getByRole('tab', { name: 'index.html' }));
    await waitFor(() => expect(screen.getByTitle('Preview of index.html')).toBeInTheDocument());
    fireEvent.click(screen.getByRole('tab', { name: 'style.css' }));
    expect(screen.getByTitle('Preview of index.html')).toBeInTheDocument();
  });

  it('switches the left side between the lesson and the code, its actions beside', () => {
    render(<Lesson />);
    const sides = screen.getByRole('group', { name: 'What the left side shows' });
    expect(within(sides).getByRole('button', { name: 'Lesson' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    fireEvent.click(within(sides).getByRole('button', { name: 'Code' }));
    expect(within(sides).getByRole('button', { name: 'Code' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('The lesson text')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Lesson actions' })).toBeInTheDocument();
  });

  it("shows the page's title over the site, as a browser's tab would", async () => {
    render(<Lesson />);
    const name = screen.getByTestId('web-page-name');
    expect(name).toHaveTextContent(/^index\.html$/);
    fromPreview(await frame(), { type: 'title', text: 'Station Log' });
    expect(name).toHaveTextContent('Station Log · index.html');
  });

  it('pauses after a loop that ran too long, until asked to show the page again', async () => {
    render(<Lesson />);
    fromPreview(await frame(), { type: 'loop', file: 'index.html', line: 1 });
    expect(screen.getByRole('status')).toHaveTextContent('Paused: a loop ran too long.');
    fireEvent.click(screen.getByRole('button', { name: 'Show the page again' }));
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull());
  });

  it('says once on the device what Run is for, then draws the page again', async () => {
    render(<Lesson />);
    const first = await frame();
    fromPreview(first, { type: 'loop', file: 'index.html', line: 1 });
    fireEvent.click(screen.getByRole('button', { name: '▶ Run' }));
    const card = screen.getByRole('dialog', { name: 'Your page updates by itself' });
    expect(card).toHaveTextContent('Press Run only when the page didn');
    // Nothing is drawn until the card is closed
    expect(screen.getByRole('status')).toHaveTextContent('Paused');
    fireEvent.click(within(card).getByRole('button', { name: 'Got it' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull());
    expect(localStorage.getItem('cyberstars.webRunNotice.seen')).toBe('1');

    // The next press draws the page again from scratch at once
    const before = await frame();
    fireEvent.click(screen.getByRole('button', { name: '▶ Run' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(screen.getByTitle(/Preview of/)).not.toBe(before));
  });

  it('closes the card on Escape and still draws the page', async () => {
    render(<Lesson />);
    fromPreview(await frame(), { type: 'loop', file: 'index.html', line: 1 });
    fireEvent.click(screen.getByRole('button', { name: '▶ Run' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull());
  });

  it('puts Run Tests beside Run, with why the last one got no verdict', () => {
    render(<Lesson runTests={<button type="button">Run Tests</button>} testsError="Busy" />);
    expect(screen.getByRole('button', { name: 'Run Tests' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Busy');
  });

  it('brings the lesson side up when a verdict comes back', () => {
    const { rerender } = render(<Lesson verdictShown={0} />);
    const sides = screen.getByRole('group', { name: 'What the left side shows' });
    const lesson = within(sides).getByRole('button', { name: 'Lesson' });
    fireEvent.click(within(sides).getByRole('button', { name: 'Code' }));
    expect(lesson).toHaveAttribute('aria-pressed', 'false');
    rerender(<Lesson verdictShown={1} />);
    expect(lesson).toHaveAttribute('aria-pressed', 'true');
  });

  it("keeps the page's localStorage for the lesson, and refuses what isn't storage", async () => {
    render(<Lesson />);
    const iframe = await frame();
    fromPreview(iframe, { type: 'storage', data: { theme: 'dark' } });
    expect(JSON.parse(localStorage.getItem('cyberstars.webStorage.web-dev/first-page')!)).toEqual({
      theme: 'dark',
    });
    fromPreview(iframe, { type: 'storage', data: { theme: 7 } });
    fromPreview(iframe, { type: 'storage', data: { big: 'x'.repeat(100_001) } });
    expect(JSON.parse(localStorage.getItem('cyberstars.webStorage.web-dev/first-page')!)).toEqual({
      theme: 'dark',
    });
  });

  it('lets the pointer through the site while a divider is dragged over it', async () => {
    render(<Lesson />);
    const iframe = await frame();
    for (const divider of screen.getAllByRole('separator')) {
      fireEvent.pointerDown(divider);
      expect(iframe).toHaveClass('pointer-events-none');
      fireEvent.pointerUp(window);
      expect(iframe).not.toHaveClass('pointer-events-none');
    }
  });

  it("keeps dev mode's splits on the device, with a way back to the first sizes", () => {
    localStorage.setItem('cyberstars.devMode.webSides', '40');
    localStorage.setItem('cyberstars.devMode.webSite', '55');
    localStorage.setItem('cyberstars.devMode.webFiles', '35');
    const props = {
      courseKey: 'web-dev',
      lessonSlug: 'first-page',
      value: SITE,
      onChange: vi.fn(),
      lesson: null,
      actions: <button type="button">Lesson actions</button>,
      onPanelsReset: (next: (() => void) | null) => (reset = next),
    };
    let reset: (() => void) | null = null;
    const split = () =>
      ['--split', '--site-split', '--files']
        .map((v) => document.querySelector(`[style*="${v}"]`)!.getAttribute('style'))
        .join(' ');
    const { rerender } = render(<WebWorkspace {...props} />);
    expect(split()).toBe('--split: 50%; --site-split: 70%; --files: 15%;');
    // The way back goes to the lesson's ⋯ menu, only in dev mode
    expect(reset).toBeNull();

    rerender(<WebWorkspace {...props} devMode />);
    expect(split()).toBe('--split: 40%; --site-split: 55%; --files: 35%;');
    act(() => reset!());
    expect(split()).toBe('--split: 50%; --site-split: 70%; --files: 15%;');
    expect(localStorage.getItem('cyberstars.devMode.webSides')).toBeNull();
    expect(localStorage.getItem('cyberstars.devMode.webFiles')).toBeNull();
    // The actions stand once, at the far right over the site
    expect(screen.getAllByRole('button', { name: 'Lesson actions' })).toHaveLength(1);
  });

  it("turns dev mode's lesson and code on and off, side by side when both are on", () => {
    const { unmount } = render(<Lesson devMode />);
    const sides = () => screen.getByRole('group', { name: 'What the left side shows' });
    const button = (name: string) => within(sides()).getByRole('button', { name });
    const lessonPane = () => screen.getByText('The lesson text').parentElement!;
    const codePane = () =>
      screen.getByRole('tablist', { name: 'Code' }).closest('[class*="@2xl:flex-row"]')!;
    // The lesson alone at first, and it can't be turned off then
    expect(button('Lesson')).toHaveAttribute('aria-pressed', 'true');
    expect(button('Lesson')).toBeDisabled();
    expect(button('Code')).toHaveAttribute('aria-pressed', 'false');
    expect(lessonPane()).not.toHaveClass('hidden');
    expect(codePane()).toHaveClass('hidden');
    const dividers = screen.getAllByRole('separator').length;

    fireEvent.click(button('Code'));
    expect(button('Lesson')).toHaveAttribute('aria-pressed', 'true');
    expect(button('Code')).toHaveAttribute('aria-pressed', 'true');
    expect(button('Lesson')).not.toBeDisabled();
    expect(lessonPane()).not.toHaveClass('hidden');
    expect(codePane()).not.toHaveClass('hidden');
    // A divider between them, the lesson keeping its share of the side
    expect(screen.getAllByRole('separator')).toHaveLength(dividers + 1);
    expect(lessonPane()).toHaveStyle({ '--panes': '50%' });
    expect(localStorage.getItem('cyberstars.devMode.webPanes')).toBe('both');

    fireEvent.click(button('Lesson'));
    expect(lessonPane()).toHaveClass('hidden');
    expect(codePane()).not.toHaveClass('hidden');
    expect(button('Code')).toBeDisabled();
    expect(screen.getAllByRole('separator')).toHaveLength(dividers);
    expect(localStorage.getItem('cyberstars.devMode.webPanes')).toBe('code');

    // The device keeps the choice for the next lesson
    unmount();
    render(<Lesson devMode />);
    expect(button('Lesson')).toHaveAttribute('aria-pressed', 'false');
    expect(button('Code')).toHaveAttribute('aria-pressed', 'true');
  });

  it("leaves the plain lesson's either/or alone, whatever dev mode keeps", () => {
    localStorage.setItem('cyberstars.devMode.webPanes', 'both');
    localStorage.setItem('cyberstars.devMode.webFiles.closed', '1');
    render(<Lesson />);
    const sides = screen.getByRole('group', { name: 'What the left side shows' });
    expect(within(sides).getByRole('button', { name: 'Lesson' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(within(sides).getByRole('button', { name: 'Code' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText('Files')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Show the files' })).toBeNull();
  });

  it('opens the lesson beside the code for a verdict in dev mode, for this visit only', () => {
    localStorage.setItem('cyberstars.devMode.webPanes', 'code');
    const { rerender } = render(<Lesson devMode verdictShown={0} />);
    const sides = screen.getByRole('group', { name: 'What the left side shows' });
    const lesson = within(sides).getByRole('button', { name: 'Lesson' });
    expect(lesson).toHaveAttribute('aria-pressed', 'false');
    rerender(<Lesson devMode verdictShown={1} />);
    expect(lesson).toHaveAttribute('aria-pressed', 'true');
    expect(within(sides).getByRole('button', { name: 'Code' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(localStorage.getItem('cyberstars.devMode.webPanes')).toBe('code');
  });

  it("closes dev mode's files when their divider is dragged to the left, and opens them again", () => {
    localStorage.setItem('cyberstars.devMode.webPanes', 'code');
    const { unmount } = render(<Lesson devMode />);
    expect(screen.getByText('Files')).toBeInTheDocument();
    // The files' divider is the first one while the code is alone
    const divider = screen.getAllByRole('separator')[0];
    fireEvent.pointerDown(divider);
    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 10 }));
    });
    fireEvent.pointerUp(window);
    expect(screen.queryByText('Files')).toBeNull();
    expect(screen.queryByRole('button', { name: 'index.html' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Show the files' })).toBeInTheDocument();
    // The open tabs stay
    expect(screen.getByRole('tab', { name: 'index.html' })).toBeInTheDocument();
    expect(localStorage.getItem('cyberstars.devMode.webFiles.closed')).toBe('1');

    // Closed on the next visit too, and New file opens them on its name box
    unmount();
    render(<Lesson devMode />);
    fireEvent.click(screen.getByRole('button', { name: 'New file' }));
    expect(screen.getByText('Files')).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: 'Name of the new file, with its folder' }),
    ).toHaveFocus();
    expect(localStorage.getItem('cyberstars.devMode.webFiles.closed')).toBeNull();

    // And the strip's first button opens them as they were
    fireEvent.pointerDown(screen.getAllByRole('separator')[0]);
    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 10 }));
    });
    fireEvent.pointerUp(window);
    fireEvent.click(screen.getByRole('button', { name: 'Show the files' }));
    expect(screen.getByRole('button', { name: 'index.html' })).toBeInTheDocument();
  });

  it('puts the lesson alone and the files open again on Reset', () => {
    localStorage.setItem('cyberstars.devMode.webPanes', 'both');
    localStorage.setItem('cyberstars.devMode.webPanesSplit', '35');
    localStorage.setItem('cyberstars.devMode.webFiles.closed', '1');
    let reset: (() => void) | null = null;
    render(<Lesson devMode onPanelsReset={(next) => (reset = next)} />);
    expect(screen.getByText('The lesson text').parentElement).toHaveStyle({ '--panes': '35%' });
    expect(screen.getByRole('button', { name: 'Show the files' })).toBeInTheDocument();
    act(() => reset!());
    const sides = screen.getByRole('group', { name: 'What the left side shows' });
    expect(within(sides).getByRole('button', { name: 'Lesson' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(within(sides).getByRole('button', { name: 'Code' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText('Files')).toBeInTheDocument();
    for (const key of ['webPanes', 'webPanesSplit', 'webFiles.closed']) {
      expect(localStorage.getItem(`cyberstars.devMode.${key}`)).toBeNull();
    }
  });

  it('says there is no page while the site has none', () => {
    render(<Lesson start={serializeWebFiles([{ path: 'a.css', content: '' }])} />);
    expect(screen.getByText(/Your site has no page yet/)).toBeInTheDocument();
  });
});
