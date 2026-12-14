import { test, expect } from '../fixtures/test.js';

// The Embedded Programming course's builds (#750), in the real
// cyberstars-embedded-sandbox image: a sketch becomes a hex file for the
// emulated chip, and a mistake comes back on the student's own line.

const build = (page: import('@playwright/test').Page, code: string) =>
  page.request.post('/api/embedded/build', { data: { code } });

test('a sketch with a helper below loop builds into a hex file', async ({ authedPage: page }) => {
  const res = await build(
    page,
    [
      'void setup() {',
      '  pinMode(13, OUTPUT);',
      '}',
      '',
      'void loop() {',
      '  blink(200);',
      '}',
      '',
      'void blink(int ms) {',
      '  digitalWrite(13, HIGH);',
      '  delay(ms);',
      '  digitalWrite(13, LOW);',
      '  delay(ms);',
      '}',
    ].join('\n'),
  );
  expect(res.status()).toBe(200);
  const body = (await res.json()) as { hex?: string };
  expect(body.hex).toMatch(/^:10000000/);
  expect(body.hex).toMatch(/:00000001FF\s*$/);
});

test("a mistake on line 7 is named on line 7, and an #include of the server's files shows none of them", async ({
  authedPage: page,
}) => {
  const mistake = await build(
    page,
    [
      '#define LED 13',
      '',
      'void setup() {',
      '  pinMode(LED, OUTPUT);',
      '}',
      'void loop() {',
      '  digitalWrite(LDE, HIGH);',
      '}',
    ].join('\n'),
  );
  expect(mistake.status()).toBe(200);
  const { errors } = (await mistake.json()) as { errors: { line?: number; message: string }[] };
  expect(errors[0]).toMatchObject({ line: 7, message: expect.stringContaining('LDE') });

  const include = await build(page, '#include "/etc/passwd"\nvoid setup() {}\nvoid loop() {}\n');
  const text = await include.text();
  expect(text).toContain('The file included here does not compile');
  expect(text).not.toMatch(/root|passwd|\/usr\//);
});
