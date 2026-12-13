// For a pull request's preview only (.github/workflows/pr-preview.yml): what
// each web lesson starts from, written ahead into dist/preview/web-start/, since
// a preview has no server to answer GET /api/lessons/:course/:slug/start. It is
// the course's version a guest gets there (apps/api/src/services/web-start.service.ts):
// the site of the lesson it carries on from with the files it adds. That reads
// the reference sites, which production keeps on the server; the repo is
// public, so a preview showing them gives nothing away.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { WEB_COURSE_KEYS } from '@cyberstars/shared/constants';
import { parseWebFiles, startWebSite } from '@cyberstars/shared/webFiles';
import { carriedFrom, lessons } from '../../../packages/content/curriculum';
import { courseDir } from '../../../packages/content/paths';

const out = path.join(import.meta.dirname, '../dist/preview/web-start');

// As the server reads it: the Romanian file when there is one, else the
// English, else nothing (a lesson that only carries the site on adds no files)
function readLocalized(dir: string, name: string, lang: 'en' | 'ro'): string {
  const ro = path.join(dir, 'ro', name);
  if (lang === 'ro' && existsSync(ro)) return readFileSync(ro, 'utf8');
  const en = path.join(dir, name);
  return existsSync(en) ? readFileSync(en, 'utf8') : '';
}

let written = 0;
for (const lesson of lessons.filter((l) => WEB_COURSE_KEYS.includes(l.courseKey))) {
  const dir = courseDir(lesson.courseKey);
  for (const lang of ['en', 'ro'] as const) {
    const own = readLocalized(dir, `${lesson.slug}-code.md`, lang);
    const from = carriedFrom(lesson.courseKey, lesson.slug);
    const course = from
      ? (startWebSite(
          parseWebFiles(readLocalized(dir, `${from}-solution.md`, lang)),
          parseWebFiles(own),
        ) ?? own)
      : own;
    const folder = path.join(out, lesson.courseKey, lang);
    mkdirSync(folder, { recursive: true });
    writeFileSync(path.join(folder, `${lesson.slug}.json`), JSON.stringify({ course }));
    written++;
  }
}
console.log(`preview: ${written} web lesson starts`);
