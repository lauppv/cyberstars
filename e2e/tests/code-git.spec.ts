import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/test.js';

// The Git course (#703): real git in the lesson's sandbox, and only the
// terminal on screen: the student sees the files with git status and ls, and
// solves a conflict by writing the file again with echo. The course is closed
// on production only, so a student opens it here.

async function run(page: Page, command: string) {
  const input = page.locator('form input').last();
  await input.fill(command);
  await input.press('Enter');
}

test('a Git lesson shows only the terminal, and git status tells where the files are', async ({
  authedPage: page,
}) => {
  await page.goto('/lesson/git/git-push');
  await expect(page.locator('form input').last()).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole('region', { name: 'The files of the repository' })).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'The files of your home folder' })).toHaveCount(0);

  await run(
    page,
    'echo Ada > players.txt && git add players.txt && git commit -q -m "Add the players"',
  );
  await run(page, 'git status');
  await expect(page.getByText(/Your branch is ahead of 'origin\/main' by 2 commits\./)).toBeVisible(
    {
      timeout: 15_000,
    },
  );
  await run(page, 'git push -q && git status');
  await expect(page.getByText(/Your branch is up to date with 'origin\/main'\./)).toBeVisible({
    timeout: 15_000,
  });
});

test('a merge conflict is solved from the terminal', async ({ authedPage: page }) => {
  await page.goto('/lesson/git/merge-conflict');
  await expect(page.locator('form input').last()).toBeVisible({ timeout: 30_000 });

  await run(page, 'git merge -q capital-one && git merge blue-one');
  await expect(page.getByText(/CONFLICT \(content\): Merge conflict in file1/)).toBeVisible({
    timeout: 15_000,
  });

  await run(page, 'echo "One, in blue" > file1 && git add file1 && git commit -q --no-edit');
  // The commit holds the file as written, with no marker left (the sum keeps
  // the typed command from matching the line it prints)
  await run(
    page,
    '! git show HEAD:file1 | grep -q "<<<<<<<" && git grep -q "One, in blue" HEAD -- file1 && echo solved-in-$((1 + 1))',
  );
  await expect(page.getByText('solved-in-2', { exact: true })).toBeVisible({ timeout: 15_000 });
});
