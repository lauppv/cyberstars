import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import i18n from 'i18next';
import type { QuizAnswerResult, QuizView } from '@cyberstars/shared/laniakea';
import { testPlanet } from './testPlanets';

const service = vi.hoisted(() => ({ startQuiz: vi.fn(), answerQuiz: vi.fn() }));
vi.mock('../../services/laniakeaService', () => service);
const support = vi.hoisted(() => ({ createTicket: vi.fn() }));
vi.mock('../../services/supportService', () => support);

import { ApiClientError } from '../../services/apiClient';
import { QuizDialog } from './QuizDialog';

const NOW = Date.parse('2026-10-24T12:00:00Z');

// Six questions, or `length` for a test drawn when tests were longer, the
// first with code and the second with an output; the right option is always
// the second shown.
function quiz(over: Partial<QuizView> = {}, length = 6): QuizView {
  return {
    slug: 'print',
    mode: 'conquer',
    questions: Array.from({ length }, (_, i) => ({
      form: 'choose' as const,
      text: `Question ${i + 1}: what does \`print\` do?`,
      code: i === 0 ? 'print("5")' : null,
      output: i === 1 ? 'Ready\nGo' : null,
      options: ['a', 'b', 'c', 'd'].map((o) => `${o}${i + 1}`),
    })),
    answers: [],
    ...over,
  };
}

function reply(over: Partial<QuizAnswerResult> = {}): QuizAnswerResult {
  return {
    reply: 1,
    correct: true,
    right: 1,
    status: 'active',
    planet: null,
    leveledUp: false,
    ...over,
  };
}

function open(onClose = vi.fn()) {
  const titles = new Map([['split-join', 'Split and Join']]);
  render(
    <QuizDialog slug="print" title="Print" titles={titles} lang="en" now={NOW} onClose={onClose} />,
  );
  return onClose;
}

beforeEach(() => vi.clearAllMocks());

