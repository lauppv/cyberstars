import { z } from 'zod';
import {
  QUIZ_LENGTH,
  QUIZ_OPTIONS,
  RECAP_PLANETS,
  RECAP_QUESTIONS,
} from '@cyberstars/shared/laniakea';

// A line picked is one of a short program's; a text typed is a short answer.
const REPLY_LINES = 200;
const REPLY_LENGTH = 500;

export const startQuizSchema = z.object({
  lang: z.enum(['en', 'ro']).optional(),
});

// The option's or the code line's place as shown, or the text typed.
const reply = z.union([z.number().int().min(0).max(REPLY_LINES), z.string().max(REPLY_LENGTH)]);

// `index` is the question's place in the test, `reply` the option's or the
// code line's place as shown, or the text typed. `choice`, an option's place,
// is how a page from before the other ways of asking sends it.
export const answerQuizSchema = z
  .object({
    index: z
      .number()
      .int()
      .min(0)
      .max(QUIZ_LENGTH - 1),
    reply: reply.optional(),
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

// `slug` is the planet the student landed on to start the recap, none when it
// starts from the board.
export const startRecapSchema = z.object({
  lang: z.enum(['en', 'ro']).optional(),
  slug: z.string().max(100).optional(),
});

// `key` names the recap the answer is for, `index` the question's place in it.
export const answerRecapSchema = z.object({
  key: z.string().min(1).max(64),
  index: z
    .number()
    .int()
    .min(0)
    .max(RECAP_PLANETS * RECAP_QUESTIONS - 1),
  reply,
});
