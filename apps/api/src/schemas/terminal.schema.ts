import { z } from 'zod';

// A lesson's sandbox, or a Linux project's (`project` is its slug)
export const createSessionSchema = z.union([
  z.object({
    courseKey: z.string().min(1),
    lessonSlug: z.string().min(1),
    lang: z.enum(['en', 'ro']).optional(),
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
