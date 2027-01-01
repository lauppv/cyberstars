import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import express from 'express';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { errorHandler } from '@cyberstars-framework/server-kit/errors';
import { makeLimiter } from '@cyberstars-framework/server-kit/rate-limit';
import { createAuth, type AuthUser, type StoredSession } from './auth.js';
import { emailField, passwordField } from './schemas.js';

// The routes, end to end through an app that keeps its accounts in memory

type Role = 'USER' | 'ADMIN';

interface Row extends AuthUser<Role> {
  passwordHash: string;
  school?: string;
  resetCode: string | null;
  resetCodeExpiresAt: Date | null;
  resetCodeAttempts: number;
  emailConfirmed: boolean;
  confirmTokenHash: string | null;
  confirmTokenExpiresAt: Date | null;
}

// An app's form: its own rule for names and a field of its own
const signupSchema = z.object({
  name: z.string().min(4, 'Name is too short'),
  email: emailField,
  password: passwordField,
  school: z.string().optional(),
});

function memoryStore() {
  const rows: Row[] = [];
  const byId = (id: number) => rows.find((r) => r.id === id);
  const byEmail = (email: string) => rows.find((r) => r.email === email);
  const live = (r: Row | undefined) =>
    r?.resetCode && r.resetCodeExpiresAt && r.resetCodeExpiresAt >= new Date() ? r : undefined;
  return {
    rows,
    async create({
      passwordHash,
      ...fields
    }: z.infer<typeof signupSchema> & { passwordHash: string }) {
      if (byEmail(fields.email)) return null;
      const row: Row = {
        ...fields,
        id: rows.length + 1,
        role: 'USER',
        passwordHash,
        resetCode: null,
        resetCodeExpiresAt: null,
        resetCodeAttempts: 0,
        emailConfirmed: false,
        confirmTokenHash: null,
        confirmTokenExpiresAt: null,
      };
      rows.push(row);
      return row.id;
    },
    async findLogin(email: string) {
      const r = byEmail(email);
      return r ? { id: r.id, passwordHash: r.passwordHash } : null;
    },
    async findById(id: number): Promise<Row | null> {
      return byId(id) ?? null;
    },
    async role(id: number) {
      return byId(id)?.role ?? null;
    },
    async passwordHash(id: number) {
      return byId(id)?.passwordHash ?? null;
    },
    async setPassword(id: number, passwordHash: string) {
      const r = byId(id)!;
      Object.assign(r, { passwordHash, resetCode: null, resetCodeExpiresAt: null });
    },
    async setResetCode(email: string, code: string, expiresAt: Date) {
      const r = byEmail(email);
      if (!r) return false;
      Object.assign(r, { resetCode: code, resetCodeExpiresAt: expiresAt, resetCodeAttempts: 0 });
      return true;
    },
    async takeResetAttempt(email: string, maxAttempts: number) {
      const r = live(byEmail(email));
      if (!r || r.resetCodeAttempts >= maxAttempts) return false;
      r.resetCodeAttempts++;
      return true;
    },
    async findResetCode(email: string, code: string) {
      const r = live(byEmail(email));
      return r && r.resetCode === code ? r.id : null;
    },
    async setConfirmToken(id: number, tokenHash: string, expiresAt: Date) {
      Object.assign(byId(id)!, { confirmTokenHash: tokenHash, confirmTokenExpiresAt: expiresAt });
    },
    async confirmEmail(tokenHash: string) {
      const r = rows.find(
        (row) =>
          row.confirmTokenHash === tokenHash &&
          row.confirmTokenExpiresAt &&
          row.confirmTokenExpiresAt >= new Date(),
      );
      if (!r) return null;
      Object.assign(r, {
        emailConfirmed: true,
        confirmTokenHash: null,
        confirmTokenExpiresAt: null,
      });
      return r.id;
    },
    async markEmailConfirmed(id: number) {
      Object.assign(byId(id)!, {
        emailConfirmed: true,
        confirmTokenHash: null,
        confirmTokenExpiresAt: null,
      });
    },
    async unconfirmedEmail(id: number) {
      const r = byId(id);
      return r && !r.emailConfirmed ? r.email : null;
    },
  };
}

// The sessions in memory, each with its account's role now
function memorySessions(store: ReturnType<typeof memoryStore>) {
  const rows = new Map<string, Omit<StoredSession<Role>, 'role'>>();
  return {
    rows,
    async create(s: { id: string; userId: number; secretHash: string; createdAt: Date }) {
      rows.set(s.id, { ...s, lastSeenAt: s.createdAt });
    },
    async find(id: string) {
      const row = rows.get(id);
      const role = row && (await store.role(row.userId));
      return row && role ? { ...row, role } : null;
    },
    async touch(id: string, lastSeenAt: Date) {
      const row = rows.get(id);
      if (row) row.lastSeenAt = lastSeenAt;
    },
    async delete(id: string) {
      rows.delete(id);
    },
    async deleteForUser(userId: number) {
      for (const [id, row] of rows) if (row.userId === userId) rows.delete(id);
    },
    async deleteExpired() {
      return 0;
    },
  };
}

