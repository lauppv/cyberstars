// A piece of a solution: words, or a fenced block of code with its language
// and, after it, the name of the file it is (`bash tools/peek.sh`)
type SolutionPart = { text: string } | { code: string; lang: string; name: string };

const FENCE_OPEN = /^```(.*)$/;
const FENCE_CLOSE = /^```\s*$/;

export function solutionParts(solution: string): SolutionPart[] {
  const parts: SolutionPart[] = [];
  const lines = solution.split('\n');
  let text: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const open = FENCE_OPEN.exec(lines[i]);
    if (!open) {
      text.push(lines[i]);
      continue;
    }
    if (text.join('').trim()) parts.push({ text: text.join('\n') });
    text = [];
    const [lang = '', name = ''] = open[1].trim().split(/\s+/);
    const code: string[] = [];
    for (i++; i < lines.length && !FENCE_CLOSE.test(lines[i]); i++) code.push(lines[i]);
    parts.push({ code: code.join('\n'), lang: lang.toLowerCase(), name });
  }
  if (text.join('').trim()) parts.push({ text: text.join('\n') });
  return parts;
}
