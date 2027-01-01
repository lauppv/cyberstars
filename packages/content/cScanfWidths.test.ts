import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { courseDir } from './paths.js';

describe('the C lessons', () => {
  it('never read a word with scanf without the width that keeps it inside its array', () => {
    const dir = courseDir('c');
    const files = fs
      .readdirSync(dir, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.md'));
    expect(files).toContain('input.md');
    const unbounded = files.flatMap((file) =>
      fs
        .readFileSync(path.join(dir, file), 'utf8')
        .split('\n')
        .filter((line) => /scanf\([^"]*"[^"]*%s/.test(line))
        .map((line) => `${file}: ${line.trim()}`),
    );
    expect(unbounded).toEqual([]);
  });
});
