import fs from 'fs';
import path from 'path';
import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/test.js';
import { addLesson, removeLesson } from '../helpers/db.js';

// An Embedded Programming lesson's workspace (#753), with the real build in
// cyberstars-embedded-sandbox: Run builds the sketch on the server and plays
// it on the page's emulated board, Stop halts it, a compile error marks its
// line, and Run Tests completes the lesson. The test gives the course a lesson
// of its own: in the curriculum and the lesson's files the page reads, its row the server checks a completion against, and its
// tests on disk, which the judge reads on every run.

const COURSE = 'embedded';
const SLUG = 'e2e-blink';
const DIR = path.join(import.meta.dirname, '../../packages/content/lessons/embedded');
const TESTS = path.join(DIR, `${SLUG}-tests.json`);

const STARTER = 'void setup() {\n}\n\nvoid loop() {\n}\n';
const BLINK = [
  'void setup() {',
  '  Serial.begin(9600);',
  '  Serial.println("LED ready");',
  '  pinMode(13, OUTPUT);',
  '}',
  '',
  'void loop() {',
  '  digitalWrite(13, HIGH);',
  '  delay(300);',
  '  digitalWrite(13, LOW);',
  '  delay(300);',
  '}',
].join('\n');
const SPEC = {
  cases: [
    {
      name: 'The LED blinks',
      visible: true,
      scenario: { seconds: 3, devices: ['led'] },
      checks: [
        { kind: 'blink', pin: 13, period: 0.6, high: 0.3, label: 'The LED blinks every 0.6 s' },
      ],
    },
  ],
};

let madeDir = false;
test.beforeAll(() => {
  madeDir = !fs.existsSync(DIR);
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(TESTS, JSON.stringify(SPEC));
});
test.afterAll(async () => {
  fs.rmSync(TESTS, { force: true });
  if (madeDir) fs.rmdirSync(DIR);
  await removeLesson(COURSE, SLUG);
});

// The lesson in the curriculum and its files, as gen:content would publish them
async function giveTheCourseALesson(page: Page, setup: object = { seconds: 20, devices: ['led'] }) {
  await addLesson(COURSE, SLUG, 'Blink');
  await page.route('**/curriculum.json', async (route) => {
    const res = await route.fetch();
    const courses = (await res.json()) as { key: string; lessons: unknown[] }[];
    for (const course of courses) {
      if (course.key === COURSE) {
        course.lessons = [{ slug: SLUG, title: 'Blink', sortOrder: 1, hasTests: true }];
      }
    }
    await route.fulfill({ response: res, json: courses });
  });
  const files: Record<string, { body: string; contentType: string }> = {
    [`${SLUG}.md`]: {
      body: '# Blink\n\nMake the LED on pin 13 blink.\n',
      contentType: 'text/markdown',
    },
    [`${SLUG}-code.md`]: { body: STARTER, contentType: 'text/markdown' },
    [`${SLUG}-setup.json`]: {
      body: JSON.stringify(setup),
      contentType: 'application/json',
    },
  };
  await page.route(`**/lessons/${COURSE}/**`, (route) => {
    const file = files[path.basename(new URL(route.request().url()).pathname)];
    return file ? route.fulfill({ status: 200, ...file }) : route.fulfill({ status: 404 });
  });
}

async function writeCode(page: Page, code: string) {
  const editor = page.locator('[data-testid="editor"] .cm-content');
  // The lesson's code is in before anything is typed over it
  await expect(editor).toContainText('void loop()', { timeout: 10_000 });
  await editor.click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(code);
  await expect(editor).toContainText(code.split('\n')[1].trim());
}

