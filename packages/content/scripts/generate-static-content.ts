// Build-time generator for the static lesson content the client fetches directly
// (no API/DB round-trip). Mirrors the almanac approach: emit plain files under
// the app's static files folder that the server (prod) and Vite's publicDir (dev)
// serve as-is.
//
//   <public>/curriculum.json      : same shape/order as the old GET /api/curriculum
//   <public>/lessons/<courseKey>/ : lesson bodies (<slug>.md) and starter code
//                                   (<slug>-code.md), copied from the source tree
//                                   (solutions and hidden parts are not: they
//                                   stay server-side);
//                                   a multi-language course has one folder per
//                                   language, <courseKey>/<language>/, each with
//                                   the course's visuals put into its lessons
//                                   (see visuals.ts); a web course also
//                                   gets its images, <courseKey>/assets/
//   <public>/projects/<language>/ : each project's steps (<slug>.md) and a
//                                   code project's demo guide (<slug>-demo.md),
//                                   copied from packages/content/projects/,
//                                   and its Romanian ones in ro/
//   <public>/books/<book>/       : each book's chapters, pictures and
//                                   LICENSE.md, once books.ts finds no
//                                   problem with it (see packages/shared/books.ts)
//   <public>/books/index.json    : every book's book.json, with its name
//
// The app names its static files folder; the UI runs it before dev and build:
//
//   tsx packages/content/scripts/generate-static-content.ts apps/ui/public
//
// The output is generated, not committed.
import fs from 'fs';
import path from 'path';
import {
  CODE_LANGUAGES,
  EMBEDDED_COURSE_KEYS,
  WEB_COURSE_KEYS,
  isMultiLanguage,
} from '@cyberstars/shared/constants';
import { isAssetPath } from '@cyberstars/shared/webFiles';
import { courseParts, courses, lessons } from '../curriculum.js';
import { lessonTitlesRo, partTitlesRo } from '../curriculum-ro.js';
import { BOOKS_DIR, courseDir, PROJECTS_DIR } from '../paths.js';
import { readEmbeddedSetup } from '../embeddedSetups.js';
import { checkBooks, courseLessons } from '../books.js';
import { PROJECTS } from '@cyberstars/shared/projects';
import type { BookIndex } from '@cyberstars/shared/books';
import { visualFiller } from '../visuals.js';

const [outDir] = process.argv.slice(2);
if (!outDir) {
  console.error('Usage: generate-static-content.ts <public dir>');
  process.exit(1);
}
const PUBLIC_DIR = path.resolve(outDir);
const LESSONS_OUT = path.join(PUBLIC_DIR, 'lessons');

