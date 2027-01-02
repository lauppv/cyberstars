import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import type { LaniakeaPlanet, RecapAnswerResult, RecapView } from '@cyberstars/shared/laniakea';
import { testPlanet } from './testPlanets';

const service = vi.hoisted(() => ({ startRecap: vi.fn(), answerRecap: vi.fn() }));
vi.mock('../../services/laniakeaService', () => service);
const support = vi.hoisted(() => ({ createTicket: vi.fn() }));
vi.mock('../../services/supportService', () => support);

import { RecapDialog } from './RecapDialog';

const NOW = Date.parse('2026-10-24T12:00:00Z');
const at = (ms: number) => new Date(NOW + ms).toISOString();
const DAY = 86400_000;
const TITLES = new Map([
  ['print', 'Print'],
  ['lists', 'Lists'],
]);
const ready = (slug: string) => testPlanet({ slug, level: 2, nextRecapAt: at(-1000) });
const PLANETS = new Map([
  ['print', ready('print')],
  ['lists', ready('lists')],
]);

// Two planets, their questions mixed; the right option is the second shown
function recap(over: Partial<RecapView> = {}): RecapView {
  return {
    key: 'k1',
    planets: ['print', 'lists'],
    grown: [],
    questions: ['print', 'lists', 'print', 'lists'].map((planet, i) => ({
      planet,
      form: 'choose' as const,
      text: `Question ${i + 1}?`,
      code: null,
      output: null,
      options: ['a', 'b', 'c', 'd'].map((o) => `${o}${i + 1}`),
    })),
    answers: [],
    ...over,
  };
}
const RIGHT = { reply: 1, correct: true, right: 1 };
const WRONG = { reply: 0, correct: false, right: 1 };
function reply(over: Partial<RecapAnswerResult> = {}): RecapAnswerResult {
  return { ...RIGHT, status: 'active', planet: null, grew: false, ...over };
}

function open(over: { landed?: string | null; ready?: number } = {}) {
  const props = {
    landed: null,
    planets: PLANETS as Map<string, LaniakeaPlanet>,
    titles: TITLES,
    lang: 'en' as const,
    now: NOW,
    ready: 0,
    onPlanet: vi.fn(),
    onStale: vi.fn(),
    onClose: vi.fn(),
    ...over,
  };
  render(<RecapDialog {...props} />);
  return props;
}
const chips = () => [...document.querySelectorAll('.lnk-chip')];
const grown = (slug: string, level = 3) =>
  testPlanet({ slug, level, nextRecapAt: level >= 8 ? null : at(4 * DAY) });

beforeEach(() => vi.clearAllMocks());

