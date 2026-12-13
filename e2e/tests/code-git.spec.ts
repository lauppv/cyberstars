import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/test.js';

// The Git course (#703): real git in the lesson's sandbox, its repository drawn
// beside the terminal after every command, and a conflict solved in the file
// panel. The course is closed on production only, so a student opens it here.

async function run(page: Page, command: string) {
  const input = page.locator('form input').last();
  await input.fill(command);
  await input.press('Enter');
}

const repository = (page: Page) => page.getByRole('region', { name: 'The repository' });

test('a commit and a merge show up in the graph', async ({ authedPage: page }) => {
  await page.goto('/lesson/git/merge-commit');
  await expect(page.locator('form input').last()).toBeVisible({ timeout: 30_000 });
  // The setup's history is drawn before the first command
  await expect(repository(page).getByText('Add the loops lesson')).toBeVisible({ timeout: 15_000 });

  await run(
    page,
    'echo "Ada" > players.txt && git add players.txt && git commit -q -m "Add the players"',
  );
  await expect(repository(page).getByText('Add the players')).toBeVisible({ timeout: 15_000 });

  await run(page, 'git merge --no-edit leaderboard-colors');
  await expect(repository(page).getByText("Merge branch 'leaderboard-colors'")).toBeVisible({
    timeout: 15_000,
  });
});

test('a merge conflict is solved in the file panel', async ({ authedPage: page }) => {
  await page.goto('/lesson/git/merge-conflict');
  await expect(page.locator('form input').last()).toBeVisible({ timeout: 30_000 });

  await run(page, 'git merge new-title');
  await expect(page.getByText(/CONFLICT \(content\): Merge conflict in index\.html/)).toBeVisible({
    timeout: 15_000,
  });

  const files = page.getByRole('region', { name: 'The files of your home folder' });
  await files.getByRole('button', { name: 'index.html', exact: true }).click();
  const editor = files.locator('.cm-content');
  await expect(editor).toContainText('<<<<<<< HEAD', { timeout: 15_000 });
  await editor.click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(
    '<!DOCTYPE html>\n<html>\n<body>\n<h1>CyberStars Academy</h1>\n</body>\n</html>\n',
  );
  await files.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(files.getByRole('img', { name: 'Not saved yet' })).toHaveCount(0, {
    timeout: 15_000,
  });

  await run(page, 'git add index.html && git commit -q --no-edit');
  await expect(repository(page).getByText("Merge branch 'new-title'")).toBeVisible({
    timeout: 15_000,
  });
  // The commit holds the file as saved in the panel, with no marker left (the
  // sum keeps the typed command from matching the line it prints)
  await run(
    page,
    '! git show HEAD:index.html | grep -q "<<<<<<<" && git grep -q Academy HEAD -- index.html && echo solved-in-$((1 + 1))',
  );
  await expect(page.getByText('solved-in-2', { exact: true })).toBeVisible({ timeout: 15_000 });
});
