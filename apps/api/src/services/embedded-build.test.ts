import { describe, it, expect } from 'vitest';
import { parseBuildErrors, prepareSketch } from './embedded-build.js';

// The line of `source` the compiler counts as `line` of the sketch, by
// following the #line directives as gcc does
function sketchLineOf(source: string, text: string): number {
  let line = 0;
  for (const row of source.split('\n')) {
    const directive = /^#line (\d+) "sketch\.ino"$/.exec(row);
    if (directive) {
      line = Number(directive[1]);
      continue;
    }
    if (row === text) return line;
    line++;
  }
  throw new Error(`no line ${text}`);
}

describe('prepareSketch', () => {
  it('adds the include and a prototype of every function above the first one', async () => {
    const code = [
      '#define LED 13',
      '',
      'void setup() {',
      '  pinMode(LED, OUTPUT);',
      '}',
      '',
      'void loop() {',
      '  blink(500);',
      '}',
      '',
      'static unsigned long blink(int ms) {',
      '  return ms;',
      '}',
    ].join('\n');
    const source = await prepareSketch(code);
    const rows = source.split('\n');
    expect(rows[0]).toBe('#include <Arduino.h>');
    expect(rows).toContain('static unsigned long blink(int ms);');
    expect(rows).toContain('void setup();');
    // Below the #define, which a prototype may need, and above setup
    expect(rows.indexOf('void setup();')).toBeGreaterThan(rows.indexOf('#define LED 13'));
    expect(rows.indexOf('static unsigned long blink(int ms);')).toBeLessThan(
      rows.indexOf('void setup() {'),
    );
  });

  it("keeps the compiler's line numbers those of the student's text", async () => {
    const code = [
      '#define LED 13',
      'void setup() {',
      '  pinMode(LED, OUTPUT)',
      '}',
      'void loop() { helper(); }',
      'void helper() {}',
    ].join('\n');
    const source = await prepareSketch(code);
    expect(sketchLineOf(source, '  pinMode(LED, OUTPUT)')).toBe(3);
    expect(sketchLineOf(source, 'void helper() {}')).toBe(6);
    // A prototype counts as the line of the function it came from
    expect(sketchLineOf(source, 'void helper();')).toBe(6);
  });

  it('keeps a comment between parameters to its own line', async () => {
    const code = ['int add(int a, // first', '        int b) { return a + b; }'].join('\n');
    const source = await prepareSketch(code);
    expect(source).toContain('int add(int a, // first\n        int b);');
  });

  it('gives no prototype to a function the C grammar cannot read', async () => {
    const source = await prepareSketch('void bump(int &x) { x++; }\nvoid setup() {}\n');
    expect(source).not.toContain('bump(int &x);');
    expect(source).toContain('void setup();');
  });

  it('gives none to the C++ that C reads as a function, and puts them below it', async () => {
    const code = [
      'namespace pins { const int LED = 13; }',
      'class Motor { public: void go(); };',
      'class Fast : public Motor {};',
      'struct Slow : Motor {};',
      'void Motor::go() {}',
      'void drive(Motor m) { m.go(); }',
      'void setup() {}',
    ].join('\n');
    const rows = (await prepareSketch(code)).split('\n');
    for (const bad of ['namespace pins;', 'class Fast : public Motor;', 'struct Slow : Motor;'])
      expect(rows).not.toContain(bad);
    expect(rows.some((row) => row.includes('::') && row.endsWith(';'))).toBe(false);
    // Below the class a prototype names
    expect(rows.indexOf('void drive(Motor m);')).toBeGreaterThan(
      rows.indexOf('class Motor { public: void go(); };'),
    );
    expect(rows).toContain('void setup();');
  });

  it('leaves a sketch without functions as it is, under the include', async () => {
    const code = 'int x = 1;';
    expect(await prepareSketch(code)).toBe(`#include <Arduino.h>\n#line 1 "sketch.ino"\n${code}`);
  });
});

