import { z } from 'zod';
import {
  UPDATE_COLORS,
  UPDATE_ICONS,
  UPDATE_TEXT_MAX_LENGTH,
  UPDATE_TITLE_MAX_LENGTH,
} from '@cyberstars/shared/updates';

const title = z
  .string()
  .trim()
  .min(1, 'An update needs its title in both languages')
  .max(UPDATE_TITLE_MAX_LENGTH, 'Update title is too long (max 80 chars)');

const text = z
  .string()
  .trim()
  .min(1, 'An update needs its text in both languages')
  .max(UPDATE_TEXT_MAX_LENGTH, 'Update text is too long (max 1000 chars)');

export const updateSchema = z.object({
  day: z.iso.date({ message: 'Invalid update day' }),
  icon: z.enum(UPDATE_ICONS, { message: 'Invalid update icon' }),
  color: z.enum(UPDATE_COLORS, { message: 'Invalid update colour' }),
  title: z.object({ en: title, ro: title }),
  text: z.object({ en: text, ro: text }),
});
