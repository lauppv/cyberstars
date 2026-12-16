import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/test.js';

// The Git course (#703): real git in the lesson's sandbox, each file's place
// listed above the terminal after every command, and a conflict solved in the
// file panel. The course is closed on production only, so a student opens it here.

async function run(page: Page, command: string) {
  const input = page.locator('form input').last();
  await input.fill(command);
  await input.press('Enter');
}

test('a file goes from untracked to the remote in the list', async ({ authedPage: page }) => {
  await page.goto('/lesson/git/git-push');
  const list = page.getByRole('region', { name: 'The files of the repository' });
  const row = (name: string) => list.getByRole('listitem').filter({ hasText: name });
  // The setup's files are listed before the first command
  await expect(row('about.html')).toContainText('committed, not on the remote', {
    timeout: 30_000,
  });
  await expect(row('index.html')).toHaveText('index.htmlon the remote');

  await run(page, 'echo Ada > players.txt');
  await expect(row('players.txt')).toContainText('untracked', { timeout: 15_000 });
  await run(page, 'git add players.txt');
  await expect(row('players.txt')).toHaveText('players.txtstaged', { timeout: 15_000 });
  await run(page, 'git commit -q -m "Add the players"');
  await expect(row('players.txt')).toContainText('committed, not on the remote', {
    timeout: 15_000,
  });
  await run(page, 'git push');
  await expect(row('players.txt')).toHaveText('players.txton the remote', { timeout: 15_000 });
  await expect(row('about.html')).toHaveText('about.htmlon the remote');
});

test('a merge conflict is solved in the file panel', async ({ authedPage: page }) => {
  await page.goto('/lesson/git/merge-conflict');
  await expect(page.locator('form input').last()).toBeVisible({ timeout: 30_000 });

  await run(page, 'git merge new-title');
  await expect(page.getByText(/CONFLICT \(content\): Merge conflict in index\.html/)).toBeVisible({
    timeout: 15_000,
  });

  const files = page.getByRole('region', { name: 'The files of your home folder' });
  await expect(files.getByText('in conflict')).toBeVisible();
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
  await expect(files.getByText('in conflict')).toHaveCount(0, { timeout: 15_000 });
  // The commit holds the file as saved in the panel, with no marker left (the
  // sum keeps the typed command from matching the line it prints)
  await run(
    page,
    '! git show HEAD:index.html | grep -q "<<<<<<<" && git grep -q Academy HEAD -- index.html && echo solved-in-$((1 + 1))',
  );
  await expect(page.getByText('solved-in-2', { exact: true })).toBeVisible({ timeout: 15_000 });
});
