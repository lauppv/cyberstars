import { api } from './apiClient.js';
import type {
  TerminalSessionInfo,
  TerminalExecResult,
  TerminalFileRead,
  TerminalFileSave,
  TerminalTestResult,
} from '@cyberstars/shared/terminal';

export function createTerminalSession(courseKey: string, lessonSlug: string, lang?: string) {
  return api.post<TerminalSessionInfo>('/api/terminal/session', { courseKey, lessonSlug, lang });
}

// One of a lesson's playgrounds (`name`, from its ```playground fence): a
// sandbox of its own, the same in every language, that nothing judges
export function createPlaygroundSession(courseKey: string, lessonSlug: string, name: string) {
  return api.post<TerminalSessionInfo>('/api/terminal/session', {
    courseKey,
    lessonSlug,
    playground: name,
  });
}

// A Linux project's sandbox in `lang`: where a signed-in student left it in
// that language, or with `fresh` the project's own files again, forgetting the
// ones kept in that language
export function createProjectTerminalSession(project: string, lang: 'en' | 'ro', fresh = false) {
  return api.post<TerminalSessionInfo>(
    '/api/terminal/session',
    fresh ? { project, lang, fresh } : { project, lang },
  );
}

// `runId` names the command, so the page can ask whether it's waiting for a sandbox
export function execTerminalCommand(sessionId: string, command: string, runId?: string) {
  return api.post<TerminalExecResult>(
    '/api/terminal/exec',
    { sessionId, command },
    runId ? { headers: { 'X-Run-Id': runId } } : undefined,
  );
}

// The file panel (#700): a file of the session's home folder, by its path
// from there, and its text written back over the version the editor started
// from (`expected`, null to write a removed file again)
export function readTerminalFile(sessionId: string, path: string) {
  return api.post<TerminalFileRead>('/api/terminal/file/read', { sessionId, path });
}

export function saveTerminalFile(
  sessionId: string,
  path: string,
  content: string,
  expected: string | null,
) {
  return api.post<TerminalFileSave>('/api/terminal/file/save', {
    sessionId,
    path,
    content,
    expected,
  });
}

// Says the file panel's editor is in use, so the idle sandbox isn't taken
export function touchTerminalSession(sessionId: string) {
  return api.post<void>(`/api/terminal/session/${sessionId}/touch`, {});
}

export function destroyTerminalSession(sessionId: string) {
  return api.delete<{ ok: boolean }>(`/api/terminal/session/${sessionId}`);
}

export function checkTerminalTests(
  sessionId: string,
  courseKey: string,
  lessonSlug: string,
  lang: string,
) {
  return api.post<TerminalTestResult>('/api/terminal/check', {
    sessionId,
    courseKey,
    lessonSlug,
    lang,
  });
}
