import fs from 'fs';
import path from 'path';
import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/test.js';

// Two of the Embedded Programming course's own lessons (#760), as a student
// finishes them: a mission written from its starter on the lesson's page, and
// a "fix it" lesson whose program fails until its mistake is gone.

const DIR = path.join(import.meta.dirname, '../../packages/content/lessons/embedded');
const read = (file: string) => fs.readFileSync(path.join(DIR, file), 'utf8');
const solutionOf = (slug: string) =>
  read(`${slug}-solution.md`)
    .match(/```cpp\n([\s\S]*?)```/)![1]
    .trimEnd();

async function runTests(page: Page, slug: string, code: string) {
  const res = await page.request.post(`/api/tests/embedded/${slug}/run`, {
    data: { code, lang: 'en' },
    timeout: 90_000,
  });
  expect(res.status()).toBe(200);
  return res.json();
}

test('a mission is finished on its page', async ({ authedPage: page }) => {
  test.setTimeout(120_000);
  await page.goto('/lesson/embedded/blink');
  const editor = page.locator('[data-testid="editor"] .cm-content');
  await expect(editor).toContainText('void loop()', { timeout: 15_000 });
  await editor.click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(solutionOf('blink'));

  const saved = page.waitForResponse((r) => r.url().includes('/api/tests/embedded/blink/run'), {
    timeout: 90_000,
  });
  await page.getByRole('button', { name: 'Run Tests' }).click();
  expect(await (await saved).json()).toMatchObject({ status: 'passed' });
  await expect(page.getByText('Lesson Complete! +12 XP')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Accepted' })).toBeVisible();
  await expect(page.getByTestId('lesson')).toContainText('Completed');
});

test('a fix-it lesson fails as it comes and passes once fixed', async ({ authedPage: page }) => {
  test.setTimeout(180_000);
  expect(JSON.parse(read('old-letters-tests.json')).fix).toBe(true);
  const starter = await runTests(page, 'old-letters', read('old-letters-code.md'));
  expect(starter).toMatchObject({ status: 'failed' });
  expect(starter.syntaxError).toBeFalsy();
  const fixed = await runTests(page, 'old-letters', solutionOf('old-letters'));
  expect(fixed).toMatchObject({ status: 'passed' });
});