function setup({
  limitsInTests = false,
  proxied = false,
  account,
}: { limitsInTests?: boolean; proxied?: boolean; account?: (user: Row) => unknown } = {}) {
  const store = memoryStore();
  const sessions = memorySessions(store);
  const sendResetCode = vi.fn().mockResolvedValue(undefined);
  const sendConfirmLink = vi.fn().mockResolvedValue(undefined);
  const onSessionsEnded = vi.fn();
  const onEmailConfirmed = vi.fn();
  const auth = createAuth({
    store,
    sessions,
    isAdmin: (role) => role === 'ADMIN',
    shortSession: (role) => role === 'ADMIN',
    lifetimes: {
      user: { idleMs: 60_000, absoluteMs: 120_000 },
      short: { idleMs: 30_000, absoluteMs: 60_000 },
    },
    secureCookie: false,
    onSessionsEnded,
    signupSchema,
    emailLanguages: ['en', 'ro'],
    sendResetCode,
    sendConfirmLink,
    onEmailConfirmed,
    account,
    // like an app's tests: limits are skipped unless one says otherwise
    limiter: makeLimiter(() => !limitsInTests),
  });
  const app = express();
  // behind one proxy, so a test can come from several addresses (X-Forwarded-For)
  if (proxied) app.set('trust proxy', 1);
  app.use(express.json());
  app.use(cookieParser());
  app.use('/auth', auth.router);
  app.use(errorHandler);
  return {
    app,
    store,
    sessions,
    sendResetCode,
    sendConfirmLink,
    onSessionsEnded,
    onEmailConfirmed,
  };
}

const ADA = { name: 'Ada Lovelace', email: 'ada@test.com', password: 'secret123' };

// The cookie a response signs the browser in with, as the browser sends it back
function sessionCookie(res: request.Response): string {
  const cookies = res.headers['set-cookie'] as unknown as string[];
  return cookies.find((c) => c.startsWith('session='))!.split(';')[0]!;
}

async function signUp(app: express.Express, form: object = ADA): Promise<string> {
  const res = await request(app).post('/auth/signup').send(form).expect(200);
  return sessionCookie(res);
}

// The confirmation token the app was asked to send last
function sentToken(sendConfirmLink: ReturnType<typeof vi.fn>): string {
  return sendConfirmLink.mock.calls.at(-1)![1] as string;
}

// The reset code the app was asked to send last
function sentCode(sendResetCode: ReturnType<typeof vi.fn>): string {
  return sendResetCode.mock.calls.at(-1)![1] as string;
}

describe('POST /signup', () => {
  it('makes the account with a hashed password and signs the browser in', async () => {
    const { app, store } = setup();
    const res = await request(app).post('/auth/signup').send(ADA);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'User created successfully' });
    const cookie = res.headers['set-cookie']![0]!;
    expect(cookie).toMatch(
      /^session=[\w-]{22}\.[\w-]{43}; Max-Age=60; Path=\/; .*HttpOnly; SameSite=Lax/,
    );
    expect(res.headers['cache-control']).toBe('no-store');
    expect(bcrypt.compareSync('secret123', store.rows[0]!.passwordHash)).toBe(true);
    expect(store.rows[0]).not.toHaveProperty('password');
  });

  it("hands the form's own fields to the store", async () => {
    const { app, store } = setup();
    await signUp(app, { ...ADA, school: 'UPT' });
    expect(store.rows[0]!.school).toBe('UPT');
  });

  it("refuses a form that breaks the app's rules, with its message", async () => {
    const { app, store } = setup();
    const res = await request(app)
      .post('/auth/signup')
      .send({ ...ADA, name: 'Ada' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Name is too short');
    expect(store.rows).toHaveLength(0);
  });

  it('answers 409 when the email is taken', async () => {
    const { app } = setup();
    await signUp(app);
    const res = await request(app).post('/auth/signup').send(ADA);
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'User already exists' });
  });

  it('keeps the email lowercased and trimmed, so its case makes no second account', async () => {
    const { app, store } = setup();
    await signUp(app, { ...ADA, email: '  Ada@Test.COM ' });
    expect(store.rows[0]!.email).toBe('ada@test.com');
    const res = await request(app)
      .post('/auth/signup')
      .send({ ...ADA, email: 'ADA@test.com' });
    expect(res.status).toBe(409);
    expect(store.rows).toHaveLength(1);
  });

  it('sends a link to confirm the email, in the language asked, without the link in the store', async () => {
    const { app, store, sendConfirmLink } = setup();
    await signUp(app, { ...ADA, lang: 'ro' });
    const token = sentToken(sendConfirmLink);
    expect(sendConfirmLink).toHaveBeenCalledWith('ada@test.com', token, 'ro');
    expect(token).toMatch(/^[\w-]{43}$/);
    expect(store.rows[0]!.confirmTokenHash).toMatch(/^[0-9a-f]{64}$/);
    expect(store.rows[0]!.confirmTokenHash).not.toContain(token);
    expect(store.rows[0]!.emailConfirmed).toBe(false);
  });

  it('writes the link in the first language when the page asks for another', async () => {
    const { app, sendConfirmLink } = setup();
    await signUp(app, { ...ADA, lang: 'fr' });
    expect(sendConfirmLink).toHaveBeenCalledWith('ada@test.com', expect.any(String), 'en');
  });

  it('still makes the account when sending the link fails', async () => {
    const { app, sendConfirmLink } = setup();
    sendConfirmLink.mockRejectedValueOnce(new Error('provider down'));
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    await signUp(app);
    await vi.waitFor(() => expect(error).toHaveBeenCalled());
    error.mockRestore();
  });

  it('still answers 200 when the link fails to be kept, the account signed in', async () => {
    const { app, store } = setup();
    vi.spyOn(store, 'setConfirmToken').mockRejectedValueOnce(new Error('lock timeout'));
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = await request(app).post('/auth/signup').send(ADA);
    expect(res.status).toBe(200);
    expect(res.headers['set-cookie']![0]).toMatch(/^session=/);
    expect(store.rows).toHaveLength(1);
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});

