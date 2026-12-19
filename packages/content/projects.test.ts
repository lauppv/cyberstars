import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { PROJECTS, findProject, splitProjectText } from '@cyberstars/shared/projects';
import { PROJECTS_RO, localizeProject } from '@cyberstars/shared/projects-ro';
import { PROJECTS_DIR } from './paths.js';

describe('splitProjectText', () => {
  it('splits the intro from each step’s section', () => {
    expect(splitProjectText('Intro\n\nmore\n\n## One\n\nFirst\n\n## Two\nSecond\n')).toEqual({
      intro: 'Intro\n\nmore',
      steps: [
        { title: 'One', body: 'First' },
        { title: 'Two', body: 'Second' },
      ],
    });
  });

  it('keeps a smaller heading inside its step, and a heading with no body', () => {
    expect(splitProjectText('## One\n### Detail\ntext\n## Two')).toEqual({
      intro: '',
      steps: [
        { title: 'One', body: '### Detail\ntext' },
        { title: 'Two', body: '' },
      ],
    });
  });

  it('leaves a `## ` line inside a code block in its step', () => {
    const text = '## One\n```bash\n## a shell comment\nls\n```\n~~~\n## another\n~~~\n## Two\nx';
    expect(splitProjectText(text)).toEqual({
      intro: '',
      steps: [
        { title: 'One', body: '```bash\n## a shell comment\nls\n```\n~~~\n## another\n~~~' },
        { title: 'Two', body: 'x' },
      ],
    });
  });
});

describe('findProject', () => {
  it('finds a project by its language and slug only', () => {
    expect(findProject('python', 'library-desk')?.title).toBe('Library Desk');
    expect(findProject('java', 'library-desk')).toBeUndefined();
  });
});

