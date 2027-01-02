import { z } from 'zod';
import { QUIZ_OPTIONS } from '@cyberstars/shared/laniakea';

// A line picked is one of a short program's; a text typed is a short answer.
const REPLY_LINES = 200;
const REPLY_LENGTH = 500;

export const startQuizSchema = z.object({
  lang: z.enum(['en', 'ro']).optional(),
});

// `index` is the question's place in the test, which only the test itself can
// bound, since tests differ in length: the service takes the next question's
// alone. `reply` is the option's or the code line's place as shown, or the text
// typed. `choice`, an option's place, is how a page from before the other ways
// of asking sends it.
export const answerQuizSchema = z
  .object({
    index: z.number().int().min(0),
    reply: z
      .union([z.number().int().min(0).max(REPLY_LINES), z.string().max(REPLY_LENGTH)])
      .optional(),
    choice: z
      .number()
      .int()
      .min(0)
      .max(QUIZ_OPTIONS - 1)
      .optional(),
  })
  .refine((body) => body.reply !== undefined || body.choice !== undefined, {
    message: 'An answer needs a reply',
  });