test('Run builds a blink sketch and the board shows pin 13 blink; Stop halts it, Run again starts clean', async ({
  authedPage: page,
}) => {
  await giveTheCourseALesson(page);
  await page.goto(`/lesson/${COURSE}/${SLUG}`);
  await expect(page.getByTestId('lesson')).toContainText('Make the LED on pin 13 blink.');
  const board = page.locator('[data-live-board]');
  await expect(board.locator('[data-pin]')).toHaveCount(1);
  const pin13 = board.locator('[data-pin="13"]');
  await expect(pin13).toHaveAttribute('data-level', '0');

  await writeCode(page, BLINK);
  await page.getByRole('button', { name: /Run$/ }).click();
  // The LED goes on and off as the sketch says
  await expect(pin13).toHaveAttribute('data-level', '1', { timeout: 30_000 });
  await expect(pin13).toHaveAttribute('data-level', '0', { timeout: 5_000 });
  await expect(pin13).toHaveAttribute('data-level', '1', { timeout: 5_000 });
  await expect(page.locator('[data-serial]')).toHaveText('LED ready\n');
  await expect(page.locator('[data-run-status]')).toHaveAttribute('data-run-status', 'running');

  await page.getByRole('button', { name: /Stop/ }).click();
  await expect(page.locator('[data-run-status]')).toHaveAttribute('data-run-status', 'stopped');
  const stoppedAt = await page.locator('[data-run-status]').textContent();
  await page.waitForTimeout(1000);
  await expect(page.locator('[data-run-status]')).toHaveText(stoppedAt!);

  // Run again: from the start, pins low and the monitor empty until it prints
  await page.getByRole('button', { name: /Run$/ }).click();
  await expect(page.locator('[data-run-status]')).toContainText(/^0\.\d s of 20\.0 s/, {
    timeout: 30_000,
  });
  await expect(page.locator('[data-serial]')).toHaveText('LED ready\n');
});

test('a compile error marks its line, and Run Tests completes the lesson on a pass', async ({
  authedPage: page,
}) => {
  await giveTheCourseALesson(page);
  await page.goto(`/lesson/${COURSE}/${SLUG}`);
  await expect(page.locator('[data-live-board]')).toBeVisible({ timeout: 10_000 });

  await writeCode(page, BLINK.replace('pinMode(13, OUTPUT);', 'pinMode(13 OUTPUT);'));
  await page.getByRole('button', { name: /Run$/ }).click();
  await expect(
    page.getByRole('alert').filter({ hasText: "Your sketch didn't compile" }),
  ).toContainText('Line 4:', { timeout: 30_000 });
  await expect(page.locator('[data-testid="editor"] .cm-lintRange-error')).toHaveText(
    'pinMode(13 OUTPUT);',
  );

  await writeCode(page, BLINK);
  await page.getByRole('button', { name: 'Run Tests' }).click();
  await expect(page.getByRole('heading', { name: 'Accepted' })).toBeVisible({ timeout: 60_000 });
  await expect(page.getByTestId('lesson')).toContainText('Completed');

  // The passing code was saved, and comes back after a reload
  await page.reload();
  await expect(page.locator('[data-testid="editor"] .cm-content')).toContainText(
    'digitalWrite(13, HIGH);',
    { timeout: 10_000 },
  );
});

// Both sides forward, a rock 3 m ahead: the rover drives into it
const DRIVE = [
  'void setup() {',
  '  pinMode(4, OUTPUT);',
  '  pinMode(7, OUTPUT);',
  '  pinMode(13, OUTPUT);',
  '  digitalWrite(4, HIGH);',
  '  digitalWrite(7, HIGH);',
  '  digitalWrite(13, HIGH);',
  '  analogWrite(5, 255);',
  '  analogWrite(6, 255);',
  '}',
  '',
  'void loop() {',
  '}',
].join('\n');
const ROCK_AHEAD = {
  seconds: 20,
  devices: ['motors', 'led'],
  rocks: [{ x: 0, z: 3, r: 0.5 }],
};

test('the rover drives in 3D and the scene says which rock it hit', async ({
  authedPage: page,
}) => {
  await giveTheCourseALesson(page, ROCK_AHEAD);
  await page.goto(`/lesson/${COURSE}/${SLUG}`);
  await expect(page.locator('[data-rover-scene="ready"] canvas')).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.locator('[data-rover-map]')).toHaveCount(0);

  await writeCode(page, DRIVE);
  await page.getByRole('button', { name: /Run$/ }).click();
  await expect(page.getByRole('status').filter({ hasText: 'It hit the rock' })).toHaveText(
    'It hit the rock at x 0.0 m, z 3.0 m',
    { timeout: 30_000 },
  );
});

test('without WebGL the map stands in for the scene, and Run still drives the rover', async ({
  authedPage: page,
}) => {
  // As a browser with WebGL turned off: no context to draw in
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      kind: string,
      ...rest: unknown[]
    ) {
      if (kind.includes('webgl')) return null;
      return (getContext as (...a: unknown[]) => unknown).call(this, kind, ...rest);
    } as typeof getContext;
  });
  await giveTheCourseALesson(page, ROCK_AHEAD);
  await page.goto(`/lesson/${COURSE}/${SLUG}`);
  const map = page.locator('[data-rover-map]');
  await expect(map).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('[data-rover-scene]')).toHaveCount(0);

  await writeCode(page, DRIVE);
  await page.getByRole('button', { name: /Run$/ }).click();
  await expect(page.getByRole('status').filter({ hasText: 'It hit the rock' })).toHaveText(
    'It hit the rock at x 0.0 m, z 3.0 m',
    { timeout: 30_000 },
  );
  await expect(map).not.toHaveAttribute('aria-label', /z 0\.0 m/);
});

