import fs from 'fs';
import path from 'path';
import { parseScenario, ScenarioError, type Scenario } from '@cyberstars/embedded-sim/scenario';
import { courseDir } from './paths.js';

// An Embedded Programming lesson's world (#753): `<slug>-setup.json`, the
// scenario the student's Run plays on the page (where the rover starts, the
// rocks, the devices wired). Unlike a Linux lesson's setup, which only the
// terminal's sandbox reads, it is copied next to the lesson for the browser;
// the judge's own scenarios stay in `<slug>-tests.json` on the server. It
// holds no words, so one file serves both languages.

export function setupFile(courseKey: string, slug: string): string {
  return path.join(courseDir(courseKey), `${slug}-setup.json`);
}

/** The lesson's scenario, or what is wrong with its file */
export function readEmbeddedSetup(
  courseKey: string,
  slug: string,
): { scenario: Scenario } | { error: string } {
  const file = setupFile(courseKey, slug);
  if (!fs.existsSync(file)) return { error: 'missing' };
  try {
    return { scenario: parseScenario(JSON.parse(fs.readFileSync(file, 'utf8'))) };
  } catch (err) {
    if (err instanceof ScenarioError || err instanceof SyntaxError) return { error: err.message };
    throw err;
  }
}
