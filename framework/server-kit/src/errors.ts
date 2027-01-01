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

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  const known = err instanceof AppError ? err : badRequest(err);
  if (known) {
    res.status(known.statusCode).json({ error: known.message });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