// The parts of #758: the board's button, pressed with the mouse, and the
// distance sensor, pinged every 100 ms, with a rock 2 m ahead
const PARTS = [
  'void setup() {',
  '  Serial.begin(115200);',
  '  pinMode(12, INPUT_PULLUP);',
  '  pinMode(9, OUTPUT);',
  '  pinMode(10, INPUT);',
  '}',
  '',
  'int last = HIGH;',
  '',
  'void loop() {',
  '  int now = digitalRead(12);',
  '  if (now == LOW && last == HIGH) Serial.println("pressed");',
  '  last = now;',
  '  digitalWrite(9, HIGH);',
  '  delayMicroseconds(10);',
  '  digitalWrite(9, LOW);',
  '  pulseIn(10, HIGH);',
  '  delay(100);',
  '}',
].join('\n');
const PARTS_WORLD = {
  seconds: 30,
  devices: ['motors', 'button', 'distanceSensor', 'bumper', 'lightSensor', 'wheelCounters'],
  rocks: [{ x: 0, z: 2, r: 0.4 }],
  bounce: false,
};

test('the board’s button presses under the mouse, and the distance sensor says how far the rock is', async ({
  authedPage: page,
}) => {
  await giveTheCourseALesson(page, PARTS_WORLD);
  await page.goto(`/lesson/${COURSE}/${SLUG}`);
  const board = page.locator('[data-live-board]');
  const push = board.getByRole('button', { name: 'Press the button' });
  await expect(push).toBeDisabled({ timeout: 10_000 });

  await writeCode(page, PARTS);
  await page.getByRole('button', { name: /Run$/ }).click();
  await expect(push).toBeEnabled({ timeout: 30_000 });
  const pin12 = board.locator('[data-pin="12"]');
  await expect(pin12).toHaveAttribute('data-level', '1');
  // From the sensor, 0.47 m ahead of the rover's middle, to the rock: 113 cm
  await expect(board.locator('[data-distance]')).toHaveText(/^11[0-5] cm away$/);
  await expect(board.locator('[data-analog="light"]')).toHaveText('3.00 V · 614');

  await push.hover();
  await page.mouse.down();
  await expect(pin12).toHaveAttribute('data-level', '0');
  await expect(push).toHaveAttribute('aria-pressed', 'true');
  // Held longer than the sketch's loop, which reads the pin every 100 ms
  await page.waitForTimeout(400);
  await page.mouse.up();
  await expect(pin12).toHaveAttribute('data-level', '1');
  await expect(page.locator('[data-serial]')).toHaveText('pressed\n');
});

// Timer 0's PWM on pin 5 at analogWrite(5, 64): high 65 of every 256 counts
const PWM = [
  'void setup() {',
  '  pinMode(4, OUTPUT);',
  '  digitalWrite(4, HIGH);',
  '  analogWrite(5, 64);',
  '}',
  '',
  'void loop() {',
  '}',
].join('\n');

test('the scope holds the PWM on pin 5 still and reads its duty', async ({ authedPage: page }) => {
  await giveTheCourseALesson(page, {
    seconds: 20,
    devices: ['motors'],
    scope: {
      pins: [5],
      trigger: { pin: 5, edge: 'rise' },
      span: 0.005,
      readings: [{ kind: 'duty', pin: 5 }],
    },
  });
  await page.goto(`/lesson/${COURSE}/${SLUG}`);
  const scope = page.locator('[data-scope]');
  await expect(scope).toContainText('Press Run to see the signals.');
  await expect(scope.locator('[data-span]')).toHaveText('5 ms wide');

  await writeCode(page, PWM);
  await page.getByRole('button', { name: /Run$/ }).click();
  await expect(scope.locator('[data-readings]')).toHaveText('5 SPEED is HIGH 25% of the time', {
    timeout: 30_000,
  });
  await scope.getByRole('button', { name: 'Show less time' }).click();
  await expect(scope.locator('[data-span]')).toHaveText('2 ms wide');
  await expect(scope.locator('[data-readings]')).toHaveText('5 SPEED is HIGH 25% of the time');
  await scope.screenshot({ path: process.env.SCOPE_SHOT ?? test.info().outputPath('scope.png') });
});
