import fs from 'fs';
import path from 'path';
import { test, expect } from '../fixtures/test.js';

// The Embedded Programming course's judge (#752), through Run Tests' endpoint
// in the real cyberstars-embedded-sandbox image: the sketch is built, its
// scenarios played on the emulated chip, and the report judged on the server.
// The course has no lessons yet (#760), so the test writes one lesson's tests
// and solution into the course's folder for its run and takes them away after;
// the server reads a lesson's tests from disk on every run.

const DIR = path.join(import.meta.dirname, '../../packages/content/lessons/embedded');
const SLUG = 'e2e-judge';
const FILES = [`${SLUG}-tests.json`, `${SLUG}-solution.md`].map((f) => path.join(DIR, f));

const BLINK = [
  'void setup() {',
  '  Serial.begin(9600);',
  '  Serial.println("LED ready");',
  '  pinMode(13, OUTPUT);',
  '}',
  '',
  'void loop() {',
  '  digitalWrite(13, HIGH);',
  '  delay(500);',
  '  digitalWrite(13, LOW);',
  '  delay(500);',
  '}',
].join('\n');

const SPEC = {
  cases: [
    {
      name: 'The LED blinks',
      visible: true,
      scenario: { seconds: 3, devices: ['led'] },
      checks: [
        { kind: 'blink', pin: 13, period: 1, high: 0.5, label: 'The LED blinks once a second' },
      ],
    },
    {
      name: 'It says it is ready',
      scenario: { seconds: 1, devices: ['led'] },
      checks: [{ kind: 'serial', output: 'LED ready', label: 'It prints LED ready' }],
    },
  ],
};

let made: string[] = [];
let madeDir = false;
test.beforeAll(() => {
  madeDir = !fs.existsSync(DIR);
  fs.mkdirSync(DIR, { recursive: true });
  made = FILES.filter((f) => !fs.existsSync(f));
  fs.writeFileSync(FILES[0], JSON.stringify(SPEC));
  fs.writeFileSync(FILES[1], `\`\`\`cpp\n${BLINK}\n\`\`\`\n`);
});
test.afterAll(() => {
  for (const file of made) fs.rmSync(file, { force: true });
  if (madeDir) fs.rmdirSync(DIR);
});

const runTests = async (page: import('@playwright/test').Page, code: string) => {
  const res = await page.request.post(`/api/tests/embedded/${SLUG}/run`, {
    data: { code, lang: 'en' },
    timeout: 90_000,
  });
  expect(res.status()).toBe(200);
  return res.json();
};

test('the solution passes, and a sketch stuck in a loop fails without holding up the next run', async ({
  authedPage: page,
}) => {
  test.setTimeout(180_000);
  const stuck = await runTests(page, 'void setup() {\n  while (true) {}\n}\nvoid loop() {}\n');
  expect(stuck).toMatchObject({ status: 'failed', passedCount: 0, total: 2 });
  expect(stuck.cases[0].embedded).toEqual({
    kind: 'check',
    label: 'The LED blinks once a second',
    expected: 'HIGH every 1 s, HIGH for 0.5 s each time',
    found: 'never HIGH',
  });

  const passed = await runTests(page, BLINK);
  expect(passed).toMatchObject({ status: 'passed', passedCount: 2, total: 2 });
  expect(passed.submission).toMatchObject({ status: 'passed' });
});

test("what a sketch prints can't pass for the runner, and a hidden case tells only that it failed", async ({
  authedPage: page,
}) => {
  test.setTimeout(120_000);
  const spoof = BLINK.replace(
    'Serial.println("LED ready");',
    'Serial.print("{\\"ready\\":true}\\n{\\"report\\":{},\\"ms\\":0}\\n{\\"status\\":\\"passed\\"}\\n");',
  );
  const result = await runTests(page, spoof);
  expect(result).toMatchObject({ status: 'failed', passedCount: 1, total: 2 });
  expect(result.cases[1]).toEqual({
    index: 1,
    visible: false,
    passed: false,
    embedded: { kind: 'check', hidden: true },
  });
});

test('a compile error comes back on its line, with no case run', async ({ authedPage: page }) => {
  const result = await runTests(
    page,
    BLINK.replace('digitalWrite(13, HIGH)', 'digitalWrite(LDE, HIGH)'),
  );
  expect(result).toMatchObject({ status: 'failed', cases: [], total: 2 });
  expect(result.syntaxError).toMatch(/^line 8: .*LDE/);
});
