import { test, expect } from '../fixtures/test.js';

test('terminal: echo hello → output "hello"', async ({ authedPage: page }) => {
  await page.goto('/lesson/linux/pwd');

  await expect(page.locator('form input')).toBeVisible({ timeout: 30_000 });

  const terminalInput = page.locator('form input').last();
  await terminalInput.fill('echo hello');
  await terminalInput.press('Enter');

  await expect(page.locator('text=hello')).toBeVisible({ timeout: 15_000 });
});

test('terminal: a command past the time limit says it was stopped', async ({
  authedPage: page,
}) => {
  await page.goto('/lesson/linux/pwd');
  const terminalInput = page.locator('form input').last();
  await expect(terminalInput).toBeVisible({ timeout: 30_000 });

  await terminalInput.fill('echo before; sleep 6');
  await terminalInput.press('Enter');

  await expect(page.getByText('before', { exact: true })).toBeVisible({ timeout: 20_000 });
  await expect(
    page.getByText('This command was still running after 5 seconds, so it was stopped.'),
  ).toBeVisible();
  await expect(page.getByText(/docker exec/)).toHaveCount(0);
});
