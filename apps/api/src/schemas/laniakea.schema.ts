import { z } from 'zod';
import { QUIZ_OPTIONS } from '@cyberstars/shared/laniakea';

// A line picked is one of a short program's; a text typed is a short answer;
// the lines put in order are a few.
const REPLY_LINES = 200;
const REPLY_ORDER = 20;
const REPLY_LENGTH = 500;

// `forms` names the ways of asking the page can show. Any short names do, so a
// page newer than the server still opens a test.
export const startQuizSchema = z.object({
  lang: z.enum(['en', 'ro']).optional(),
  forms: z.array(z.string().max(30)).max(30).optional(),
});

// `index` is the question's place in the test, which only the test itself can
// bound, since tests differ in length: the service takes the next question's
// alone. `reply` is the option's or the code line's place as shown, the text
// typed, the shown lines' places in the order they were put, or true or false.
// `choice`, an option's place, is how a page from before the other ways of
// asking sends it.
export const answerQuizSchema = z
  .object({
    index: z.number().int().min(0),
    reply: z
      .union([
        z.number().int().min(0).max(REPLY_LINES),
        z.string().max(REPLY_LENGTH),
        z.array(z.number().int().min(0).max(REPLY_ORDER)).max(REPLY_ORDER),
        z.boolean(),
      ])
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
