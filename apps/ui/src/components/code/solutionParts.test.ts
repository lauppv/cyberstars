import { describe, it, expect } from 'vitest';
import { solutionParts } from './solutionParts';

describe('solutionParts', () => {
  it('splits a solution into its blocks, each with its language and file name', () => {
    const solution = [
      '```bash',
      'touch tools/peek.sh',
      '```',
      '',
      '```bash tools/peek.sh',
      'head -n 1 "$log"',
      '```',
      '',
      '```',
      'plain',
      '```',
      '',
    ].join('\n');
    expect(solutionParts(solution)).toEqual([
      { code: 'touch tools/peek.sh', lang: 'bash', name: '' },
      { code: 'head -n 1 "$log"', lang: 'bash', name: 'tools/peek.sh' },
      { code: 'plain', lang: '', name: '' },
    ]);
  });

  it('keeps words between the blocks and the code as written', () => {
    expect(solutionParts('Read it twice.\n\n```Py\n\ndef f():\n    return 1\n```')).toEqual([
      { text: 'Read it twice.\n' },
      { code: '\ndef f():\n    return 1', lang: 'py', name: '' },
    ]);
  });

  it('runs a block left open to the end', () => {
    expect(solutionParts('```c\nint x;\n')).toEqual([{ code: 'int x;\n', lang: 'c', name: '' }]);
  });
});
