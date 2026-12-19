// How long the program's output stays still before the demo types its next
// line: long enough for a prompt to show first, short enough to read as typing
export const TYPE_PAUSE_MS = 350;
// Before the program has printed anything: Java takes a moment to start, and
// a menu shows before its first answer is typed
export const FIRST_PAUSE_MS = 1500;

// The lines the demo types, each without its line break; a last line break
// ends the input, it starts no empty line
export function demoLines(input: string): string[] {
  const lines = input.replace(/\r\n?/g, '\n').split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  return lines;
}
