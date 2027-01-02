import fs from 'fs';
import path from 'path';
import { test, expect, type Locator, type Page } from '@playwright/test';
import { completeLessons, conquerPlanets, resetDB } from '../helpers/db.js';
import { signupViaAPI } from '../helpers/auth.js';

interface Question {
  form: 'choose' | 'type' | 'click-line' | 'order' | 'true-false';
  text: string;
  code: string | null;
  output: string | null;
  options?: string[];
  // an order question's lines, shuffled
  lines?: string[];
}

// The scene draws without a GPU in the browser job, so the ship flies slowly
test.describe.configure({ timeout: 120_000 });

const QUIZ_DIR = path.join(import.meta.dirname, '../../packages/content/lessons/python');

// The server never asks two questions of a pool with the same text, code and
// output, so they name a question whichever way it is asked.
function keyOf(q: Pick<Question, 'text' | 'code' | 'output'>): string {
  return JSON.stringify([q.text, q.code ?? null, q.output ?? null]);
}

const byText = (lines: string[]) => JSON.stringify([...lines].sort());

// The right answer of every question of a planet, by what the page shows of it,
// from the files the server draws its questions from: the right option, by the
// question; the lines of each whole program in order, by the same lines sorted;
// and every program with what it prints
function rightAnswers(slug: string) {
  const right = new Map<string, string>();
  const programs = new Map<string, string[]>();
  const printed = new Set<string>();
  for (const file of [`${slug}-quiz.json`, `${slug}-quiz-made.json`]) {
    const full = path.join(QUIZ_DIR, file);
    if (!fs.existsSync(full)) continue;
    const { questions } = JSON.parse(fs.readFileSync(full, 'utf8')) as {
      questions: (Question & { options: string[]; answer: number; orders?: string[] })[];
    };
    for (const q of questions) {
      const answer = q.options[q.answer];
      right.set(keyOf(q), answer);
      const program = q.code === undefined ? answer : q.code!.replace('___', () => answer);
      const lines = program.split('\n').filter((line) => line.trim() !== '');
      const output = q.output ?? answer;
      if (q.orders) programs.set(byText(lines) + output, lines);
      printed.add(JSON.stringify([program, output]));
    }
  }
  return { right, programs, printed };
}

// A student with the first `done` Python lessons completed, on the game's page
async function openGame(page: Page, done: number) {
  await resetDB();
  const { email } = await signupViaAPI(page.context().request);
  const slugs = await completeLessons(email, 'python', done);
  await page.goto('/laniakea');
  return slugs;
}

// Through the intro, which greets a student with no planet yet as a cadet and
// makes First steps the target, straight ahead of the ship; landed on while
// still flying at it, since the ship passes through planets; returns the test
// it opens
async function landOnFirstSteps(page: Page, slug: string) {
  await expect(page.getByRole('heading', { name: 'Welcome aboard, cadet.' })).toBeVisible();
  await page.getByRole('button', { name: 'Take the helm' }).click();
  await expect(page.getByText('Hold W to fly to First steps, straight ahead.')).toBeVisible({
    timeout: 30_000,
  });

  // the aim card shows once the scene runs, and only then do the keys fly
  await expect(page.getByText(/Fly closer to land/)).toBeVisible({ timeout: 30_000 });
  const land = page.getByRole('button', { name: 'Land', exact: true });
  await page.keyboard.down('Shift');
  await page.keyboard.down('w');
  await expect(land).toBeVisible({ timeout: 60_000 });
  const opened = page.waitForResponse(
    (r) => r.url().endsWith(`/api/laniakea/${slug}/quiz`) && r.request().method() === 'POST',
  );
  await land.click();
  await page.keyboard.up('w');
  await page.keyboard.up('Shift');
  return (await (await opened).json()) as { questions: Question[] };
}

// Lands and answers the test's questions, right ones while `right` says so
async function takeTest(page: Page, slug: string, right: (index: number) => boolean) {
  const { questions } = await landOnFirstSteps(page, slug);

  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText("Planet's shields")).toBeVisible();
  await expect(dialog.getByText('Your ship')).toBeVisible();
  await answerAll(dialog, questions, () => slug, right);
  return dialog;
}

