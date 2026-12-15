// A "fix it" lesson of the Embedded Programming course (#757) is about one
// bug: its starter is the whole program with the bug, and its solution is
// that program fixed. check-tests holds the solution to a few changed lines,
// so the lesson can't drift into a rewrite.

/** The most lines a "fix it" lesson's solution may change in its starter */
export const FIX_LINES_MAX = 3;

// A line as the student reads it: its indentation and trailing spaces, and
// blank lines, don't count
const linesOf = (code: string) =>
  code
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '');

/**
 * How many lines `after` changes in `before`: a line edited counts once, as
 * a line added or one taken away does (the larger of the two counts, past
 * their longest common run of lines)
 */
export function changedLines(before: string, after: string): number {
  const a = linesOf(before);
  const b = linesOf(after);
  // Longest common subsequence, one row at a time
  let prev = new Array<number>(b.length + 1).fill(0);
  for (const line of a) {
    const row = new Array<number>(b.length + 1).fill(0);
    for (let j = 0; j < b.length; j++) {
      row[j + 1] = line === b[j] ? prev[j] + 1 : Math.max(prev[j + 1], row[j]);
    }
    prev = row;
  }
  const common = prev[b.length];
  return Math.max(a.length - common, b.length - common);
}