describe('parseBuildErrors', () => {
  it("gives each compiler error on the student's line and column", () => {
    const stderr = [
      "sketch.ino: In function 'void setup()':",
      "sketch.ino:7:1: error: expected ';' before '}' token",
      "sketch.ino:9:3: warning: unused variable 'x'",
    ].join('\n');
    expect(parseBuildErrors(stderr)).toEqual([
      { line: 7, column: 1, message: "expected ';' before '}' token" },
    ]);
  });

  it('never quotes a file the sketch included', () => {
    const stderr = [
      'In file included from sketch.ino:1:0:',
      "/etc/passwd:1:5: error: found ':' in nested-name-specifier, expected '::'",
      "/etc/passwd:1:1: error: 'root' does not name a type",
    ].join('\n');
    const errors = parseBuildErrors(stderr);
    expect(errors).toEqual([{ line: 1, message: 'The file included here does not compile' }]);
    expect(JSON.stringify(errors)).not.toMatch(/root|passwd/);
  });

  it("puts a header's error on the sketch line that used its macro or template", () => {
    // What avr-gcc 5.4 says for `Serial.print(F(name))` with `name` a char*
    const header = '/usr/share/arduino/hardware/arduino/avr/cores/arduino/WString.h';
    const stderr = [
      'In file included from /usr/share/arduino/hardware/arduino/avr/cores/arduino/Arduino.h:28:0,',
      '                 from sketch.cpp:1:',
      "sketch.ino: In function 'void setup()':",
      `${header}:38:74: error: initializer fails to determine size of '__c'`,
      "sketch.ino:5:16: note: in expansion of macro 'F'",
      `${header}:38:74: error: array must be initialized with a brace-enclosed initializer`,
      "sketch.ino:5:16: note: in expansion of macro 'F'",
      'sketch.ino:3:28:   required from here',
    ].join('\n');
    expect(parseBuildErrors(stderr)).toEqual([
      { line: 5, column: 16, message: 'This line does not compile' },
    ]);
  });

  it("forgets an earlier include's line when a new chain starts", () => {
    const stderr = [
      'In file included from sketch.ino:1:0:',
      "/usr/share/arduino/EEPROM.h:130:31: note:   initializing argument 2 of 'get'",
      'In file included from sketch.cpp:1:0:',
      '/usr/share/arduino/Arduino.h:92:22: error: something inside',
    ].join('\n');
    expect(parseBuildErrors(stderr)).toEqual([
      { message: 'A file the sketch includes does not compile' },
    ]);
  });

  it('goes back to the sketch line an include came through', () => {
    const stderr = [
      'In file included from /usr/share/arduino/x.h:2:0,',
      '                 from sketch.ino:4:',
      '/usr/share/arduino/y.h:9:1: error: something inside',
      "sketch.ino:8:2: error: 'z' was not declared in this scope",
    ].join('\n');
    expect(parseBuildErrors(stderr)).toEqual([
      { line: 4, message: 'The file included here does not compile' },
      { line: 8, column: 2, message: "'z' was not declared in this scope" },
    ]);
  });

  it('says a missing setup or loop, and a function never defined, in words', () => {
    const stderr = [
      "/opt/embedded/core.a(main.cpp.o): In function `main':",
      "main.cpp:(.text.startup.main+0xc): undefined reference to `setup'",
      "sketch.o: In function `loop':",
      "sketch.ino:(.text.loop+0x2): undefined reference to `turn(int)'",
      'collect2: error: ld returned 1 exit status',
    ].join('\n');
    expect(parseBuildErrors(stderr)).toEqual([
      { message: 'The sketch needs a setup() function' },
      { message: 'turn is used but never defined' },
    ]);
  });

  it('says a program too big for the chip in words', () => {
    expect(parseBuildErrors('SIZE 33000 900\n')).toEqual([
      { message: 'The program is 33000 bytes, and the chip holds 32256' },
    ]);
    expect(parseBuildErrors('SIZE 2000 2600\n')).toEqual([
      { message: 'The variables take 2600 bytes of memory, and the chip has 2048' },
    ]);
    const linker =
      "/usr/lib/gcc/avr/5.4.0/../../../avr/bin/ld: address 0x800d70 of sketch.elf section `.bss' is not within region `data'";
    expect(parseBuildErrors(`${linker}\n${linker}\n`)).toEqual([
      { message: 'The variables take more memory than the chip has (2048 bytes)' },
    ]);
  });

  it('still answers something when nothing could be read', () => {
    expect(parseBuildErrors('')).toEqual([{ message: 'The sketch did not build' }]);
  });
});