// The catalog and the texts are written apart, so a step without its section,
// or a section in the wrong place, would show the wrong text by a box
describe.each(PROJECTS.map((p) => [`${p.language}/${p.slug}`, p] as const))('%s', (_, project) => {
  const file = path.join(PROJECTS_DIR, project.language, `${project.slug}.md`);

  it('has its text, with an intro and a section per step, in order', () => {
    const { intro, steps } = splitProjectText(fs.readFileSync(file, 'utf8'));
    expect(intro).not.toBe('');
    expect(steps.map((s) => s.title)).toEqual(project.steps.map((s) => s.title));
    for (const step of steps) expect(step.body, step.title).not.toBe('');
  });

  // The terminal writes each file with a docker exec of its own, so a project
  // keeps to a handful, in the folder it starts in
  it.runIf(project.language === 'linux')('starts its terminal with its own files', () => {
    const setup = JSON.parse(
      fs.readFileSync(path.join(PROJECTS_DIR, 'linux', `${project.slug}-setup.json`), 'utf8'),
    );
    expect(setup.cwd).toMatch(/^\/home\/student(\/|$)/);
    expect(setup.files.length).toBeGreaterThan(0);
    expect(setup.files.length).toBeLessThanOrEqual(20);
    for (const file of setup.files) {
      expect(file.path).toMatch(/^[\w.-]+(\/[\w.-]+)*$/);
      expect(typeof file.content).toBe('string');
    }
  });

  // Only passing the judge finishes a project, so every project needs its
  // tests, and a code project the reference program its tests compare against
  it('has its tests, and a code project its reference solution', () => {
    const tests = JSON.parse(
      fs.readFileSync(
        path.join(PROJECTS_DIR, project.language, `${project.slug}-tests.json`),
        'utf8',
      ),
    );
    if (project.language === 'linux') {
      expect(tests.checks.length).toBeGreaterThan(0);
      for (const check of tests.checks) expect(check.expected).not.toBe('AUTO');
      // A project keeps its commands between visits but not what they
      // printed, so a `printed` check would fail after a reload; a `script`
      // check is for lessons only, for now (#711)
      const kinds = tests.checks.map((c: { kind: string }) => c.kind);
      expect(kinds).not.toContain('printed');
      expect(kinds).not.toContain('script');
    } else {
      expect(tests.cases.length).toBeGreaterThanOrEqual(3);
      for (const testCase of tests.cases) expect(typeof testCase.stdin).toBe('string');
      expect(tests.cases.filter((c: { visible?: boolean }) => c.visible).length).toBeGreaterThan(0);
      const solution = fs.readFileSync(
        path.join(PROJECTS_DIR, project.language, `${project.slug}-solution.md`),
        'utf8',
      );
      expect(solution).toMatch(/^```(python|c|java)\n[\s\S]+\n```\n$/);
    }
  });

  // Every project is in Romanian too, all of it in ro/: its title, summary and
  // steps in the catalog, its text with a section per step, its tests and its
  // reference program or starting files, the code and what it reads or prints
  // without diacritics
  const roDir = path.join(PROJECTS_DIR, project.language, 'ro');
  it('has its Romanian twin', () => {
    const ro = PROJECTS_RO[`${project.language}/${project.slug}`];
    expect(ro, 'its words in projects-ro.ts').toBeDefined();
    expect(Object.keys(ro.steps).sort()).toEqual(project.steps.map((s) => s.id).sort());

    const text = fs.readFileSync(path.join(roDir, `${project.slug}.md`), 'utf8');
    const { intro, steps } = splitProjectText(text);
    expect(intro).not.toBe('');
    expect(steps.map((s) => s.title)).toEqual(
      localizeProject(project, 'ro').steps.map((s) => s.title),
    );
    for (const step of steps) expect(step.body, step.title).not.toBe('');
    expect(withDiacritics(codeOf(text)), 'code in the text').toEqual([]);

    const tests = fs.readFileSync(path.join(roDir, `${project.slug}-tests.json`), 'utf8');
    expect(withDiacritics(tests), 'tests').toEqual([]);
    if (project.language === 'linux') {
      const { checks } = JSON.parse(tests);
      expect(checks.length).toBeGreaterThan(0);
      expect(checks.map((c: { kind: string }) => c.kind)).not.toContain('printed');
      expect(checks.map((c: { kind: string }) => c.kind)).not.toContain('script');
      const setup = fs.readFileSync(path.join(roDir, `${project.slug}-setup.json`), 'utf8');
      expect(withDiacritics(setup), 'starting files').toEqual([]);
      const { cwd, files } = JSON.parse(setup);
      expect(cwd).toMatch(/^\/home\/student(\/|$)/);
      expect(files.length).toBeGreaterThan(0);
      expect(files.length).toBeLessThanOrEqual(20);
      for (const file of files) expect(file.path).toMatch(/^[\w.-]+(\/[\w.-]+)*$/);
    } else {
      const { cases } = JSON.parse(tests);
      expect(cases.length).toBeGreaterThanOrEqual(3);
      expect(cases.filter((c: { visible?: boolean }) => c.visible).length).toBeGreaterThan(0);
      const solution = fs.readFileSync(path.join(roDir, `${project.slug}-solution.md`), 'utf8');
      expect(solution).toMatch(/^```(python|c|java)\n[\s\S]+\n```\n$/);
      expect(withDiacritics(solution), 'reference solution').toEqual([]);
    }
  });

  // A code project's demo guide says how to paste the example and what to try
  // on its own, in both languages, what is typed into the program in ASCII
  if (project.language !== 'linux') {
    it('has its demo guide, in English and Romanian', () => {
      for (const dir of [path.join(PROJECTS_DIR, project.language), roDir]) {
        const guide = fs.readFileSync(path.join(dir, `${project.slug}-demo.md`), 'utf8');
        const [paste, own, ...rest] = guide.trim().split('\n\n');
        expect(rest, dir).toEqual([]);
        expect(paste).toMatch(/^\*\*(Paste the example|Lipește exemplul)\*\*/);
        expect(own).toMatch(/^\*\*(Your own|Încearcă tu):\*\* /);
        const typed = [...guide.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
        expect(withDiacritics(typed.join('\n')), dir).toEqual([]);
      }
    });
  }

  it('names each step once, in a form the database keeps', () => {
    const ids = project.steps.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]{1,50}$/);
    expect(project.slug).toMatch(/^[a-z0-9-]{1,100}$/);
  });
});

// Every Romanian entry in the catalog belongs to a project that has its text
it('keeps no Romanian words for a project without its Romanian text', () => {
  for (const key of Object.keys(PROJECTS_RO)) {
    const [language, slug] = key.split('/');
    expect(findProject(language, slug), key).toBeDefined();
    expect(fs.existsSync(path.join(PROJECTS_DIR, language, 'ro', `${slug}.md`)), key).toBe(true);
  }
});

it('gives each project its own slug in its language', () => {
  const keys = PROJECTS.map((p) => `${p.language}/${p.slug}`);
  expect(new Set(keys).size).toBe(keys.length);
});

// The fenced blocks and the inline code of a project's text
function codeOf(text: string): string {
  const blocks = text.match(/^(```|~~~)[^\n]*\n[\s\S]*?^\1/gm) ?? [];
  const rest = text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1/gm, '');
  return [...blocks, ...(rest.match(/`[^`\n]+`/g) ?? [])].join('\n');
}

// The lines with a Romanian diacritic, so a test names them: code, input and
// output stay ASCII, like the Romanian lessons'
function withDiacritics(text: string): string[] {
  return text.split('\n').filter((line) => /[ăâîșțşţĂÂÎȘȚŞŢ]/.test(line));
}
