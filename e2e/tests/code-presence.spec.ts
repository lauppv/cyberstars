import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/test.js';

// #892: the presence socket can drop while the page is still open (Cloudflare
// closes a silent one), and the page opens it again 3 seconds later. That used
// to remove the student's sandbox under whatever was running in it.
type PresenceWindow = Window & { presence: WebSocket[] };

async function keepPresenceSockets(page: Page) {
  await page.addInitScript(() => {
    const presence: WebSocket[] = [];
    (window as unknown as PresenceWindow).presence = presence;
    window.WebSocket = class extends WebSocket {
      constructor(url: string | URL, protocols?: string | string[]) {
        super(url, protocols);
        if (String(url).endsWith('/ws/presence')) presence.push(this);
      }
    };
  });
}

// Closes every presence socket the page has open, as a dropped connection would
async function dropPresence(page: Page) {
  const dropped = await page.evaluate(() => {
    const open = (window as unknown as PresenceWindow).presence.filter(
      (ws) => ws.readyState === WebSocket.OPEN,
    );
    for (const ws of open) ws.close();
    return open.length;
  });
  expect(dropped).toBeGreaterThan(0);
}

async function typeCode(page: Page, code: string) {
  await page.locator('[data-testid="editor"] .cm-content').click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.type(code);
}

test('a dropped presence socket leaves a program running', async ({ authedPage: page }) => {
  await keepPresenceSockets(page);
  await page.goto('/lesson/python/print');

  await typeCode(page, 'import time; print("first", flush=True); time.sleep(5); print("second")');
  await page.getByRole('button', { name: '▶ Run' }).last().click();
  const output = page.getByTestId('code-output').last();
  await expect(output).toContainText('first', { timeout: 30_000 });
  await dropPresence(page);
  await expect(output).toContainText('second', { timeout: 15_000 });
});

test('a dropped presence socket leaves a Run Tests going', async ({ authedPage: page }) => {
  await keepPresenceSockets(page);
  await page.goto('/lesson/python/print');

  // A first run starts the sandbox, so the grading below is at the program at once
  const result = page.locator('[data-testid="result"]');
  const runTests = page.getByRole('button', { name: 'Run Tests' });
  await typeCode(page, 'print("hello")');
  await runTests.click();
  await expect(result).toContainText('Wrong answer', { timeout: 60_000 });

  await typeCode(page, 'import time; time.sleep(3); print("Hello, Stars!")');
  const graded = page.waitForRequest('**/api/tests/python/print/run');
  await runTests.click();
  await graded;
  await page.waitForTimeout(1500);
  await dropPresence(page);
  await expect(result).toContainText('Accepted', { timeout: 60_000 });
});

// The reload ends the Run Tests with its request, so the student isn't refused
// until the endless loop runs out of time
test('a reload under an endless Run Tests lets the next run start', async ({
  authedPage: page,
}) => {
  await page.goto('/lesson/python/print');
  await typeCode(page, 'while True: pass');
  const graded = page.waitForRequest('**/api/tests/python/print/run');
  await page.getByRole('button', { name: 'Run Tests' }).click();
  await graded;
  await page.waitForTimeout(1500);
  await page.reload();

  await typeCode(page, 'print("back again")');
  await page.getByRole('button', { name: '▶ Run' }).last().click();
  await expect(page.getByTestId('code-output').last()).toContainText('back again', {
    timeout: 10_000,
  });
});
