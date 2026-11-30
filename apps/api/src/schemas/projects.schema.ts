import { z } from 'zod';
import { CODE_MAX_LENGTH } from '@cyberstars/shared/webFiles';

// Ticked or unticked by the student
export const projectCheckSchema = z.object({ checked: z.boolean() });

// The student's whole program; the judge feeds it each case's stdin
export const projectRunSchema = z.object({
  code: z.string().max(CODE_MAX_LENGTH),
});

// The student's whole program, as the editor holds it
// with the tab that sends it and the save's number in that tab
export const projectCodeSchema = z.object({
  code: z.string().max(CODE_MAX_LENGTH),
  writer: z.string().uuid(),
  seq: z.number().int().nonnegative(),
});
