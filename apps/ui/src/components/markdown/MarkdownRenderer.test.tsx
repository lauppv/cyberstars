import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MarkdownRenderer } from './MarkdownRenderer';

// A Git lesson's chat shows the signed-in student's avatar beside their messages
vi.mock('../../context/AuthContext', () => ({ useAuth: () => ({ user: null }) }));

describe('MarkdownRenderer', () => {
  it('renders an untagged multi-line fence as a block, not inline', () => {
    const { container } = render(
      <MarkdownRenderer content={'```\nInput:  hello\nOutput: olleh\n```'} />,
    );
    const code = container.querySelector('code');
    expect(code).not.toBeNull();
    expect(code!.style.display).toBe('block');
    expect(code!.textContent).toBe('Input:  hello\nOutput: olleh\n');
  });

  it('renders a tagged ```text fence as a block', () => {
    const { container } = render(<MarkdownRenderer content={'```text\nline1\nline2\n```'} />);
    const code = container.querySelector('code');
    expect(code).not.toBeNull();
    expect(code!.style.display).toBe('block');
  });

  it('renders true inline code (single backtick) as inline, not block', () => {
    const { container } = render(<MarkdownRenderer content={'this has `x` inline'} />);
    const code = container.querySelector('code');
    expect(code).not.toBeNull();
    expect(code!.style.display).not.toBe('block');
  });

  it('renders an editable-language fence as a runnable CodeCell', () => {
    const { container } = render(<MarkdownRenderer content={'```python\nprint(1)\n```'} />);
    expect(container.querySelector('code')).toBeNull();
  });

  it('styles bold text in steel blue', () => {
    const { container } = render(<MarkdownRenderer content={'This is **bold** text'} />);
    const strong = container.querySelector('strong');
    expect(strong).not.toBeNull();
    expect(strong!.textContent).toBe('bold');
    expect(strong!.style.color).toBe('var(--output)');
  });

  it('renders a GFM table as a real table element', () => {
    const md = '| A | B |\n| - | - |\n| 1 | 2 |';
    const { container } = render(<MarkdownRenderer content={md} />);
    const table = container.querySelector('table');
    expect(table).not.toBeNull();
    expect(container.querySelectorAll('th')).toHaveLength(2);
    expect(container.querySelectorAll('td')).toHaveLength(2);
    expect(table!.textContent).toContain('1');
  });

  it('renders a ```strindex fence as the string-index visual', () => {
    const { container } = render(<MarkdownRenderer content={'```strindex\nhello\n^0,2,4\n```'} />);
    // StringIndexTable renders the characters as its own children.
    expect(container.textContent).toContain('h');
    expect(container.textContent).toContain('l');
  });

  it('renders a ```visual fence as the step-by-step player, loaded on demand', async () => {
    const fence = JSON.stringify({
      type: 'array',
      values: [2, 1],
      caption: 'Start',
      steps: [{ compare: [0, 1], swap: true, caption: 'Swap 2 and 1' }],
    });
    render(<MarkdownRenderer content={'```visual\n' + fence + '\n```'} />);
    expect(await screen.findByRole('group', { name: 'Step by step' })).toBeInTheDocument();
    expect(screen.getByText('Start')).toBeInTheDocument();
  });

  it('renders a ```guess fence as the guess with its pictures, loaded on demand', async () => {
    const picture = (head: string) => ({
      commits: [{ id: 'c1', parents: [], subject: 'Start' }],
      branches: { main: 'c1', dev: 'c1' },
      head,
    });
    const fence = JSON.stringify({
      command: 'git switch dev',
      answer: 0,
      why: 'It moves HEAD.',
      choices: [picture('dev'), picture('main'), picture('c1')],
    });
    render(<MarkdownRenderer content={'```guess\n' + fence + '\n```'} />);
    expect(await screen.findAllByRole('radio')).toHaveLength(3);
    expect(screen.getByText('git switch dev')).toBeInTheDocument();
  });

  it('leaves a ```guess fence it cannot read as a plain block', () => {
    const { container } = render(<MarkdownRenderer content={'```guess\n{"command": 1}\n```'} />);
    expect(container.querySelector('code')!.textContent).toContain('"command": 1');
  });

  it('renders a Git lesson’s films, chat and team, loaded on demand', async () => {
    const step = (caption: string) => ({ caption, folder: ['a.txt'], staged: [], history: [] });
    const film = JSON.stringify({ steps: [step('One.'), step('Two.')] });
    render(
      <MarkdownRenderer
        content={'```places\n' + film + '\n```\n\n```message\nMaya: Hello!\n```\n\n```team\n```'}
      />,
    );
    expect(await screen.findByText('One.')).toBeInTheDocument();
    expect(await screen.findByText('Hello!')).toBeInTheDocument();
    expect(await screen.findByText('Your team')).toBeInTheDocument();
  });

  it('leaves a film or a chat it cannot read as a plain block', () => {
    const { container } = render(
      <MarkdownRenderer content={'```repo\n{}\n```\n\n```message\nBob: hi\n```'} />,
    );
    expect([...container.querySelectorAll('code')].map((c) => c.textContent)).toEqual([
      '{}\n',
      'Bob: hi\n',
    ]);
  });

  it('renders an embedded lesson’s wiring, loaded on demand', async () => {
    render(<MarkdownRenderer content={'```wiring\n9 -> TRIG\n10 <- ECHO\n```'} />);
    expect(await screen.findByText('The wiring')).toBeInTheDocument();
    expect(screen.getByText('Distance sensor')).toBeInTheDocument();
  });

  it('renders an embedded lesson’s chip, loaded on demand', async () => {
    render(<MarkdownRenderer content={'```chip\n```'} />);
    expect(await screen.findByText('The chip, seen from above')).toBeInTheDocument();
  });

  it('leaves wiring it cannot read as a plain block', () => {
    const { container } = render(<MarkdownRenderer content={'```wiring\n11 -> OUT\n```'} />);
    expect(container.querySelector('code.language-wiring')).toHaveTextContent('11 -> OUT');
  });

  it('renders an embedded lesson’s signals, loaded on demand', async () => {
    render(<MarkdownRenderer content={'```signal\nLED: HIGH [1s], LOW 1s\n```'} />);
    expect(await screen.findByText('Signals over time')).toBeInTheDocument();
    expect(screen.getByText('1 s')).toBeInTheDocument();
  });

  it('leaves signals it cannot read as a plain block', () => {
    const { container } = render(<MarkdownRenderer content={'```signal\nLED: HIGH\n```'} />);
    expect(container.querySelector('code.language-signal')).toHaveTextContent('LED: HIGH');
  });

  it('renders the words that end an embedded lesson as plain text, loaded on demand', async () => {
    render(
      <MarkdownRenderer content={'```found-in\nIn machines.\n- car: Parking sensors.\n```'} />,
    );
    expect(await screen.findByText('Parking sensors.')).toBeInTheDocument();
    expect(screen.getByText('In machines.').closest('p')).not.toBeNull();
  });

  it('leaves a card it cannot read as a plain block', () => {
    const { container } = render(<MarkdownRenderer content={'```found-in\nIn machines.\n```'} />);
    expect(container.querySelector('code.language-found-in')).toHaveTextContent('In machines.');
  });

  it('renders a ```cpp run fence as a sketch to run, loaded on demand', async () => {
    const { container } = render(
      <MarkdownRenderer content={'```cpp run led\nvoid loop() {}\n```'} />,
    );
    expect(await screen.findByRole('button', { name: /run/i })).toBeInTheDocument();
    expect(container.querySelector('[data-sketch-cell]')).toHaveTextContent('void loop() {}');
  });

  it.each(['```cpp', '```cpp run lamp'])('leaves a %s fence as a plain block', (fence) => {
    const { container } = render(<MarkdownRenderer content={fence + '\nvoid loop() {}\n```'} />);
    expect(container.querySelector('code')!.textContent).toBe('void loop() {}\n');
    expect(container.querySelector('[data-sketch-cell]')).toBeNull();
  });

  it('renders a ```css preview fence as a preview cell, loaded on demand', async () => {
    const fence = '<style>\n  /* show */\n  p { color: red; }\n  /* /show */\n</style>\n<p>Hi</p>';
    render(<MarkdownRenderer content={'```css preview\n' + fence + '\n```'} />);
    expect(await screen.findByTestId('web-preview-cell')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View all the code' })).toBeInTheDocument();
  });

  it('leaves a ```css fence without preview as a plain block', () => {
    const { container } = render(<MarkdownRenderer content={'```css\np { color: red; }\n```'} />);
    expect(container.querySelector('code')!.textContent).toBe('p { color: red; }\n');
    expect(screen.queryByTestId('web-preview-cell')).toBeNull();
  });

  it('shows a ```visual fence it cannot read as plain text', () => {
    const { container } = render(
      <MarkdownRenderer content={'```visual\n{ "type": "array" }\n```'} />,
    );
    expect(container.querySelector('code')!.textContent).toBe('{ "type": "array" }\n');
    expect(screen.queryByRole('group')).toBeNull();
  });

  describe('strindex highlight', () => {
    // A lit box has the thicker border and its index in the label under it. A green one comes
    // back as "1:green", the way the fence asks for it
    const highlighted = (fence: string) => {
      const { container } = render(
        <MarkdownRenderer content={'```strindex\n' + fence + '\n```'} />,
      );
      return [...container.querySelectorAll<HTMLElement>('div')]
        .filter((box) => box.style.borderWidth === '2px')
        .map((box) => {
          const index = Number(box.nextElementSibling!.textContent);
          return box.style.borderColor === 'rgb(139, 185, 140)' ? `${index}:green` : index;
        });
    };

    it('lights no box without a highlight line', () => {
      expect(highlighted('hello')).toEqual([]);
    });

    it('ignores the space after the caret', () => {
      expect(highlighted('hello\n^ 2 4')).toEqual([2, 4]);
    });

    it('lights a position green when it asks for it', () => {
      expect(highlighted('Tommy Vercetti\n^ 0 1:green')).toEqual([0, '1:green']);
    });

    it('lights nothing for a colour it does not know', () => {
      expect(highlighted('hello\n^1:red')).toEqual([]);
    });

    it('reads positions separated by commas', () => {
      expect(highlighted('hello\n^0,2,4')).toEqual([0, 2, 4]);
    });

    it('lights only the one position asked for', () => {
      expect(highlighted('hello\n^3')).toEqual([3]);
    });
  });

  describe(':green text', () => {
    it('colours the phrase, bold words included', () => {
      const { container } = render(
        <MarkdownRenderer content={'and :green[**name[1]** is the second], and so on'} />,
      );
      const span = container.querySelector('span');
      expect(span!.textContent).toBe('name[1] is the second');
      expect(span!.className).toContain('text-[var(--success)]');
      expect(span!.querySelector('strong')!.textContent).toBe('name[1]');
    });

    it('leaves text that only looks like a directive as it was written', () => {
      const lines = ['print :D', 'it prints "12:04"', '**name[0:5]** and **[start:stop:step]**'];
      for (const line of lines) {
        const { container } = render(<MarkdownRenderer content={line} />);
        expect(container.textContent).toBe(line.replaceAll('**', ''));
      }
    });
  });
});
