import { z } from 'zod';
import {
  FILE_PANEL_LIMITS,
  PLAYGROUND_NAME,
  PLAYGROUND_NAME_MAX,
} from '@cyberstars/shared/terminal';

// A lesson's sandbox, one of its playgrounds (`playground` is its name), or
// a Linux project's (`project` is its slug)
export const createSessionSchema = z.union([
  z.object({
    courseKey: z.string().min(1),
    lessonSlug: z.string().min(1),
    lang: z.enum(['en', 'ro']).optional(),
    playground: z.string().max(PLAYGROUND_NAME_MAX).regex(PLAYGROUND_NAME).optional(),
  }),
  // `fresh`: start over from the project's own files, forgetting the kept ones.
  // `lang` is the page's language, whose files it starts with when the project
  // has it (English else).
  z.object({
    project: z.string().min(1).max(100),
    lang: z.enum(['en', 'ro']).optional(),
    fresh: z.boolean().optional(),
  }),
]);

export const execSchema = z.object({
  sessionId: z.string().uuid(),
  command: z.string().min(1).max(2000),
});

export const destroySchema = z.object({
  sessionId: z.string().uuid(),
});

// A lesson's checks, on a session started for that lesson. `lang` is still
// taken, but the session's own language is the one judged
export const checkSchema = z.object({
  sessionId: z.string().uuid(),
  courseKey: z.string().min(1),
  lessonSlug: z.string().min(1),
  lang: z.enum(['en', 'ro']).optional(),
});

// A Linux project's checks, on a session started for that project
export const projectCheckSchema = z.object({
  sessionId: z.string().uuid(),
  project: z.string().min(1).max(100),
});

// The file panel (#700). A path the panel never lists, one that leaves the
// home folder, is turned away by the service with `cannotOpen`.
const panelFile = {
  sessionId: z.string().uuid(),
  path: z.string().min(1).max(FILE_PANEL_LIMITS.path),
};

export const fileReadSchema = z.object(panelFile);

// `expected`: the version the editor started from, as the listing or the read
// gave it; null to write again a file a command removed. Bytes past the limit
// are refused by the service, which counts them as UTF-8.
export const fileSaveSchema = z.object({
  ...panelFile,
  content: z.string().max(FILE_PANEL_LIMITS.fileBytes),
  expected: z
    .string()
    .regex(/^\d+:[\d.]+$/)
    .max(64)
    .nullable(),
});
