import { test, expect } from '../fixtures/test.js';
import type { Page } from '@playwright/test';

// The forum can be switched off (OFF_FEATURES in packages/shared/features.ts);
// its API then answers 404, which tells these tests which way it is
async function forumIsOff(page: Page): Promise<boolean> {
  return (await page.request.get('/api/forum/categories')).status() === 404;
}

test('switched off, the forum is a page that does not exist', async ({ authedPage: page }) => {
  test.skip(!(await forumIsOff(page)), 'The forum is switched on');

  await page.goto('/forum');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Forum' })).toHaveCount(0);
});

test('create a forum thread', async ({ authedPage: page }) => {
  test.skip(await forumIsOff(page), 'The forum is switched off');

  await page.goto('/forum');

  await page.getByText('Python Help').click();
  await page.waitForLoadState('networkidle');

  await page.getByText('+ New Thread').click();

  await page.getByPlaceholder('Thread title...').fill('E2E Test Thread');
  await page
    .getByPlaceholder('Write your post... Markdown supported.')
    .fill('This is an E2E test post.');

  await page.getByRole('button', { name: 'Create Thread' }).click();

  await expect(page.getByRole('heading', { name: 'E2E Test Thread' })).toBeVisible({
    timeout: 10_000,
  });
});