describe('POST /confirm-email', () => {
  const confirm = (app: express.Express, token: string) =>
    request(app).post('/auth/confirm-email').send({ token });

  it('confirms the email with the link, without a session, and tells the app', async () => {
    const { app, store, sendConfirmLink, onEmailConfirmed } = setup();
    await signUp(app);
    const res = await confirm(app, sentToken(sendConfirmLink));
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Email confirmed' });
    expect(store.rows[0]!.emailConfirmed).toBe(true);
    expect(onEmailConfirmed).toHaveBeenCalledWith(1);
  });

  it('works once', async () => {
    const { app, sendConfirmLink } = setup();
    await signUp(app);
    const token = sentToken(sendConfirmLink);
    await confirm(app, token).expect(200);
    const res = await confirm(app, token);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'This link has expired or was already used' });
  });

  it('refuses a link past its 24 hours', async () => {
    const { app, store, sendConfirmLink } = setup();
    await signUp(app);
    const expiresAt = store.rows[0]!.confirmTokenExpiresAt!.getTime();
    expect(expiresAt - Date.now()).toBeGreaterThan(24 * 60 * 60 * 1000 - 60_000);
    store.rows[0]!.confirmTokenExpiresAt = new Date(Date.now() - 1);
    await confirm(app, sentToken(sendConfirmLink)).expect(400);
    expect(store.rows[0]!.emailConfirmed).toBe(false);
  });

  it('refuses a token no link has, or one of the wrong shape', async () => {
    const { app, store } = setup();
    await signUp(app);
    await confirm(app, 'x'.repeat(43)).expect(400);
    const res = await confirm(app, 'short');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid link');
    expect(store.rows[0]!.emailConfirmed).toBe(false);
  });
});

describe('POST /confirm-email/resend', () => {
  const resend = (app: express.Express, cookie: string, lang?: string) =>
    request(app).post('/auth/confirm-email/resend').set('Cookie', cookie).send({ lang });

  it('needs a session', async () => {
    const { app } = setup();
    await request(app).post('/auth/confirm-email/resend').send({}).expect(401);
  });

  it('sends a new link, and the one before stops working', async () => {
    const { app, store, sendConfirmLink } = setup();
    const cookie = await signUp(app);
    const first = sentToken(sendConfirmLink);
    const res = await resend(app, cookie, 'ro');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Confirmation link sent' });
    const second = sentToken(sendConfirmLink);
    expect(second).not.toBe(first);
    expect(sendConfirmLink).toHaveBeenLastCalledWith('ada@test.com', second, 'ro');
    await request(app).post('/auth/confirm-email').send({ token: first }).expect(400);
    await request(app).post('/auth/confirm-email').send({ token: second }).expect(200);
    expect(store.rows[0]!.emailConfirmed).toBe(true);
  });

  it('answers 409 once the email is confirmed', async () => {
    const { app, sendConfirmLink } = setup();
    const cookie = await signUp(app);
    await request(app)
      .post('/auth/confirm-email')
      .send({ token: sentToken(sendConfirmLink) })
      .expect(200);
    const res = await resend(app, cookie);
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'Email already confirmed' });
  });

  it('gives an account three links an hour, also in tests', async () => {
    const { app } = setup();
    const cookie = await signUp(app);
    for (let i = 0; i < 3; i++) await resend(app, cookie).expect(200);
    const res = await resend(app, cookie);
    expect(res.status).toBe(429);
    expect(res.body).toEqual({ error: 'Too many links asked for, try again later' });
  });
});