// A multi-language course teaches every lesson in each language, so the
// build stops on a lesson missing one, or missing the starter, tests,
// solution or hidden part its Python twin has (`hasTests` and `hasSolution`
// are read from Python).
const missing: string[] = [];
for (const lesson of lessons.filter((l) => isMultiLanguage(l.courseKey))) {
  const has = (language: string, suffix: string) =>
    fs.existsSync(path.join(courseDir(lesson.courseKey, language), `${lesson.slug}${suffix}`));
  for (const language of CODE_LANGUAGES) {
    for (const suffix of ['.md', '-code.md', '-tests.json', '-solution.md', '-harness.md']) {
      if ((suffix === '.md' || has('python', suffix)) && !has(language, suffix)) {
        missing.push(`${lesson.courseKey}/${language}/${lesson.slug}${suffix}`);
      }
    }
  }
}
if (missing.length) {
  console.error(`A multi-language lesson is missing a language:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}

// curriculum.json: courses by sortOrder, lessons by sortOrder within a course,
// identical to what curriculum.repository + lesson.service used to return.
const curriculum = [...courses]
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map((course) => ({
    key: course.key,
    title: course.title,
    description: course.description,
    lessons: lessons
      .filter((lesson) => lesson.courseKey === course.key)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((lesson) => ({
        slug: lesson.slug,
        title: lesson.title,
        ...(lessonTitlesRo[course.key]?.[lesson.slug]
          ? { titleRo: lessonTitlesRo[course.key][lesson.slug] }
          : {}),
        sortOrder: lesson.sortOrder,
        // Lessons with a <slug>-tests.json are validated by the server judge;
        // the client uses this flag to show the Run Tests button.
        ...(fs.existsSync(path.join(courseDir(course.key), `${lesson.slug}-tests.json`))
          ? { hasTests: true }
          : {}),
        // Solutions are served only through POST /api/usage/solution (signed-in,
        // metered), so the client learns whether one exists from this flag.
        ...(fs.existsSync(path.join(courseDir(course.key), `${lesson.slug}-solution.md`))
          ? { hasSolution: true }
          : {}),
      })),
    // A long course's parts, each with its Romanian name beside the English one
    ...(courseParts[course.key]
      ? {
          parts: courseParts[course.key].map((part) => ({
            key: part.key,
            title: part.title,
            ...(partTitlesRo[course.key]?.[part.key]
              ? { titleRo: partTitlesRo[course.key][part.key] }
              : {}),
            lessons: part.lessons,
          })),
        }
      : {}),
  }));

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.writeFileSync(
  path.join(PUBLIC_DIR, 'curriculum.json'),
  JSON.stringify(curriculum, null, 2) + '\n',
);

// Translation subfolders that sit alongside the English source (e.g.
// lessons/python/ro/) and are mirrored into public/lessons/<key>/<lang>/.
const LOCALE_DIRS = ['ro'];

// Copy every *.md from srcDir into destDir. Only *.md is exposed: linux
// -setup.json files stay server-side (the terminal sandbox reads them on session
// create; an embedded lesson's is copied below, for its Run), and locale subdirectories are handled separately below. -solution.md
// stays server-side too: guests must not read solutions, and signed-in students
// get them through the metered reveal endpoint. So does -harness.md, the part
// of a challenge's program the student doesn't see, which only the server runs.
// Lessons whose visuals couldn't be put in; the build stops on them once every file is through
const broken: string[] = [];

// `fill` rewrites a file's text on the way, as a multi-language course does to put its visuals in.
function copyMarkdown(srcDir: string, destDir: string, fill?: (text: string) => string): number {
  if (!fs.existsSync(srcDir)) return 0;
  fs.mkdirSync(destDir, { recursive: true });
  let n = 0;
  for (const file of fs.readdirSync(srcDir)) {
    if (!file.endsWith('.md')) continue; // skips locale subdirs (they're not *.md)
    if (file.endsWith('-solution.md') || file.endsWith('-harness.md')) continue;
    const src = path.join(srcDir, file);
    if (fill) {
      try {
        fs.writeFileSync(path.join(destDir, file), fill(fs.readFileSync(src, 'utf8')));
      } catch (err) {
        broken.push(
          `${path.relative(path.dirname(import.meta.dirname), src)}: ${(err as Error).message}`,
        );
      }
    } else {
      fs.copyFileSync(src, path.join(destDir, file));
    }
    n++;
  }
  return n;
}

// A web course's images, videos and sounds, which its lessons' sites show
// read-only: every one under its assets/ folder, at the same path
function copyAssets(srcDir: string, destDir: string): number {
  if (!fs.existsSync(srcDir)) return 0;
  let n = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      n += copyAssets(src, dest);
    } else if (isAssetPath(entry.name)) {
      fs.mkdirSync(destDir, { recursive: true });
      fs.copyFileSync(src, dest);
      n++;
    }
  }
  return n;
}

fs.rmSync(LESSONS_OUT, { recursive: true, force: true });
let copied = 0;
let assets = 0;
let setups = 0;
for (const course of curriculum) {
  const folders = isMultiLanguage(course.key)
    ? CODE_LANGUAGES.map((language) => ({
        src: courseDir(course.key, language),
        dest: path.join(LESSONS_OUT, course.key, language),
        language,
      }))
    : [{ src: courseDir(course.key), dest: path.join(LESSONS_OUT, course.key), language: null }];
  for (const { src, dest, language } of folders) {
    copied += copyMarkdown(src, dest, language ? visualFiller(course.key, language) : undefined);
    for (const locale of LOCALE_DIRS) {
      copied += copyMarkdown(
        path.join(src, locale),
        path.join(dest, locale),
        language ? visualFiller(course.key, language, locale) : undefined,
      );
    }
  }
  // An embedded lesson's world, which its Run plays in the browser; a broken
  // or missing one stops the build
  if ((EMBEDDED_COURSE_KEYS as readonly string[]).includes(course.key)) {
    for (const { slug } of course.lessons) {
      const setup = readEmbeddedSetup(course.key, slug);
      if ('error' in setup) {
        broken.push(`lessons/${course.key}/${slug}-setup.json: ${setup.error}`);
        continue;
      }
      fs.writeFileSync(
        path.join(LESSONS_OUT, course.key, `${slug}-setup.json`),
        JSON.stringify(setup.scenario) + '\n',
      );
      setups++;
    }
  }
  if (WEB_COURSE_KEYS.includes(course.key)) {
    assets += copyAssets(
      path.join(courseDir(course.key), 'assets'),
      path.join(LESSONS_OUT, course.key, 'assets'),
    );
  }
}
// Every project of the catalog needs its steps, and nothing else is published
const PROJECTS_OUT = path.join(PUBLIC_DIR, 'projects');
fs.rmSync(PROJECTS_OUT, { recursive: true, force: true });
let projectFiles = 0;
for (const project of PROJECTS) {
  const file = `${project.slug}.md`;
  const src = path.join(PROJECTS_DIR, project.language, file);
  if (!fs.existsSync(src)) {
    broken.push(`projects/${project.language}/${file}: missing`);
    continue;
  }
  fs.mkdirSync(path.join(PROJECTS_OUT, project.language), { recursive: true });
  fs.copyFileSync(src, path.join(PROJECTS_OUT, project.language, file));
  projectFiles++;
  // Its Romanian text, when it has one, in ro/ beside it like a lesson's
  const roSrc = path.join(PROJECTS_DIR, project.language, 'ro', file);
  if (fs.existsSync(roSrc)) {
    fs.mkdirSync(path.join(PROJECTS_OUT, project.language, 'ro'), { recursive: true });
    fs.copyFileSync(roSrc, path.join(PROJECTS_OUT, project.language, 'ro', file));
    projectFiles++;
  }
  // A code project's demo guide, what to try in the finished program, in both
  // languages; a Linux project has no demo
  if (project.language === 'linux') continue;
  for (const dir of ['', 'ro']) {
    const guide = `${project.slug}-demo.md`;
    const guideSrc = path.join(PROJECTS_DIR, project.language, dir, guide);
    if (!fs.existsSync(guideSrc)) {
      broken.push(`projects/${project.language}/${dir ? `${dir}/` : ''}${guide}: missing`);
      continue;
    }
    fs.copyFileSync(guideSrc, path.join(PROJECTS_OUT, project.language, dir, guide));
    projectFiles++;
  }
}

// Every book, only once none has a problem: a lesson links to one book only,
// so one book's problem can be another's
const BOOKS_OUT = path.join(PUBLIC_DIR, 'books');
fs.rmSync(BOOKS_OUT, { recursive: true, force: true });
const shelf = checkBooks(BOOKS_DIR, courseLessons(courses, lessons));
broken.push(...shelf.errors);
let bookFiles = 0;
if (!shelf.errors.length) {
  fs.mkdirSync(BOOKS_OUT, { recursive: true });
  for (const { name, dir, files } of shelf.books) {
    for (const file of files.filter((file) => file !== 'book.json')) {
      fs.mkdirSync(path.dirname(path.join(BOOKS_OUT, name, file)), { recursive: true });
      fs.copyFileSync(path.join(dir, file), path.join(BOOKS_OUT, name, file));
      bookFiles++;
    }
  }
  const index: BookIndex = shelf.books.map(({ name, book }) => ({ name, ...book }));
  fs.writeFileSync(path.join(BOOKS_OUT, 'index.json'), JSON.stringify(index, null, 2) + '\n');
}

if (broken.length) {
  console.error(`A lesson, project or book can't be published:\n  ${broken.join('\n  ')}`);
  process.exit(1);
}

console.log(
  `Generated public/curriculum.json (${curriculum.length} courses) and copied ${copied} markdown files, ${setups} embedded setups and ${assets} images to public/lessons/ and ${projectFiles} to public/projects/, and ${shelf.books.length} books (${bookFiles} files) to public/books/.`,
);
