import type { BuildResult } from '@cyberstars/shared/embeddedBuild';
import { parseScenario, type Scenario } from '@cyberstars/embedded-sim/scenario';
import { withBase } from '../basePath';
import { api } from './apiClient';

// An Embedded Programming lesson's Run (#753): the server builds the sketch,
// the page plays it in the lesson's world, which ships next to the lesson as
// a static file (generate-static-content.ts).

/** Builds a sketch; a run waiting for a sandbox carries `runId` for the notice */
export function buildSketch(code: string, runId?: string): Promise<BuildResult> {
  return api.post<BuildResult>(
    '/api/embedded/build',
    { code },
    runId ? { headers: { 'X-Run-Id': runId } } : undefined,
  );
}

const worlds = new Map<string, Promise<Scenario>>();

/** The world a lesson's Run plays in, kept for the visit; a failed read is asked again */
export function fetchLessonWorld(courseKey: string, lessonSlug: string): Promise<Scenario> {
  const path = `/lessons/${courseKey}/${lessonSlug}-setup.json`;
  const hit = worlds.get(path);
  if (hit) return hit;
  const pending = (async () => {
    const res = await fetch(withBase(path));
    // Vite's dev server answers a missing file with the app's page
    if (!res.ok || res.headers?.get('content-type')?.includes('text/html')) {
      throw new Error(`Failed to load ${path}: ${res.status}`);
    }
    return parseScenario(await res.json());
  })().catch((err: unknown) => {
    worlds.delete(path);
    throw err;
  });
  worlds.set(path, pending);
  return pending;
}