describe('QuizDialog', () => {
  it('opens the test in the page language and shows the first question', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    open();
    expect(screen.getByText('Opening the test…')).toBeInTheDocument();
    expect(await screen.findByText('Question 1 of 6')).toBeInTheDocument();
    expect(service.startQuiz).toHaveBeenCalledWith('print', 'en');
    expect(screen.getByText('Conquest')).toBeInTheDocument();
    expect(screen.getByText('print("5")')).toBeInTheDocument();
    expect(screen.getAllByText('print')[0].tagName).toBe('CODE');
  });

  it('says where the questions of a planet with none of its own come from', async () => {
    service.startQuiz.mockResolvedValue(quiz({ from: 'chapter' }));
    open();
    expect(
      await screen.findByText('Questions from every planet of this constellation'),
    ).toBeInTheDocument();
  });

  it('says a project asks every planet before it', async () => {
    service.startQuiz.mockResolvedValue(quiz({ from: 'before' }));
    open();
    expect(
      await screen.findByText('Questions from every planet before this one'),
    ).toBeInTheDocument();
  });

  it('says over a borrowed question which planet it is from', async () => {
    const view = quiz({ from: 'before' });
    view.questions[0].owner = 'split-join';
    service.startQuiz.mockResolvedValue(view);
    open();
    expect(await screen.findByText('Question 1 of 6 · Split and Join')).toBeInTheDocument();
  });

  it("says nothing of a planet's own questions", async () => {
    service.startQuiz.mockResolvedValue(quiz());
    open();
    await screen.findByText('Question 1 of 6');
    expect(screen.queryByText(/Questions from every planet/)).not.toBeInTheDocument();
  });

  it('shows the right answer at once, then moves on', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    service.answerQuiz.mockResolvedValue(reply({ reply: 0, correct: false, right: 1 }));
    open();
    fireEvent.click(await screen.findByRole('button', { name: /a1/ }));

    expect(await screen.findByText('Wrong')).toBeInTheDocument();
    expect(service.answerQuiz).toHaveBeenCalledWith('print', 0, 0);
    expect(screen.getByRole('button', { name: /a1/ })).toHaveClass('lnk-wrong');
    expect(screen.getByRole('button', { name: /b1/ })).toHaveClass('lnk-right');
    expect(screen.getByRole('button', { name: /c1/ })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Next question' }));
    expect(screen.getByText('Question 2 of 6')).toBeInTheDocument();
  });

  it('shows the output a question asks for under its label, the options as code', async () => {
    service.startQuiz.mockResolvedValue(quiz({ answers: [{ reply: 1, correct: true, right: 1 }] }));
    open();
    expect(await screen.findByText('Question 2 of 6')).toBeInTheDocument();
    expect(screen.getByText('It prints')).toBeInTheDocument();
    expect(screen.getByText(/Ready\s+Go/).tagName).toBe('PRE');
    expect(screen.getByRole('button', { name: /a2/ })).toHaveClass('lnk-is-code');
  });

  it('answers and moves on from the keyboard', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    service.answerQuiz.mockResolvedValue(reply());
    open();
    const card = (await screen.findByText('Question 1 of 6')).closest('.lnk-quiz-card')!;
    fireEvent.keyDown(card, { key: '2' });
    expect(await screen.findByText('Right')).toBeInTheDocument();
    expect(service.answerQuiz).toHaveBeenCalledWith('print', 0, 1);
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(screen.getByText('Question 2 of 6')).toBeInTheDocument();
    fireEvent.keyDown(card, { key: 'c' });
    await waitFor(() => expect(service.answerQuiz).toHaveBeenLastCalledWith('print', 1, 2));
  });

  it('picks up a test where it was', async () => {
    service.startQuiz.mockResolvedValue(quiz({ answers: [{ reply: 1, correct: true, right: 1 }] }));
    open();
    expect(await screen.findByText('Question 2 of 6')).toBeInTheDocument();
  });

  it('breaks a shield with each right answer and takes a hit with each wrong one', async () => {
    const right = { reply: 1, correct: true, right: 1 };
    const wrong = { reply: 0, correct: false, right: 1 };
    service.startQuiz.mockResolvedValue(quiz({ answers: [right, wrong, right] }));
    open();
    const shields = (await screen.findByText("Planet's shields")).closest('.lnk-side')!;
    expect(shields).toHaveTextContent('2/4');
    expect(shields.parentElement!.querySelectorAll('.lnk-right')).toHaveLength(2);
    expect(shields.parentElement!.querySelectorAll('.lnk-progress > span')).toHaveLength(6);
    const ship = screen.getByText('Your ship').closest('.lnk-side')!;
    expect(ship).toHaveTextContent('1/3');
    expect(ship.parentElement!.querySelectorAll('.lnk-on')).toHaveLength(2);
    expect(ship.parentElement!.querySelectorAll('.lnk-progress > span')).toHaveLength(3);
  });

  it('goes on with a test of ten by the rule it began under', async () => {
    const right = { reply: 1, correct: true, right: 1 };
    const wrong = { reply: 0, correct: false, right: 1 };
    service.startQuiz.mockResolvedValue(quiz({ answers: [right, wrong, wrong, wrong] }, 10));
    const planet = testPlanet({ retryAt: new Date(NOW + 300_000).toISOString() });
    service.answerQuiz
      .mockResolvedValueOnce(reply(wrong))
      .mockResolvedValueOnce(reply({ ...wrong, status: 'failed', planet }));
    open();
    expect(await screen.findByText('Question 5 of 10')).toBeInTheDocument();
    const shields = screen.getByText("Planet's shields").closest('.lnk-side')!;
    expect(shields).toHaveTextContent('1/6');
    expect(shields.parentElement!.querySelectorAll('.lnk-progress > span')).toHaveLength(10);
    const ship = screen.getByText('Your ship').closest('.lnk-side')!;
    expect(ship).toHaveTextContent('3/5');
    expect(ship.parentElement!.querySelectorAll('.lnk-on')).toHaveLength(2);

    // A fourth wrong answer doesn't end it, the fifth does
    fireEvent.click(screen.getByRole('button', { name: /a5/ }));
    fireEvent.click(await screen.findByRole('button', { name: 'Next question' }));
    fireEvent.click(screen.getByRole('button', { name: /a6/ }));
    fireEvent.click(await screen.findByRole('button', { name: 'See the result' }));
    expect(screen.getByText(/took 5 hits/)).toBeInTheDocument();
    expect(screen.getByText('1 right, 5 wrong')).toBeInTheDocument();
  });

  it('shakes the two sides only while a wrong answer shows', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    service.answerQuiz.mockResolvedValue(reply({ reply: 0, correct: false, right: 1 }));
    open();
    fireEvent.click(await screen.findByRole('button', { name: /a1/ }));
    await screen.findByText('Wrong');
    const battle = document.querySelector('.lnk-battle')!;
    expect(battle).toHaveClass('lnk-hit');
    fireEvent.click(screen.getByRole('button', { name: 'Next question' }));
    expect(battle).not.toHaveClass('lnk-hit');
  });

  it('ends at the third wrong answer and says when to try again', async () => {
    const wrong = { reply: 0, correct: false, right: 1 };
    service.startQuiz.mockResolvedValue(quiz({ answers: [wrong, wrong] }));
    const planet = testPlanet({ retryAt: new Date(NOW + 300_000).toISOString() });
    service.answerQuiz.mockResolvedValue(reply({ ...wrong, status: 'failed', planet }));
    const onClose = open();
    fireEvent.click(await screen.findByRole('button', { name: /a3/ }));
    fireEvent.click(await screen.findByRole('button', { name: 'See the result' }));

    expect(screen.getByText('Not this time')).toBeInTheDocument();
    expect(screen.getByText(/took 3 hits.*Nothing is lost/)).toBeInTheDocument();
    expect(screen.getByText('0 right, 3 wrong')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Back to the ship' }));
    expect(onClose).toHaveBeenCalledWith(expect.objectContaining({ status: 'failed' }));
  });

  it.each([
    [
      'a conquest',
      reply({
        status: 'passed',
        leveledUp: true,
        planet: testPlanet({ level: 1, nextRecapAt: new Date(NOW + 86400_000).toISOString() }),
      }),
      'Planet conquered',
      'In 1d 0h it is ready to grow: a recap asks two questions about it',
    ],
    [
      'practice',
      reply({
        status: 'passed',
        planet: testPlanet({ level: 2, nextRecapAt: new Date(NOW + 3600_000).toISOString() }),
      }),
      'Practice done',
      'it can grow again in 1h 0m.',
    ],
    [
      'practice whose planet became ready to grow meanwhile',
      reply({
        status: 'passed',
        planet: testPlanet({ level: 2, nextRecapAt: new Date(NOW - 1000).toISOString() }),
      }),
      'Practice done',
      'it is ready now: start the recap from the board.',
    ],
    [
      'practice on a planet kept for good',
      reply({ status: 'passed', planet: testPlanet({ level: 8 }) }),
      'Practice done',
      'This planet is already yours for good.',
    ],
  ])('tells the outcome of %s', async (_, result, heading, words) => {
    const right = { reply: 1, correct: true, right: 1 };
    service.startQuiz.mockResolvedValue(quiz({ answers: Array(5).fill(right) }));
    service.answerQuiz.mockResolvedValue(result);
    open();
    fireEvent.click(await screen.findByRole('button', { name: /b6/ }));
    fireEvent.click(await screen.findByRole('button', { name: 'See the result' }));
    expect(screen.getByText(heading)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(words.replace(/[.()]/g, '\\$&')))).toBeInTheDocument();
  });

  it('says why the test would not open and tries again', async () => {
    service.startQuiz.mockRejectedValueOnce(new Error('This planet opens for another try soon'));
    service.startQuiz.mockResolvedValueOnce(quiz());
    open();
    expect(await screen.findByRole('alert')).toHaveTextContent('opens for another try soon');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Question 1 of 6')).toBeInTheDocument();
  });

  it('keeps the question when an answer fails to send', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    service.answerQuiz.mockRejectedValue(new Error('Network down'));
    open();
    fireEvent.click(await screen.findByRole('button', { name: /a1/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    expect(screen.getByRole('button', { name: /a1/ })).toBeEnabled();
  });

  it('can be left halfway, from its button or with Escape', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    const onClose = open();
    await screen.findByText('Question 1 of 6');
    fireEvent.click(screen.getByRole('button', { name: 'Leave the test' }));
    expect(onClose).toHaveBeenCalledWith(null);
    fireEvent.keyDown(screen.getByRole('dialog').firstChild!, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

describe('QuizDialog score in Romanian', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ro');
  });
  afterEach(async () => {
    await i18n.changeLanguage('en');
  });

  it.each([
    [0, 3, '0 corecte, 3 greșite'],
    [1, 3, '1 corect, 3 greșite'],
    [5, 1, '5 corecte, 1 greșit'],
  ])('counts %i right and %i wrong each in its own form', async (right, wrong, words) => {
    const answers = [
      ...Array(right).fill({ reply: 1, correct: true, right: 1 }),
      ...Array(wrong).fill({ reply: 0, correct: false, right: 1 }),
    ];
    const last = answers.pop();
    service.startQuiz.mockResolvedValue(quiz({ answers }));
    service.answerQuiz.mockResolvedValue(
      reply({ ...last, status: wrong < 3 ? 'passed' : 'failed', planet: testPlanet() }),
    );
    open();
    fireEvent.click(await screen.findByRole('button', { name: new RegExp(`a${right + wrong}`) }));
    fireEvent.click(await screen.findByRole('button', { name: 'Vezi rezultatul' }));
    expect(screen.getByText(words)).toBeInTheDocument();
  });
});

describe('QuizDialog feedback', () => {
  it('reports an answered question as the student saw it', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    service.answerQuiz.mockResolvedValue(reply({ reply: 0, correct: false, right: 1 }));
    support.createTicket.mockResolvedValue({ ticketId: 4 });
    open();
    await screen.findByText('Question 1 of 6');
    expect(screen.queryByRole('button', { name: /Something off/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /a1/ }));

    fireEvent.click(await screen.findByRole('button', { name: /Something off/ }));
    const field = screen.getByRole('textbox');
    // Typing a letter or Enter here doesn't answer or move on
    fireEvent.keyDown(field, { key: 'Enter' });
    expect(screen.getByText('Question 1 of 6')).toBeInTheDocument();
    fireEvent.change(field, { target: { value: 'B looks wrong' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));

    await waitFor(() =>
      expect(support.createTicket).toHaveBeenCalledWith({
        type: 'FEEDBACK',
        subject: 'Laniakea question: Print (print)',
        message:
          'B looks wrong\n\nQuestion 1: what does `print` do?\nprint("5")\nA. a1 (picked)\nB. b1 (right)\nC. c1\nD. d1',
      }),
    );
  });

  it('names the planet a borrowed question belongs to', async () => {
    const view = quiz({ from: 'chapter' });
    view.questions[0].owner = 'split-join';
    service.startQuiz.mockResolvedValue(view);
    service.answerQuiz.mockResolvedValue(reply());
    support.createTicket.mockResolvedValue({ ticketId: 4 });
    open();
    fireEvent.click(await screen.findByRole('button', { name: /b1/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Something off/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Typo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));

    await waitFor(() =>
      expect(support.createTicket).toHaveBeenCalledWith(
        expect.objectContaining({ subject: 'Laniakea question: Print (split-join)' }),
      ),
    );
  });

  it('starts over on the next question', async () => {
    service.startQuiz.mockResolvedValue(quiz());
    service.answerQuiz.mockResolvedValue(reply());
    support.createTicket.mockResolvedValue({ ticketId: 4 });
    open();
    fireEvent.click(await screen.findByRole('button', { name: /b1/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Something off/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Typo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await screen.findByText(/Thanks!/);

    fireEvent.click(screen.getByRole('button', { name: 'Next question' }));
    fireEvent.click(await screen.findByRole('button', { name: /b2/ }));
    expect(await screen.findByRole('button', { name: /Something off/ })).toBeInTheDocument();
  });
});

describe('QuizDialog typed questions', () => {
  // The first question asks what the code prints, the second for a value, both typed
  function typed(): QuizView {
    const base = quiz();
    base.questions[0] = {
      form: 'type',
      typed: 'output',
      text: 'What does this print?',
      code: 'print("Hi")',
      output: null,
    };
    base.questions[1] = {
      form: 'type',
      typed: 'value',
      text: 'What is in `x`?',
      code: 'x = 5',
      output: null,
    };
    return base;
  }

  it('asks for the output in a field of its own, with no options', async () => {
    service.startQuiz.mockResolvedValue(typed());
    service.answerQuiz.mockResolvedValue(
      reply({ reply: 'Hi\nthere', right: 'Hi', correct: false }),
    );
    open();
    const field = await screen.findByLabelText('Type what it prints');
    expect(field.tagName).toBe('TEXTAREA');
    // the focus effect runs after the field shows, so wait for it
    await waitFor(() => expect(field).toHaveFocus());
    expect(field).toHaveAttribute('autocapitalize', 'off');
    expect(screen.queryByRole('button', { name: /a1/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Check' })).toBeDisabled();

    // letters go in the field, they pick nothing
    fireEvent.keyDown(field, { key: 'a' });
    fireEvent.change(field, { target: { value: 'Hi\nthere' } });
    fireEvent.keyDown(field, { key: 'Enter', shiftKey: true });
    expect(service.answerQuiz).not.toHaveBeenCalled();
    fireEvent.keyDown(field, { key: 'Enter' });

    expect(await screen.findByText('Wrong')).toBeInTheDocument();
    expect(service.answerQuiz).toHaveBeenCalledWith('print', 0, 'Hi\nthere');
    expect(field).toBeDisabled();
    expect(field).toHaveClass('lnk-wrong');
    expect(screen.getByText('The right answer')).toBeInTheDocument();
    expect(screen.getByText('Hi', { selector: 'pre' })).toBeInTheDocument();
  });

  it('sends a value on Enter and shows it right', async () => {
    service.startQuiz.mockResolvedValue({
      ...typed(),
      answers: [{ reply: 'Hi', correct: true, right: 'Hi' }],
    });
    service.answerQuiz.mockResolvedValue(reply({ reply: '5', right: '5', correct: true }));
    open();
    const field = await screen.findByLabelText(/Type the value/);
    expect(field.tagName).toBe('INPUT');
    fireEvent.change(field, { target: { value: '5' } });
    fireEvent.submit(field.closest('form')!);
    expect(await screen.findByText('Right')).toBeInTheDocument();
    expect(field).toHaveClass('lnk-right');
    expect(screen.queryByText('The right answer')).not.toBeInTheDocument();
  });

  it('opens the next typed question empty when the test is picked up', async () => {
    service.startQuiz.mockResolvedValue({
      ...typed(),
      answers: [{ reply: 'Ho', correct: false, right: 'Hi' }],
    });
    open();
    // the second question waits; the first keeps what was typed
    expect(await screen.findByText('Question 2 of 6')).toBeInTheDocument();
    expect(screen.getByLabelText(/Type the value/)).toHaveValue('');
  });
});

describe('QuizDialog line questions', () => {
  function lines(): QuizView {
    const base = quiz();
    base.questions[0] = {
      form: 'click-line',
      text: 'Which line stops this program from printing this?',
      code: 'x = 1\n\nif x > 0\n    print(x)',
      output: '1',
    };
    return base;
  }

  it('shows each line of the code as a button, a gap as nothing to click', async () => {
    service.startQuiz.mockResolvedValue(lines());
    open();
    expect(await screen.findByText('Click the line in the code')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Line 1: x = 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Line 3: if x > 0' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Line 4: print(x)' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Line 2/ })).not.toBeInTheDocument();
    expect(screen.queryByText('x = 1', { selector: 'pre' })).not.toBeInTheDocument();
    expect(screen.getByText('It prints')).toBeInTheDocument();
  });

  it('sends the line clicked and marks it and the right one', async () => {
    service.startQuiz.mockResolvedValue(lines());
    service.answerQuiz.mockResolvedValue(reply({ reply: 0, right: 2, correct: false }));
    open();
    fireEvent.click(await screen.findByRole('button', { name: 'Line 1: x = 1' }));
    expect(await screen.findByText('Wrong')).toBeInTheDocument();
    expect(service.answerQuiz).toHaveBeenCalledWith('print', 0, 0);
    expect(screen.getByRole('button', { name: 'Line 1: x = 1' })).toHaveClass('lnk-wrong');
    expect(screen.getByRole('button', { name: 'Line 3: if x > 0' })).toHaveClass('lnk-right');
    expect(screen.getByRole('button', { name: 'Line 4: print(x)' })).toBeDisabled();
  });

  it('takes no option keys on a line question', async () => {
    service.startQuiz.mockResolvedValue(lines());
    open();
    const card = (await screen.findByText('Question 1 of 6')).closest('.lnk-quiz-card')!;
    fireEvent.keyDown(card, { key: '1' });
    fireEvent.keyDown(card, { key: 'a' });
    expect(service.answerQuiz).not.toHaveBeenCalled();
  });

  // A test whose first question is a program's lines to put in order, shown
  // shuffled: c, a, b
  const puzzle = () =>
    quiz({
      questions: [
        {
          form: 'order',
          text: 'What does this print?',
          code: null,
          output: '5',
          lines: ['print(a)', 'a = 2', 'a = a + 3'],
        },
        ...quiz().questions.slice(1),
      ],
    });
  const order = () =>
    screen.getAllByRole('button', { name: /^Line \d/ }).map((b) => b.getAttribute('aria-label'));

  it('puts lines in order by picking a line and then the place it takes', async () => {
    service.startQuiz.mockResolvedValue(puzzle());
    service.answerQuiz.mockResolvedValue(reply({ reply: [1, 2, 0], right: [1, 2, 0] }));
    open();
    expect(
      await screen.findByText('Put the lines in order so that the program prints this.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('What does this print?')).toBeNull();
    const first = screen.getByRole('button', { name: 'Line 1: print(a)' });
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(first);
    fireEvent.click(screen.getByRole('button', { name: 'Line 3: a = a + 3' }));
    expect(order()).toEqual(['Line 1: a = 2', 'Line 2: a = a + 3', 'Line 3: print(a)']);
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(service.answerQuiz).toHaveBeenCalledWith('print', 0, [1, 2, 0]);
    expect(await screen.findByText('Right')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Line 1: a = 2' })).toHaveClass('lnk-right');
    expect(screen.queryByText('The right order')).toBeNull();
    expect(screen.queryByRole('button', { name: /^Move/ })).toBeNull();
  });

  it('moves a line with its arrows and with the arrow keys, keeping the focus', async () => {
    service.startQuiz.mockResolvedValue(puzzle());
    open();
    fireEvent.click(await screen.findByRole('button', { name: 'Move line 1 down' }));
    expect(order()).toEqual(['Line 1: a = 2', 'Line 2: print(a)', 'Line 3: a = a + 3']);
    expect(screen.getByRole('button', { name: 'Move line 2 down' })).toHaveFocus();
    fireEvent.click(screen.getByRole('button', { name: 'Move line 2 down' }));
    // At the end its arrow is off, so the line has the focus
    const line = screen.getByRole('button', { name: 'Line 3: print(a)' });
    expect(line).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Move line 3 down' })).toBeDisabled();
    fireEvent.keyDown(line, { key: 'ArrowDown' });
    fireEvent.keyDown(line, { key: 'ArrowUp' });
    expect(order()).toEqual(['Line 1: a = 2', 'Line 2: print(a)', 'Line 3: a = a + 3']);
    expect(screen.getByRole('button', { name: 'Line 2: print(a)' })).toHaveFocus();
  });

  it('marks each line of a wrong order, shows the right one and reports both', async () => {
    service.startQuiz.mockResolvedValue(puzzle());
    service.answerQuiz.mockResolvedValue(
      reply({ reply: [0, 1, 2], correct: false, right: [1, 2, 0] }),
    );
    support.createTicket.mockResolvedValue({ ticketId: 4 });
    open();
    fireEvent.click(await screen.findByRole('button', { name: 'Check' }));
    const label = await screen.findByText('The right order');
    expect(label.nextElementSibling!.textContent).toBe('a = 2\na = a + 3\nprint(a)');
    for (const name of order()) {
      expect(screen.getByRole('button', { name: name! })).toHaveClass('lnk-wrong');
    }
    fireEvent.click(screen.getByRole('button', { name: /Something off/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Odd' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(support.createTicket).toHaveBeenCalled());
    expect(support.createTicket.mock.calls[0][0].message).toBe(
      'Odd\n\nPut the lines in order so that the program prints the output.\nOutput:\n5\nPut in this order:\nprint(a)\na = 2\na = a + 3\nRight:\na = 2\na = a + 3\nprint(a)',
    );
  });

  const MISFIT = new ApiClientError(400, "This answer doesn't fit the question");

  it('asks the question again when another tab had it asked another way', async () => {
    service.startQuiz.mockResolvedValueOnce(puzzle()).mockResolvedValueOnce(quiz());
    service.answerQuiz.mockRejectedValueOnce(MISFIT).mockResolvedValueOnce(reply());
    open();
    fireEvent.click(await screen.findByRole('button', { name: 'Check' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'This test was opened in another tab, so the question is now asked another way.',
    );
    const option = screen.getByRole('button', { name: /b1/ });
    await waitFor(() => expect(option).toBeEnabled());
    fireEvent.click(option);
    expect(await screen.findByText('Right')).toBeInTheDocument();
    expect(service.answerQuiz).toHaveBeenLastCalledWith('print', 0, 1);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('keeps the lines as put when the question is still asked the same way', async () => {
    service.startQuiz.mockResolvedValue(puzzle());
    service.answerQuiz.mockRejectedValue(MISFIT);
    open();
    fireEvent.click(await screen.findByRole('button', { name: 'Move line 1 down' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(await screen.findByRole('alert')).toHaveTextContent("doesn't fit the question");
    expect(order()).toEqual(['Line 1: a = 2', 'Line 2: print(a)', 'Line 3: a = a + 3']);
  });

  it('asks whether a program prints what is under it, true or false', async () => {
    service.startQuiz.mockResolvedValue(
      quiz({
        questions: [
          {
            form: 'true-false',
            text: 'What does this print?',
            code: 'print(2 + 3)',
            output: '23',
          },
          ...quiz().questions.slice(1),
        ],
      }),
    );
    service.answerQuiz.mockResolvedValue(reply({ reply: true, correct: false, right: false }));
    support.createTicket.mockResolvedValue({ ticketId: 4 });
    open();
    expect(
      await screen.findByText('True or false: the program prints exactly what you see under it.'),
    ).toBeInTheDocument();
    expect(screen.getByText('print(2 + 3)')).toBeInTheDocument();
    expect(screen.getByText('23')).toBeInTheDocument();
    // The label would say as a fact what the question asks
    expect(screen.queryByText('It prints')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'True' }));
    expect(service.answerQuiz).toHaveBeenCalledWith('print', 0, true);
    expect(await screen.findByText('Wrong')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'True' })).toHaveClass('lnk-wrong');
    expect(screen.getByRole('button', { name: 'False' })).toHaveClass('lnk-right');

    fireEvent.click(screen.getByRole('button', { name: /Something off/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Odd' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(support.createTicket).toHaveBeenCalled());
    expect(support.createTicket.mock.calls[0][0].message).toBe(
      'Odd\n\nTrue or false: the program prints exactly the output.\nprint(2 + 3)\nOutput:\n23\nSaid: true\nRight: false',
    );
  });
});
