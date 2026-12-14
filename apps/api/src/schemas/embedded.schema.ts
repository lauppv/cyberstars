import { z } from 'zod';
import { CODE_MAX_LENGTH } from '@cyberstars/shared/webFiles';

// A sketch to build for the Embedded Programming course (#750)
export const buildSketchSchema = z.object({
  code: z.string().max(CODE_MAX_LENGTH),
});