describe('RecapDialog', () => {
  it('shows the planets it is about, and marks the one asked about', async () => {
    service.startRecap.mockResolvedValue(recap());
    const props = open({ landed: 'print' });

    expect(await screen.findByText('Question 1 of 4')).toBeInTheDocument();
    expect(service.startRecap).toHaveBeenCalledWith('en', 'print');
    expect(screen.getByRole('dialog', { name: '2 planets' })).toBeInTheDocument();
    expect(chips().map((c) => c.textContent)).toEqual(['Print', 'Lists']);
    expect(chips()[0]).toHaveAttribute('aria-current', 'true');
    expect(chips()[1]).not.toHaveAttribute('aria-current');
    expect(props.onStale).not.toHaveBeenCalled();
    // no fight: nothing shoots the ship down here
    expect(screen.queryByText('Your ship')).toBeNull();
  });

  it('calls a recap planet by its constellation where there is little room', async () => {
    service.startRecap.mockResolvedValue(recap());
    TITLES.set('print', 'Recap: Ticket Booth');
    open();
    await screen.findByText('Question 1 of 4');
    TITLES.set('print', 'Print');
    expect(chips()[0]).toHaveTextContent(/^Ticket Booth$/);
    expect(chips()[0]).toHaveAttribute('title', 'Recap: Ticket Booth');
  });

  it('is named after its planet when it is about one', async () => {
    const one = recap({ planets: ['lists'] });
    one.questions = one.questions.filter((q) => q.planet === 'lists');
    service.startRecap.mockResolvedValue(one);
    open();
    expect(await screen.findByRole('dialog', { name: 'Lists' })).toBeInTheDocument();
  });

  it('says a planet grew as soon as its last answer is in', async () => {
    service.startRecap.mockResolvedValue(recap({ answers: [RIGHT, RIGHT] }));
    service.answerRecap.mockResolvedValue(reply({ planet: grown('print'), grew: true }));
    const props = open();
    fireEvent.click(await screen.findByRole('button', { name: /b3/ }));

    expect(await screen.findByText('Print grew: step 3 of 8')).toBeInTheDocument();
    expect(service.answerRecap).toHaveBeenCalledWith('k1', 2, 1);
    expect(props.onPlanet).toHaveBeenCalledWith(grown('print'), true);
    expect(chips()[0]).toHaveClass('lnk-grew');
    expect(chips()[1]).not.toHaveClass('lnk-grew');

    fireEvent.click(screen.getByRole('button', { name: 'Next question' }));
    expect(screen.getByText('Question 4 of 4')).toBeInTheDocument();
    expect(screen.queryByText('Print grew: step 3 of 8')).toBeNull();
  });

  it('says a planet stays ready after a wrong answer, and why at the end', async () => {
    service.startRecap.mockResolvedValue(
      recap({ answers: [RIGHT, WRONG, RIGHT], grown: ['print'] }),
    );
    service.answerRecap.mockResolvedValue(reply({ status: 'done', planet: ready('lists') }));
    const props = open({ ready: 1 });
    // picked up with a planet grown already, so the page reads the state again
    await waitFor(() => expect(props.onStale).toHaveBeenCalled());
    fireEvent.click(await screen.findByRole('button', { name: /b4/ }));
    expect(await screen.findByText('Lists stays ready to grow')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'See the result' }));

    expect(screen.getByText('1 of 2 planets grew')).toBeInTheDocument();
    expect(screen.getByText('1 of 2 right: it stays ready to grow')).toBeInTheDocument();
    expect(
      screen.getByText(/both answers about it are right. Nothing is lost/),
    ).toBeInTheDocument();
  });

  it('asks every question, and tells each planet on its own line at the end', async () => {
    service.startRecap.mockResolvedValue(recap({ answers: [RIGHT, RIGHT] }));
    service.answerRecap
      .mockResolvedValueOnce(reply({ planet: grown('print'), grew: true }))
      .mockResolvedValueOnce(reply({ status: 'done', planet: grown('lists', 8), grew: true }));
    const props = open();
    fireEvent.click(await screen.findByRole('button', { name: /b3/ }));
    fireEvent.click(await screen.findByRole('button', { name: 'Next question' }));
    fireEvent.click(screen.getByRole('button', { name: /b4/ }));
    expect(await screen.findByText('Lists is yours for good')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'See the result' }));

    expect(screen.getByText('Your planets grew')).toBeInTheDocument();
    const rows = screen.getAllByRole('listitem');
    expect(within(rows[0]).getByText('Step 3 of 8 · Can grow again in 4d 0h')).toBeInTheDocument();
    expect(within(rows[1]).getByText('Yours for good')).toBeInTheDocument();
    expect(screen.getByText(/Achievement unlocked: keeper of Lists/)).toBeInTheDocument();
    expect(screen.queryByText(/Nothing is lost/)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Another test' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Back to the ship' }));
    expect(props.onClose).toHaveBeenCalled();
  });

  it('goes straight to another recap while planets are ready', async () => {
    service.startRecap.mockResolvedValueOnce(recap({ answers: [WRONG, WRONG, WRONG] }));
    service.answerRecap.mockResolvedValue(
      reply({ ...WRONG, status: 'done', planet: ready('lists') }),
    );
    const props = open({ landed: 'print', ready: 2 });
    fireEvent.click(await screen.findByRole('button', { name: /a4/ }));
    fireEvent.click(await screen.findByRole('button', { name: 'See the result' }));
    expect(screen.getByText('No planet grew this time')).toBeInTheDocument();
    // Enter on a button is that button's, not the card's way back to the ship
    fireEvent.keyDown(screen.getByRole('button', { name: 'Another test' }), { key: 'Enter' });
    expect(props.onClose).not.toHaveBeenCalled();

    service.startRecap.mockResolvedValueOnce(recap({ key: 'k2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Another test' }));
    expect(await screen.findByText('Question 1 of 4')).toBeInTheDocument();
    expect(service.startRecap).toHaveBeenLastCalledWith('en', null);
    service.answerRecap.mockResolvedValue(reply());
    fireEvent.click(screen.getByRole('button', { name: /b1/ }));
    await waitFor(() => expect(service.answerRecap).toHaveBeenLastCalledWith('k2', 0, 1));
  });

  it('says why a recap could not open', async () => {
    service.startRecap.mockRejectedValue(new Error('No planet is ready to grow'));
    open();
    expect(await screen.findByText('No planet is ready to grow')).toBeInTheDocument();
  });

  it('reports a question under the planet it is about', async () => {
    service.startRecap.mockResolvedValue(recap({ answers: [RIGHT] }));
    service.answerRecap.mockResolvedValue(reply());
    support.createTicket.mockResolvedValue({ ticketId: 4 });
    open();
    fireEvent.click(await screen.findByRole('button', { name: /b2/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Something off/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Typo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() =>
      expect(support.createTicket).toHaveBeenCalledWith(
        expect.objectContaining({ subject: 'Laniakea question: Lists (lists)' }),
      ),
    );
  });

  it('says over a borrowed question which planet it is from', async () => {
    const view = recap();
    view.questions[0].owner = 'lists';
    service.startRecap.mockResolvedValue(view);
    open();
    expect(await screen.findByText('Question 1 of 4 · Lists')).toBeInTheDocument();
  });

  it('names the planet a borrowed question belongs to in a report', async () => {
    const view = recap();
    view.questions[0].owner = 'split-join';
    service.startRecap.mockResolvedValue(view);
    service.answerRecap.mockResolvedValue(reply());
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
});