describe('POST /login', () => {
  it('signs the browser in with a new session', async () => {
    const { app, sessions } = setup();
    const first = await signUp(app);
    const res = await request(app)
      .post('/auth/login')
      .send({ email: ADA.email, password: ADA.password });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Login successful' });
    expect(sessionCookie(res)).not.toBe(first);
    expect(sessions.rows.size).toBe(2);
    await request(app).get('/auth/me').set('Cookie', sessionCookie(res)).expect(200);
  });

  it("ends the session the browser had, so it doesn't leave one behind", async () => {
    const { app, sessions, onSessionsEnded } = setup();
    const before = await signUp(app);
    const res = await request(app)
      .post('/auth/login')
      .set('Cookie', before)
      .send({ email: ADA.email, password: ADA.password })
      .expect(200);
    expect(sessions.rows.size).toBe(1);
    expect(onSessionsEnded).toHaveBeenCalledWith(1);
    await request(app).get('/auth/me').set('Cookie', before).expect(403);
    await request(app).get('/auth/me').set('Cookie', sessionCookie(res)).expect(200);
  });

  it('signs no one in when a password reset lands while the login checks the old one', async () => {
    const { app, store, sessions } = setup();
    await signUp(app);
    const findLogin = store.findLogin;
    store.findLogin = async (email: string) => {
      const account = await findLogin(email);
      // the reset, between reading the old hash and making the session
      await store.setPassword(1, bcrypt.hashSync('brandnew123', 4));
      await sessions.deleteForUser(1);
      return account;
    };
    const res = await request(app)
      .post('/auth/login')
      .send({ email: ADA.email, password: ADA.password });
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Invalid email or password' });
    expect(sessions.rows.size).toBe(0);
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('signs in whatever case the email is typed in', async () => {
    const { app } = setup();
    await signUp(app);
    await request(app)
      .post('/auth/login')
      .send({ email: ' Ada@TEST.com', password: ADA.password })
      .expect(200);
  });

  it('throws a generic 401 for unknown email (no enumeration)', async () => {
    const { app } = setup();
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'nobody@test.com', password: 'pass' });
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Invalid email or password' });
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('throws the same generic 401 for wrong password', async () => {
    const { app } = setup();
    await signUp(app);
    const res = await request(app)
      .post('/auth/login')
      .send({ email: ADA.email, password: 'wrong' });
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Invalid email or password' });
  });

  it('asks for a password', async () => {
    const { app } = setup();
    const res = await request(app).post('/auth/login').send({ email: ADA.email, password: '' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Password is required');
  });
});

describe('POST /logout', () => {
  it("ends the session on the server, so a copy of the cookie doesn't sign in either", async () => {
    const { app, sessions, onSessionsEnded } = setup();
    const cookie = await signUp(app);
    const res = await request(app).post('/auth/logout').set('Cookie', cookie);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Logged out successfully' });
    expect(sessions.rows.size).toBe(0);
    expect(onSessionsEnded).toHaveBeenCalledWith(1);
    await request(app).get('/auth/me').set('Cookie', cookie).expect(403);
  });

  it('has the browser drop the cookie, and only that one', async () => {
    const { app } = setup();
    const res = await request(app)
      .post('/auth/logout')
      .set('Cookie', await signUp(app));
    expect(res.headers['set-cookie']![0]).toMatch(
      /^session=; Path=\/; Expires=Thu, 01 Jan 1970 .*HttpOnly; SameSite=Lax/,
    );
    expect(res.headers['clear-site-data']).toBeUndefined();
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('still has the browser drop the cookie when ending the session fails', async () => {
    const { app, sessions } = setup();
    const cookie = await signUp(app);
    sessions.find = async () => {
      throw new Error('db down');
    };
    const res = await request(app).post('/auth/logout').set('Cookie', cookie);
    expect(res.status).toBe(500);
    expect(res.headers['set-cookie']![0]).toMatch(/^session=; Path=\/; Expires=Thu, 01 Jan 1970/);
  });

  it("leaves the account's other sessions signed in", async () => {
    const { app } = setup();
    const here = await signUp(app);
    const elsewhere = sessionCookie(
      await request(app).post('/auth/login').send({ email: ADA.email, password: ADA.password }),
    );
    await request(app).post('/auth/logout').set('Cookie', here).expect(200);
    await request(app).get('/auth/me').set('Cookie', elsewhere).expect(200);
  });

  it('answers the same without a session or with a dead one', async () => {
    const { app, onSessionsEnded } = setup();
    await request(app).post('/auth/logout').expect(200);
    await request(app).post('/auth/logout').set('Cookie', 'session=garbage').expect(200);
    expect(onSessionsEnded).not.toHaveBeenCalled();
  });
});

describe('GET /me', () => {
  it('needs a session', async () => {
    const { app } = setup();
    const res = await request(app).get('/auth/me');
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'No token provided' });
  });

  it("answers the account's id, name, email and role, nothing else", async () => {
    const { app } = setup();
    const cookie = await signUp(app, { ...ADA, school: 'UPT' });
    const res = await request(app).get('/auth/me').set('Cookie', cookie);
    expect(res.body).toEqual({ id: 1, name: 'Ada Lovelace', email: 'ada@test.com', role: 'USER' });
  });

  it("answers the app's own account answer when it gives one", async () => {
    const { app } = setup({ account: (user) => ({ id: user.id, school: user.school ?? null }) });
    const cookie = await signUp(app, { ...ADA, school: 'UPT' });
    const res = await request(app).get('/auth/me').set('Cookie', cookie);
    expect(res.body).toEqual({ id: 1, school: 'UPT' });
  });

  it('answers 404 when the account is gone', async () => {
    const { app, store } = setup();
    const cookie = await signUp(app);
    store.findById = async () => null;
    const res = await request(app).get('/auth/me').set('Cookie', cookie);
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'User not found' });
  });
});

describe('POST /forgot-password', () => {
  it('stores a 6-digit code and sends it in the language asked', async () => {
    const { app, store, sendResetCode } = setup();
    await signUp(app);
    const res = await request(app)
      .post('/auth/forgot-password')
      .send({ email: ADA.email, lang: 'ro' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'If that email exists, a reset code was sent' });
    expect(sendResetCode).toHaveBeenCalledWith(ADA.email, expect.stringMatching(/^\d{6}$/), 'ro');
    expect(store.rows[0]!.resetCode).toBe(sentCode(sendResetCode));
  });

  it('writes in the first language when none is asked', async () => {
    const { app, sendResetCode } = setup();
    await signUp(app);
    await request(app).post('/auth/forgot-password').send({ email: ADA.email }).expect(200);
    expect(sendResetCode).toHaveBeenCalledWith(ADA.email, expect.any(String), 'en');
  });

  it('gives an unknown email the same answer and sends nothing', async () => {
    const { app, sendResetCode } = setup();
    const res = await request(app).post('/auth/forgot-password').send({ email: 'nobody@test.com' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'If that email exists, a reset code was sent' });
    expect(sendResetCode).not.toHaveBeenCalled();
  });

  it('logs and swallows a failed send instead of surfacing it', async () => {
    const { app, sendResetCode } = setup();
    await signUp(app);
    sendResetCode.mockRejectedValueOnce(new Error('smtp down'));
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    await request(app).post('/auth/forgot-password').send({ email: ADA.email }).expect(200);
    expect(errSpy).toHaveBeenCalledWith(
      '[forgot-password] failed to send reset code:',
      expect.any(Error),
    );
    errSpy.mockRestore();
  });

  it('refuses a language the app has no email in', async () => {
    const { app } = setup();
    const res = await request(app)
      .post('/auth/forgot-password')
      .send({ email: ADA.email, lang: 'fr' });
    expect(res.status).toBe(400);
  });

  it('gives one email three codes an hour, with or without an account, also in tests', async () => {
    const { app } = setup();
    await signUp(app);
    for (const email of [ADA.email, 'nobody@test.com']) {
      for (let i = 0; i < 3; i++) {
        await request(app).post('/auth/forgot-password').send({ email }).expect(200);
      }
      const res = await request(app).post('/auth/forgot-password').send({ email });
      expect(res.status).toBe(429);
      expect(res.body).toEqual({ error: 'Too many codes asked for this email, try again later' });
      expect(res.headers['ratelimit-policy']).toBe('3;w=3600');
    }
    // keyed by the email, not the address the requests came from
    await request(app).post('/auth/forgot-password').send({ email: 'other@test.com' }).expect(200);
  });
});

describe('POST /reset-password', () => {
  async function withCode() {
    const parts = setup();
    const cookie = await signUp(parts.app);
    await request(parts.app).post('/auth/forgot-password').send({ email: ADA.email }).expect(200);
    return { ...parts, cookie, code: sentCode(parts.sendResetCode) };
  }

  const reset = (app: express.Express, code: string) =>
    request(app)
      .post('/auth/reset-password')
      .send({ email: ADA.email, code, password: 'newpass1' });

  it('sets the new password with the right code and ends every session', async () => {
    const { app, sessions, cookie, code, onSessionsEnded } = await withCode();
    const res = await reset(app, code);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Password reset successfully' });
    expect(res.headers['set-cookie']).toBeUndefined();
    expect(onSessionsEnded).toHaveBeenCalledWith(1);
    expect(sessions.rows.size).toBe(0);
    await request(app).get('/auth/me').set('Cookie', cookie).expect(403);
    await request(app)
      .post('/auth/login')
      .send({ email: ADA.email, password: 'newpass1' })
      .expect(200);
  });

  it('confirms the email, since the code reached its inbox', async () => {
    const { app, store, code, onEmailConfirmed } = await withCode();
    await reset(app, code).expect(200);
    expect(store.rows[0]!.emailConfirmed).toBe(true);
    expect(onEmailConfirmed).toHaveBeenCalledWith(1);
  });

  it('finds the account whatever case the email is typed in', async () => {
    const { app, code } = await withCode();
    await request(app)
      .post('/auth/reset-password')
      .send({ email: 'ADA@Test.com', code, password: 'newpass1' })
      .expect(200);
  });

  it('throws 400 for invalid or expired code', async () => {
    const { app, code } = await withCode();
    const res = await reset(app, code === '000000' ? '111111' : '000000');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid or expired code' });
  });

  it('refuses the right code after five wrong ones', async () => {
    const { app, code } = await withCode();
    const wrong = code === '000000' ? '111111' : '000000';
    for (let i = 0; i < 5; i++) await reset(app, wrong).expect(400);
    const res = await reset(app, code);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: 'This code has expired or used up its attempts, ask for a new one',
    });
  });

  it('takes the right code as the fifth try', async () => {
    const { app, code } = await withCode();
    const wrong = code === '000000' ? '111111' : '000000';
    for (let i = 0; i < 4; i++) await reset(app, wrong).expect(400);
    await reset(app, code).expect(200);
  });

  it('refuses a code past its 15 minutes', async () => {
    const { app, store, code } = await withCode();
    const expiresAt = store.rows[0]!.resetCodeExpiresAt!.getTime();
    expect(expiresAt - Date.now()).toBeGreaterThan(14 * 60 * 1000);
    expect(expiresAt - Date.now()).toBeLessThanOrEqual(15 * 60 * 1000);
    store.rows[0]!.resetCodeExpiresAt = new Date(Date.now() - 1);
    const res = await reset(app, code);
    expect(res.body).toEqual({
      error: 'This code has expired or used up its attempts, ask for a new one',
    });
  });
});

