import { describe, it, expect } from 'vitest';
import { FIX_LINES_MAX, changedLines } from './fix-lesson.js';

const STARTER = [
  '#define LED 13',
  '',
  'void setup() {',
  '}',
  '',
  'void loop() {',
  '  digitalWrite(LED, HIGH);',
  '  delay(500);',
  '  digitalWrite(LED, LOW);',
  '  delay(500);',
  '}',
].join('\n');

describe('changedLines', () => {
  it('counts nothing for the same program', () => {
    expect(changedLines(STARTER, STARTER)).toBe(0);
  });

  it('passes over indentation and blank lines', () => {
    const reflowed = STARTER.replace(/^ {2}/gm, '\t').replace(/\n\n/g, '\n');
    expect(changedLines(STARTER, reflowed)).toBe(0);
  });

  it('counts a line added once', () => {
    expect(changedLines(STARTER, STARTER.replace('{\n}', '{\n  pinMode(LED, OUTPUT);\n}'))).toBe(1);
  });

  it('counts a line edited once', () => {
    expect(changedLines(STARTER, STARTER.replace('delay(500);', 'delay(250);'))).toBe(1);
  });

  it('counts a line taken away once', () => {
    expect(changedLines(STARTER, STARTER.replace('  delay(500);\n', ''))).toBe(1);
  });

  it('counts a rewrite as every line it changed', () => {
    const rewritten = [
      'const int led = 13;',
      'void setup() { pinMode(led, OUTPUT); }',
      'void loop() {',
      '  digitalWrite(led, !digitalRead(led));',
      '  delay(500);',
      '}',
    ].join('\n');
    expect(changedLines(STARTER, rewritten)).toBeGreaterThan(FIX_LINES_MAX);
  });
});