// Answers the questions of the test on screen until its result shows; `planet`
// names the one whose files hold the question at an index
async function answerAll(
  dialog: Locator,
  questions: Question[],
  planet: (index: number) => string,
  right: (index: number) => boolean,
) {
  for (let i = 0; ; i++) {
    const q = questions[i];
    const answers = rightAnswers(planet(i));
    const answer =
      q.form === 'order' || q.form === 'true-false' ? 'its own way' : answers.right.get(keyOf(q));
    expect(answer, `question ${i + 1} is in ${planet(i)}'s files`).toBeDefined();
    if (q.form === 'order') {
      const program = answers.programs.get(byText(q.lines!) + q.output);
      expect(program, `the lines of question ${i + 1} are in ${planet(i)}'s files`).toBeDefined();
      // The order shown is never right, so a wrong answer leaves it. A right one
      // gives each place, from the top, the line it takes
      const lines = [...q.lines!];
      for (let at = 0; right(i) && at < lines.length; at++) {
        const from = lines.indexOf(program![at], at);
        if (from === at) continue;
        await dialog.locator('.lnk-lines .lnk-line').nth(from).click();
        await dialog.locator('.lnk-lines .lnk-line').nth(at).click();
        lines.splice(at, 0, ...lines.splice(from, 1));
      }
      await dialog.getByRole('button', { name: 'Check' }).click();
    } else if (q.form === 'true-false') {
      const holds = answers.printed.has(JSON.stringify([q.code, q.output]));
      const name = holds === right(i) ? 'True' : 'False';
      await dialog.getByRole('button', { name, exact: true }).click();
    } else if (q.form === 'type') {
      await dialog.locator('.lnk-typed-field').fill(right(i) ? answer! : `not ${answer}`);
      await dialog.getByRole('button', { name: 'Check' }).click();
    } else if (q.form === 'click-line') {
      const at = q.code!.split('\n').findIndex((line) => line.trim() === answer);
      const other = q.code!.split('\n').findIndex((line, k) => k !== at && line.trim() !== '');
      await dialog
        .locator('.lnk-lines li')
        .nth(right(i) ? at : other)
        .getByRole('button')
        .click();
    } else {
      const options = q.options!;
      const at = options.indexOf(answer!);
      const choice = right(i) ? at : (at + 1) % options.length;
      await dialog.locator('.lnk-option').nth(choice).click();
    }

    const result = dialog.getByRole('button', { name: 'See the result' });
    const next = dialog.getByRole('button', { name: 'Next question' });
    await expect(result.or(next)).toBeVisible();
    if (await result.isVisible()) {
      await result.click();
      return;
    }
    await next.click();
  }
}

test('conquers First steps with every answer right', async ({ page }) => {
  const [slug] = await openGame(page, 6);
  const dialog = await takeTest(page, slug, () => true);
  await expect(dialog.getByRole('heading', { name: 'Planet conquered' })).toBeVisible();
  await expect(dialog.getByText('6 right, 0 wrong')).toBeVisible();
  await dialog.getByRole('button', { name: 'Back to the ship' }).click();

  const board = page.getByRole('region', { name: 'Board' });
  await expect(board.getByRole('button', { name: /First steps.*Can grow again in/ })).toBeVisible();
  // the first planet makes a pilot, and the guide has nothing left to say
  await expect(page.getByText('Pilot', { exact: true })).toBeVisible();
  await expect(page.getByText(/Hold W to fly|close enough/)).toBeHidden();
});

test('a test with three wrong answers holds the planet for another try', async ({ page }) => {
  const [slug] = await openGame(page, 6);
  const dialog = await takeTest(page, slug, () => false);
  await expect(dialog.getByRole('heading', { name: 'Not this time' })).toBeVisible();
  await expect(dialog.getByText('0 right, 3 wrong')).toBeVisible();
  await dialog.getByRole('button', { name: 'Back to the ship' }).click();

  const board = page.getByRole('region', { name: 'Board' });
  await expect(board.getByRole('button', { name: /First steps.*Next try in/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Land', exact: true })).toBeHidden();
});

test('grows the planets ready through one recap from the board', async ({ page }) => {
  await resetDB();
  const { email } = await signupViaAPI(page.context().request);
  const slugs = await completeLessons(email, 'python', 7);
  await conquerPlanets(email, [slugs[0], slugs[6]]);
  await page.goto('/laniakea');
  await page.getByRole('button', { name: 'Take the helm' }).click();

  const opened = page.waitForResponse((r) => r.url().endsWith('/api/laniakea/recap'));
  await page.getByRole('button', { name: 'Grow 2 planets' }).click();
  const { questions } = (await (await opened).json()) as {
    questions: (Question & { planet: string })[];
  };
  // both about First steps right, the first about the other planet wrong
  const missed = questions.findIndex((q) => q.planet === slugs[6]);
  const dialog = page.getByRole('dialog', { name: '2 planets' });
  await answerAll(
    dialog,
    questions,
    (i) => questions[i].planet,
    (i) => i !== missed,
  );

  await expect(dialog.getByRole('heading', { name: '1 of 2 planets grew' })).toBeVisible();
  await expect(dialog.getByText('1 of 2 right: it stays ready to grow')).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Another test' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Back to the ship' }).click();

  const board = page.getByRole('region', { name: 'Board' });
  await expect(board.getByRole('button', { name: /First steps.*Can grow again in/ })).toBeVisible();
  await expect(board.getByRole('button', { name: 'Grow 1 planet' })).toBeVisible();
});

test('the game stays locked with five of the six lessons done', async ({ page }) => {
  await openGame(page, 5);

  await expect(
    page.getByRole('heading', { name: 'Laniakea opens after the first 6 Python lessons' }),
  ).toBeVisible();
  await expect(page.getByText('5 of 6 done')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Take the helm' })).toBeHidden();
});
