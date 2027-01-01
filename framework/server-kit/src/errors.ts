import type { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

// What the body parser and the router refuse a bad request with. No 403 or 404:
// those come from res.sendFile, about a file of ours it couldn't send. Its 416
// is the request's: a `Range` past the end of the file.
const BAD_REQUEST = new Set([400, 413, 415, 416]);

// An error the request itself caused, as an AppError. The body parser and
// res.sendFile mark theirs with `expose`, and the router throws a URIError for
// a path it can't decode. A bare `status` isn't enough: it may be what another
// service told us.
function badRequest(err: unknown): AppError | undefined {
  const { status, expose } = err as { status?: number; expose?: boolean };
  if (!status || !BAD_REQUEST.has(status)) return undefined;
  if (!expose && !(err instanceof URIError)) return undefined;
  return status === 413
    ? new AppError(413, 'The request is too large')
    : new AppError(status, 'Invalid request');
}

const LOGGED_MAX = 300;

const cut = (text: string) => (text.length > LOGGED_MAX ? `${text.slice(0, LOGGED_MAX)}...` : text);

// A message on several lines keeps its first and last one: Prisma prints the
// values it was given in between.
function shortMessage(message: string): string {
  const lines = message
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const ends = lines.length > 1 ? [lines[0], lines[lines.length - 1]] : lines;
  return ends.map(cut).join(' ... ');
}

// An error as the log gets it: name, code, a short message, where it was thrown
// and what caused it. `console.error(err)` would also print the error's own
// fields, and those can hold what the visitor sent (the body parser keeps the
// whole body on its errors).
export function describeError(err: unknown, withCause = true): string {
  if (!(err instanceof Error)) return shortMessage(String(err));
  const { name, message, stack = '', cause } = err;
  const { code } = err as { code?: unknown };
  const hasCode = typeof code === 'string' || typeof code === 'number';
  const frames = stack
    .slice(Math.max(0, stack.indexOf(message)) + message.length)
    .split('\n')
    .filter((line) => /^\s+at /.test(line));
  return [
    `${name}${hasCode ? ` [${cut(String(code))}]` : ''}: ${shortMessage(message)}`,
    ...frames,
    ...(withCause && cause !== undefined ? [`Caused by ${describeError(cause, false)}`] : []),
  ].join('\n');
}

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  const known = err instanceof AppError ? err : badRequest(err);
  if (known) {
    res.status(known.statusCode).json({ error: known.message });
    return;
  }

  console.error(describeError(err));
  res.status(500).json({ error: 'Internal server error' });
}