// Passwords are hashed and checked one at a time, so a burst of logins leaves
// the server's only thread free between two of them (CYB-152)
describe('a burst of logins', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('checks one password at a time, and goes on after one that fails', async () => {
    const { app } = setup();
    await signUp(app);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    let running = 0;
    let most = 0;
    let checks = 0;
    vi.spyOn(bcrypt, 'compare').mockImplementation(async (password) => {
      const first = ++checks === 1;
      most = Math.max(most, ++running);
      await new Promise((done) => setTimeout(done, 5));
      running--;
      if (first) throw new Error('broken');
      return password === ADA.password;
    });
    const answers = await Promise.all(
      Array.from({ length: 8 }, () =>
        request(app).post('/auth/login').send({ email: ADA.email, password: ADA.password }),
      ),
    );
    expect(answers.map((res) => res.status).sort()).toEqual([...Array(7).fill(200), 500]);
    expect(checks).toBe(8);
    expect(most).toBe(1);
  });
});

// Each kind of request has a limit of its own (CYB-152)
describe('the limits', () => {
  const TOO_MANY = { error: 'Too many attempts, try again later' };
  const student = (n: number) => ({
    name: `Student ${n}`,
    email: `student${n}@test.com`,
    password: 'secret123',
  });
  // `from` is the address it comes from, for an app set up as `proxied`
  const login = (app: express.Express, email: string, password: string, from?: string) => {
    const req = request(app).post('/auth/login');
    if (from) void req.set('X-Forwarded-For', from);
    return req.send({ email, password });
  };
  const statuses = async (count: number, ask: (i: number) => PromiseLike<request.Response>) => {
    const seen = [];
    for (let i = 0; i < count; i++) seen.push((await ask(i)).status);
    return seen;
  };

  // A password is hashed cheaply here: the tests below sign in hundreds of
  // times, which at the real cost takes most of a minute
  const hash = bcrypt.hash.bind(bcrypt);
  const hashSync = bcrypt.hashSync.bind(bcrypt);
  beforeEach(() => {
    vi.spyOn(bcrypt, 'hash').mockImplementation((password) => hash(password, 4));
    vi.spyOn(bcrypt, 'hashSync').mockImplementation((password) => hashSync(password, 4));
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('lets a class sign up and sign in from one address', async () => {
    const { app } = setup({ limitsInTests: true });
    const signUps = await statuses(30, (i) => request(app).post('/auth/signup').send(student(i)));
    expect(signUps).toEqual(Array(30).fill(200));
    const logins = await statuses(30, (i) =>
      request(app)
        .post('/auth/login')
        .send({ email: student(i).email, password: student(i).password }),
    );
    expect(logins).toEqual(Array(30).fill(200));
  });

  it('takes sixty sign-ups an hour per address, and a login after them', async () => {
    const { app } = setup({ limitsInTests: true });
    // a form with a mistake in it takes no turn
    const mistyped = await statuses(61, () =>
      request(app)
        .post('/auth/signup')
        .send({ ...ADA, password: 'x' }),
    );
    expect(mistyped).toEqual(Array(61).fill(400));
    // a taken email does
    await signUp(app);
    const taken = await statuses(59, () => request(app).post('/auth/signup').send(ADA));
    expect(taken).toEqual(Array(59).fill(409));
    const res = await request(app).post('/auth/signup').send(student(1));
    expect(res.status).toBe(429);
    expect(res.body).toEqual(TOO_MANY);
    expect(res.headers['ratelimit-policy']).toBe('60;w=3600');
    await request(app).post('/auth/login').send({ email: ADA.email, password: 'x' }).expect(401);
  });

  it('takes a hundred failed logins per address, whatever the emails', async () => {
    const { app } = setup({ limitsInTests: true });
    await signUp(app);
    const tries = await statuses(100, (i) => login(app, `nobody${i}@test.com`, 'x'));
    expect(tries).toEqual(Array(100).fill(401));
    // the address gets no login now, with the right password either
    const res = await login(app, ADA.email, ADA.password);
    expect(res.status).toBe(429);
    expect(res.body).toEqual(TOO_MANY);
    expect(res.headers['ratelimit-policy']).toBe('100;w=900');
    // sign-up has its own limit
    await request(app).post('/auth/signup').send(student(1)).expect(200);
  });

  it("doesn't count the right passwords as failed, and takes three hundred logins", async () => {
    const { app } = setup({ limitsInTests: true });
    await signUp(app);
    const logins = await statuses(300, () => login(app, ADA.email, ADA.password));
    expect(logins).toEqual(Array(300).fill(200));
    const res = await login(app, ADA.email, ADA.password);
    expect(res.status).toBe(429);
    expect(res.body).toEqual(TOO_MANY);
    expect(res.headers['ratelimit-policy']).toBe('300;w=900');
  });

  // Ten failed logins on the email from each of ten addresses
  const failFromTenAddresses = async (app: express.Express, email: string) => {
    for (let a = 0; a < 10; a++) {
      const tries = await statuses(10, () => login(app, email, 'wrong', `10.0.1.${a}`));
      expect(tries).toEqual(Array(10).fill(401));
    }
  };

  it('refuses an email after ten failed logins from one address, there alone', async () => {
    const { app } = setup({ limitsInTests: true, proxied: true });
    await signUp(app);
    await signUp(app, student(1));
    await statuses(10, () => login(app, ADA.email, 'wrong', '10.0.1.1'));
    // the right password too
    const res = await login(app, ADA.email, ADA.password, '10.0.1.1');
    expect(res.status).toBe(429);
    expect(res.body).toEqual(TOO_MANY);
    expect(res.headers['ratelimit-policy']).toBe('10;w=900');
    // another account signs in from there, and the owner from elsewhere,
    // however long the stranger goes on
    await login(app, student(1).email, student(1).password, '10.0.1.1').expect(200);
    await statuses(150, () => login(app, ADA.email, 'wrong', '10.0.1.1'));
    await login(app, ADA.email, ADA.password, '10.0.2.1').expect(200);
  });

  it('takes one IPv6 block as one address', async () => {
    const { app } = setup({ limitsInTests: true, proxied: true });
    await statuses(10, (i) => login(app, ADA.email, 'wrong', `2001:db8:1:1::${i + 1}`));
    await login(app, ADA.email, 'wrong', '2001:db8:1:1::ff').expect(429);
    await login(app, ADA.email, 'wrong', '2001:db9:1:1::1').expect(401);
  });

  it('refuses an email after a hundred failed logins from all addresses together', async () => {
    const { app, sendResetCode } = setup({ limitsInTests: true, proxied: true });
    await signUp(app);
    await failFromTenAddresses(app, ADA.email);
    // from an address that never failed
    const res = await login(app, ADA.email, ADA.password, '10.0.2.1');
    expect(res.status).toBe(429);
    expect(res.body).toEqual(TOO_MANY);
    expect(res.headers['ratelimit-policy']).toBe('100;w=900');
    // a reset lets the owner in
    await request(app).post('/auth/forgot-password').send({ email: ADA.email }).expect(200);
    await request(app)
      .post('/auth/reset-password')
      .send({ email: ADA.email, code: sentCode(sendResetCode), password: 'newpass1' })
      .expect(200);
    await login(app, ADA.email, 'newpass1', '10.0.2.1').expect(200);
  });

  it('answers the same for an email with no account', async () => {
    const { app } = setup({ limitsInTests: true, proxied: true });
    await failFromTenAddresses(app, 'nobody@test.com');
    const here = await login(app, 'nobody@test.com', 'wrong', '10.0.1.0');
    const elsewhere = await login(app, 'nobody@test.com', 'wrong', '10.0.2.1');
    for (const res of [here, elsewhere]) {
      expect(res.status).toBe(429);
      expect(res.body).toEqual(TOO_MANY);
    }
  });

  it('counts an email however it is typed', async () => {
    const { app } = setup({ limitsInTests: true });
    await signUp(app);
    await statuses(10, () => login(app, ADA.email, 'wrong'));
    await login(app, ` ${ADA.email.toUpperCase()} `, ADA.password).expect(429);
  });

  it('keeps nine failed logins from locking the account', async () => {
    const { app } = setup({ limitsInTests: true });
    await signUp(app);
    await statuses(9, () => login(app, ADA.email, 'wrong'));
    await login(app, ADA.email, ADA.password).expect(200);
    // the right one didn't count: one more wrong try is the tenth
    await login(app, ADA.email, 'wrong').expect(401);
    await login(app, ADA.email, ADA.password).expect(429);
  });

  it('counts no login the server failed to answer', async () => {
    const { app, store } = setup({ limitsInTests: true });
    await signUp(app);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const down = vi.spyOn(store, 'findLogin').mockRejectedValue(new Error('database down'));
    const tries = await statuses(100, () => login(app, ADA.email, ADA.password));
    expect(tries).toEqual(Array(100).fill(500));
    down.mockRestore();
    await login(app, ADA.email, ADA.password).expect(200);
  });

  it("keeps a refused email's tries and badly formed ones off the address", async () => {
    const { app } = setup({ limitsInTests: true });
    await signUp(app);
    await statuses(10, () => login(app, 'nobody@test.com', 'wrong'));
    const refused = await statuses(60, () => login(app, 'nobody@test.com', 'wrong'));
    expect(refused).toEqual(Array(60).fill(429));
    const malformed = await statuses(60, () => login(app, 'not an email', 'wrong'));
    expect(malformed).toEqual(Array(60).fill(400));
    await login(app, ADA.email, ADA.password).expect(200);
  });

  it('still sends a reset code to a refused email, and the reset lets it sign in', async () => {
    const { app, sendResetCode } = setup({ limitsInTests: true });
    await signUp(app);
    await statuses(10, () => login(app, ADA.email, 'wrong'));
    await login(app, ADA.email, ADA.password).expect(429);

    await request(app).post('/auth/forgot-password').send({ email: ADA.email }).expect(200);
    await request(app)
      .post('/auth/reset-password')
      .send({ email: ADA.email, code: sentCode(sendResetCode), password: 'newpass1' })
      .expect(200);
    await login(app, ADA.email, 'newpass1').expect(200);
  });

  it('keeps a refused email refused after a reset that failed', async () => {
    const { app } = setup({ limitsInTests: true });
    await signUp(app);
    await statuses(10, () => login(app, ADA.email, 'wrong'));
    await request(app).post('/auth/forgot-password').send({ email: ADA.email }).expect(200);
    await request(app)
      .post('/auth/reset-password')
      .send({ email: ADA.email, code: '000000', password: 'newpass1' })
      .expect(400);
    await login(app, ADA.email, ADA.password).expect(429);
  });

  it('stops a flood of forgot, of reset and of confirm, each by itself', async () => {
    const { app } = setup({ limitsInTests: true });
    const forgot = (i: number) =>
      request(app)
        .post('/auth/forgot-password')
        .send({ email: `nobody${i}@test.com` });
    const reset = () =>
      request(app)
        .post('/auth/reset-password')
        .send({ email: 'nobody@test.com', code: '123456', password: 'newpass1' });
    const confirm = () =>
      request(app)
        .post('/auth/confirm-email')
        .send({ token: 'a'.repeat(43) });

    expect(await statuses(30, forgot)).toEqual(Array(30).fill(200));
    const refused = await forgot(30);
    expect(refused.status).toBe(429);
    expect(refused.body).toEqual(TOO_MANY);
    expect(refused.headers['ratelimit-policy']).toBe('30;w=900');

    expect(await statuses(30, reset)).toEqual(Array(30).fill(400));
    expect((await reset()).headers['ratelimit-policy']).toBe('30;w=900');
    await reset().expect(429);

    expect(await statuses(60, confirm)).toEqual(Array(60).fill(400));
    const late = await confirm();
    expect(late.status).toBe(429);
    expect(late.headers['ratelimit-policy']).toBe('60;w=900');

    // none of them took a login's or a sign-up's turn
    await login(app, ADA.email, 'x').expect(401);
    await request(app).post('/auth/signup').send(ADA).expect(200);
  });

  it("follows the app's rule for tests", async () => {
    const { app } = setup();
    for (let i = 0; i < 11; i++) {
      await request(app).post('/auth/login').send({ email: ADA.email, password: 'x' }).expect(401);
    }
  });
});
