import { api } from './apiClient';
import type { ProjectCheckDTO, ProjectCompletionDTO } from '@cyberstars/shared/projects';
import type { ProjectLang } from '@cyberstars/shared/projects-ro';
import type { RunTestsResponse } from '@cyberstars/shared/tests';
import type { TerminalTestResult } from '@cyberstars/shared/terminal';

// Every step the signed-in student ticked, in every project
export function getChecks() {
  return api.get<ProjectCheckDTO[]>('/api/projects/checks');
}

export function setCheck(language: string, slug: string, stepId: string, checked: boolean) {
  return api.put<void>(`/api/projects/${language}/${slug}/steps/${stepId}`, { checked });
}

// The projects the signed-in student finished, each by passing its judge
export function getCompletions() {
  return api.get<ProjectCompletionDTO[]>('/api/projects/completions');
}

// The languages the signed-in student has work kept in for a project: its
// code, or a Linux project's files
export function getWorkLangs(language: string, slug: string) {
  return api.get<{ langs: ProjectLang[] }>(`/api/projects/${language}/${slug}/langs`);
}

// The example a code project's demo pastes into the finished program, in `lang`
export function getDemoInput(language: string, slug: string, lang: ProjectLang) {
  return api.get<{ input: string }>(`/api/projects/${language}/${slug}/demo-input?lang=${lang}`);
}

// The signed-in student's code for a Python, C or Java project in `lang` (each
// language's tests differ, so each keeps its own) and when it was saved, both
// null before their first save there
export function getCode(language: string, slug: string, lang: ProjectLang) {
  return api.get<{ code: string | null; updatedAt: string | null }>(
    `/api/projects/${language}/${slug}/code?lang=${lang}`,
  );
}

// The browser refuses a keepalive request once those in flight carry more
// than 64 KiB together; this leaves room for another, such as a visit report
const KEEPALIVE_MAX_BYTES = 60_000;

// `writer` names the tab and `seq` the save's number in it, so a save that
// arrives late never replaces a newer one. `keepalive` lets the save outlive
// the page, when the student leaves it. Answers when the code the account
// holds now was saved. A body too big for `keepalive` goes as a plain
// request, which still finishes when the tab is only hidden.
export function saveCode(
  language: string,
  slug: string,
  lang: ProjectLang,
  code: string,
  { writer, seq }: { writer: string; seq: number },
  keepalive = false,
) {
  const body = { code, writer, seq, lang };
  const fits =
    keepalive && new TextEncoder().encode(JSON.stringify(body)).length <= KEEPALIVE_MAX_BYTES;
  return api.put<{ updatedAt: string }>(
    `/api/projects/${language}/${slug}/code`,
    body,
    fits ? { keepalive: true } : undefined,
  );
}

// Runs the project's tests on the student's whole program; a pass by a
// signed-in student finishes the project. `lang` is the language the page
// shows the project in (`projectLang`), whose tests it runs. `runId` names the run, so the page
// can ask whether it's waiting for a sandbox.
export function runTests(
  language: string,
  slug: string,
  code: string,
  lang: 'en' | 'ro',
  runId?: string,
) {
  return api.post<RunTestsResponse>(
    `/api/projects/${language}/${slug}/run`,
    { code, lang },
    runId ? { headers: { 'X-Run-Id': runId } } : undefined,
  );
}

// A Linux project's checks, on the terminal session started for it
export function checkTerminal(sessionId: string, project: string) {
  return api.post<TerminalTestResult>('/api/terminal/project-check', { sessionId, project });
}

// A project's steps are a static file, generated into public/projects/ at
// build time like the lessons (see lessonService), the Romanian one in ro/.
// `lang` is the language the page shows the project in (`projectLang`), so a
// project not in Romanian yet is asked in English without a miss first.
const texts = new Map<string, Promise<string>>();

export function getProjectText(
  language: string,
  slug: string,
  lang: 'en' | 'ro' = 'en',
): Promise<string> {
  return staticText(`/projects/${language}/${lang === 'ro' ? 'ro/' : ''}${slug}.md`);
}

// A code project's demo guide: how to paste the example and what to try on
// its own, beside its text
export function getDemoGuide(language: string, slug: string, lang: ProjectLang): Promise<string> {
  return staticText(`/projects/${language}/${lang === 'ro' ? 'ro/' : ''}${slug}-demo.md`);
}

function staticText(path: string): Promise<string> {
  const hit = texts.get(path);
  if (hit) return hit;
  const pending = fetch(path)
    .then((res) => {
      // Vite's dev server answers a missing file with the app's page
      if (!res.ok || res.headers.get('content-type')?.includes('text/html')) {
        throw new Error(`Failed to load ${path}: ${res.status}`);
      }
      return res.text();
    })
    .catch((err: unknown) => {
      texts.delete(path);
      throw err;
    });
  texts.set(path, pending);
  return pending;
}
