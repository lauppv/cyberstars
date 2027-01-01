import { describe, it, expect, vi, beforeEach, afterEach, type MockInstance } from 'vitest';
import { fileURLToPath } from 'url';
import express from 'express';
import request from 'supertest';
import { AppError, describeError, errorHandler } from './errors.js';
import type { Request, Response, NextFunction } from 'express';

const PACKAGE_JSON = fileURLToPath(new URL('../package.json', import.meta.url));

function mockRes() {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response;
  return res;
}

describe('AppError', () => {
  it('stores statusCode and message', () => {
    const err = new AppError(404, 'Not found');
    expect(err.statusCode).toBe(404);
    expect(err.message).toBe('Not found');
    expect(err.name).toBe('AppError');
  });
});

describe('errorHandler', () => {
  it('returns statusCode and message for AppError', () => {
    const res = mockRes();
    errorHandler(
      new AppError(422, 'Bad input'),
      {} as Request,
      res,
      vi.fn() as unknown as NextFunction,
    );
    expect(res.status).toHaveBeenCalledWith(422);
    expect(res.json).toHaveBeenCalledWith({ error: 'Bad input' });
  });

  it('returns 500 for generic errors', () => {
    const res = mockRes();
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const err = Object.assign(new Error('oops'), { body: 'hunter2' });
    errorHandler(err, {} as Request, res, vi.fn() as unknown as NextFunction);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
    expect(spy).toHaveBeenCalledOnce();
    expect(spy.mock.calls[0].join()).toContain('Error: oops');
    expect(spy.mock.calls[0].join()).not.toContain('hunter2');
    spy.mockRestore();
  });
});

describe('describeError', () => {
  it('keeps the name, the code, the message and where it was thrown', () => {
    const lines = describeError(Object.assign(new TypeError('no such file'), { code: 'ENOENT' }));
    expect(lines.split('\n')[0]).toBe('TypeError [ENOENT]: no such file');
    expect(lines).toContain('errors.test.ts');
  });

  it("leaves out the error's own fields", () => {
    const err = Object.assign(new Error('bad JSON'), { body: '{"password":"hunter2"' });
    expect(describeError(err)).not.toContain('hunter2');
  });

  it('keeps only the ends of a message on several lines, as Prisma writes them', () => {
    const err = new Error(
      '\nInvalid `prisma.user.create()` invocation:\n\n{\n  data: {\n    email: "ana@example.com"\n    at Mars\n  }\n}\n\nArgument `name` is missing.',
    );
    const [first, ...frames] = describeError(err).split('\n');
    expect(first).toBe(
      'Error: Invalid `prisma.user.create()` invocation: ... Argument `name` is missing.',
    );
    expect(frames.length).toBeGreaterThan(0);
    expect(frames.every((line) => /^\s+at /.test(line) && !line.includes('Mars'))).toBe(true);
  });

  it('cuts a long message', () => {
    const [first] = describeError(new Error('x'.repeat(5000))).split('\n');
    expect(first).toBe(`Error: ${'x'.repeat(300)}...`);
  });

  it('says what caused it, one step back', () => {
    const root = new Error('the deepest');
    const cause = new Error('connect ECONNREFUSED', { cause: root });
    const lines = describeError(new Error('fetch failed', { cause }));
    expect(lines).toContain('Error: fetch failed');
    expect(lines).toContain('Caused by Error: connect ECONNREFUSED');
    expect(lines).not.toContain('the deepest');
  });

  it('takes what is not an error, and an error without a stack', () => {
    expect(describeError('just text')).toBe('just text');
    expect(describeError(undefined)).toBe('undefined');
    const err = new Error('bare');
    err.stack = undefined;
    expect(describeError(err)).toBe('Error: bare');
  });
});

describe('errorHandler behind express', () => {
  const app = express();
  app.use(express.json({ limit: '1kb' }));
  app.post('/echo', (req, res) => void res.json(req.body));
  app.get('/runs/:id', (req, res) => void res.json(req.params.id));
  app.get('/page', (_req, res) => res.sendFile('/no/such/page.html'));
  app.get('/file', (_req, res) => res.sendFile(PACKAGE_JSON));
  app.get('/upstream', () => {
    throw Object.assign(new Error('their key is wrong'), { status: 400 });
  });
  app.use(errorHandler);

  let log: MockInstance;
  beforeEach(() => {
    log = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => log.mockRestore());

  const post = (body: string) =>
    request(app).post('/echo').set('Content-Type', 'application/json').send(body);

  it('answers 400 to a body that is not JSON, and logs nothing', async () => {
    const res = await post('{bad');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });

  it('answers 413 to a body over the limit, and logs nothing', async () => {
    const res = await post(JSON.stringify({ text: 'x'.repeat(2000) }));
    expect(res.status).toBe(413);
    expect(res.body).toEqual({ error: 'The request is too large' });
    expect(log).not.toHaveBeenCalled();
  });

  it('answers 415 to a charset it cannot read, and logs nothing', async () => {
    const res = await post('{}').set('Content-Type', 'application/json; charset=nope');
    expect(res.status).toBe(415);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });

  it('answers 400 to a path with broken percent-encoding, and logs nothing', async () => {
    const res = await request(app).get('/runs/%E0%A4%A');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });

  it('answers 416 to a range past the end of a file, and logs nothing', async () => {
    const res = await request(app).get('/file').set('Range', 'bytes=99999999-');
    expect(res.status).toBe(416);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });

  it.each(['/page', '/upstream'])('keeps the 500 and the log for %s', async (path) => {
    const res = await request(app).get(path);
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: 'Internal server error' });
    expect(log).toHaveBeenCalledOnce();
  });
});
