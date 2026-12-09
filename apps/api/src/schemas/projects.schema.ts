import { z } from 'zod';
import { CODE_MAX_LENGTH } from '@cyberstars/shared/webFiles';

// Ticked or unticked by the student
export const projectCheckSchema = z.object({ checked: z.boolean() });

// The student's whole program; the judge feeds it each case's stdin. `lang` is
// the page's language, whose tests run when the project has it (English else).
export const projectRunSchema = z.object({
  code: z.string().max(CODE_MAX_LENGTH),
  lang: z.enum(['en', 'ro']).optional(),
});

// The student's whole program, as the editor holds it
// with the tab that sends it and the save's number in that tab, kept apart
// for the page's `lang` when the project has it (English else)
export const projectCodeSchema = z.object({
  code: z.string().max(CODE_MAX_LENGTH),
  lang: z.enum(['en', 'ro']).optional(),
  writer: z.string().uuid(),
  seq: z.number().int().nonnegative(),
});
