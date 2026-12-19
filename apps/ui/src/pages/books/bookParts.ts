import type { BookChapter } from '@cyberstars/shared/books';

// The chapters in order, those of one part together under its name
export function partsOf(chapters: readonly BookChapter[]) {
  const parts: { part?: string; chapters: BookChapter[] }[] = [];
  for (const chapter of chapters) {
    const last = parts[parts.length - 1];
    if (last && last.part === chapter.part) last.chapters.push(chapter);
    else parts.push({ part: chapter.part, chapters: [chapter] });
  }
  return parts;
}
