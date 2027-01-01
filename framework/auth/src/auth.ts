import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router, type Request, type Response, type NextFunction } from 'express';
import type { ZodType } from 'zod';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { ipKeyGenerator, type makeLimiter } from '@cyberstars-framework/server-kit/rate-limit';
import { validateBody } from '@cyberstars-framework/server-kit/validate';
import {
  confirmEmailSchema,
  forgotPasswordSchema,
  loginSchema,
  resendConfirmationSchema,
  resetPasswordSchema,
} from './schemas.js';
import './request.js';

export type { SessionUser } from './request.js';

// The cookie that carries the session token, read through req.cookies, so the
// app parses cookies (cookie-parser) before the checks run. Over HTTPS it takes
// the __Host- prefix: the browser then keeps it only when it is Secure, for the
// whole site and set by the site itself, never by a subdomain. Over plain HTTP
// (development, tests) the browser would refuse a prefixed cookie
export function sessionCookieName(secureCookie: boolean): string {
  return secureCookie ? '__Host-session' : 'session';
}

// What the package knows of an account
export interface AuthUser<Role extends string = string> {
  id: number;
  name: string;
  email: string;
  role: Role;
}

// What sign-up needs at least; an app's form may ask for more
export interface SignupFields {
  name: string;
  email: string;
  password: string;
}

// The app's own user records, which the package reaches only through these.
// The user table stays the app's: every feature of the app hangs off it
export interface UserStore<
  Role extends string,
  User extends AuthUser<Role>,
  Signup extends SignupFields,
> {
  // Makes an account from the sign-up form, its password already hashed, with
  // the role the app gives a new account; null when the email is taken
  create(fields: Omit<Signup, 'password'> & { passwordHash: string }): Promise<number | null>;
  // What a login needs of the account with this email, null when none has it
  findLogin(email: string): Promise<{ id: number; passwordHash: string } | null>;
  // The account, for the account answer; null when it is gone
  findById(id: number): Promise<User | null>;
  // The account's role, null when the account is gone
  role(id: number): Promise<Role | null>;
  // The account's password hash, null when the account is gone
  passwordHash(id: number): Promise<string | null>;
  // Keeps a new password hash and clears any reset code, in one write
  setPassword(id: number, passwordHash: string): Promise<void>;
  // Gives the account with this email a new reset code with all its tries;
  // false when no account has the email
  setResetCode(email: string, code: string, expiresAt: Date): Promise<boolean>;
  // Takes one of the live reset code's tries in a single write, so guesses
  // sent at once can't all read the same count; false when the code expired,
  // has no tries left, or the email has none
  takeResetAttempt(email: string, maxAttempts: number): Promise<boolean>;
  // The account whose live reset code this is, null when none
  findResetCode(email: string, code: string): Promise<number | null>;
  // Keeps the hash of a new email confirmation token for the account, until
  // `expiresAt`, in place of any earlier one, whose link stops working
  setConfirmToken(id: number, tokenHash: string, expiresAt: Date): Promise<void>;
  // Confirms the email of the account whose live token this is and clears the
  // token, in one write, so a link works once; the account's id, null when no
  // live token has this hash
  confirmEmail(tokenHash: string): Promise<number | null>;
  // Confirms the account's email without a link: a reset code reached its inbox
  markEmailConfirmed(id: number): Promise<void>;
  // The account's email while it isn't confirmed, null once it is or when the
  // account is gone
  unconfirmedEmail(id: number): Promise<string | null>;
}

// A session as the app keeps it: its account, the hash of its secret (never
// the secret itself), when it was made and when it was last seen in use
export interface StoredSession<Role extends string = string> {
  userId: number;
  secretHash: string;
  createdAt: Date;
  lastSeenAt: Date;
  // The account's role now, read with the session, which sets its lifetime
  role: Role;
}

// The app's own session records. Deleting the account deletes its sessions
export interface SessionStore<Role extends string> {
  // Keeps a new session, last seen when it was made
  create(session: {
    id: string;
    userId: number;
    secretHash: string;
    createdAt: Date;
  }): Promise<void>;
  // The session with this id, null when there is none
  find(id: string): Promise<StoredSession<Role> | null>;
  // Moves the time the session was last seen in use
  touch(id: string, lastSeenAt: Date): Promise<void>;
  // Ends one session; nothing when it is gone already
  delete(id: string): Promise<void>;
  // Ends every session of the account
  deleteForUser(userId: number): Promise<void>;
  // Ends the sessions last seen before `lastSeenBefore` or made before
  // `createdBefore`; returns how many
  deleteExpired(lastSeenBefore: Date, createdBefore: Date): Promise<number>;
}

// How long a session lasts: `idleMs` after it was last used, and `absoluteMs`
// after the login however much it is used, whichever comes first
export interface SessionLifetime {
  idleMs: number;
  absoluteMs: number;
}

export interface AuthOptions<
  Role extends string,
  User extends AuthUser<Role>,
  Signup extends SignupFields,
  Lang extends string,
> {
  store: UserStore<Role, User, Signup>;
  sessions: SessionStore<Role>;
  // Which roles may pass requireAdmin
  isAdmin: (role: Role) => boolean;
  // Which roles get the `short` lifetime: the accounts the app finds the most
  // valuable to steal
  shortSession: (role: Role) => boolean;
  // How long a session lasts: `short` for a role shortSession names, `user`
  // for every other account
  lifetimes: { user: SessionLifetime; short: SessionLifetime };
  // Sends the cookie over HTTPS only, under the __Host- prefix
  secureCookie: boolean;
  // Hears that sessions of an account just ended (a logout, a password change
  // or reset), to close what the app keeps open for them; whatever still has a
  // session gets back in
  onSessionsEnded?: (userId: number) => void;
  // The sign-up form, with the app's own rules (schemas.ts has the package's
  // for the email and the password); what it adds goes to store.create
  signupSchema: ZodType<Signup>;
  // The languages a reset email can be asked in, the first when none is
  emailLanguages: readonly [Lang, ...Lang[]];
  // Sends a reset code, valid for 15 minutes, in the language asked
  sendResetCode: (to: string, code: string, lang: Lang) => Promise<void>;
  // Sends the link that confirms an account's email, valid for 24 hours, in
  // the language asked; the app builds the link from the token
  sendConfirmLink: (to: string, token: string, lang: Lang) => Promise<void>;
  // Hears that an account's email was just confirmed, to tell its open pages
  onEmailConfirmed?: (userId: number) => void;
  // The account answer (GET /me): the app's own from the account, or the
  // account's id, name, email and role
  account?: (user: User) => unknown;
  // Makes the routes' rate limits: the app's own (server-kit's makeLimiter),
  // so they follow its rule for tests
  limiter: ReturnType<typeof makeLimiter>;
}

// A session token is `<id>.<secret>`, both random (CSPRNG) and base64url: the
// id finds the session (128 bits) and the secret proves it (256 bits). The app
// keeps only the secret's SHA-256, so a leak of its sessions signs no one in
const ID_BYTES = 16;
const SECRET_BYTES = 32;
const TOKEN_SHAPE = /^([A-Za-z0-9_-]{22})\.([A-Za-z0-9_-]{43})$/;

// A session in use is seen again (its idle time starts over and its cookie is
// set again) at most this often, so a busy session writes once an hour, not on
// every request
const SEEN_EVERY_MS = 60 * 60 * 1000;

// Kept in one place because the dummy-hash timing defense below only works if
// every hash (real and throwaway) uses the same cost.
const BCRYPT_COST = 10;

// How long a reset code lasts
const RESET_CODE_MINUTES = 15;

// Tries one reset code gets, from all IPs together; with three codes an hour
// per email an account faces at most 15 guesses an hour
const MAX_RESET_ATTEMPTS = 5;

// An email confirmation link: a random token (256 bits, base64url) of which
// the app keeps only the SHA-256, valid this long
const CONFIRM_TOKEN_BYTES = 32;
const CONFIRM_LINK_HOURS = 24;

// The limits per address (CYB-152), each request's own so one never uses up
// another's, sized for a class behind one school address. Every sign-up sends
// an email, so an hour holds this many
const SIGNUPS_PER_HOUR = 60;
// The rest count over this long
const LIMIT_WINDOW_MS = 15 * 60 * 1000;
// Failed logins, a right password costing nothing. Past it the address gets no
// login at all until the window ends, so it holds a class's typos: thirty
// students with three wrong tries each
const FAILED_LOGINS_PER_ADDRESS = 100;
// Failed logins on one email from one address. Past it only that address is
// refused, so a stranger's wrong passwords don't keep the owner out
const FAILED_LOGINS_PER_ACCOUNT_AND_ADDRESS = 10;
// Failed logins on one email, from all addresses together: what a guesser
// with many addresses gets. One address adds at most ten, so it takes ten of
// them to refuse the owner too
const FAILED_LOGINS_PER_ACCOUNT = 100;
// Every login checks a password, which keeps the server busy for a moment, so
// the right ones have a ceiling too, far above a class's
const LOGINS_PER_ADDRESS = 300;
// A class confirms its emails from the lab it signed up in
const CONFIRMATIONS_PER_ADDRESS = 60;
// The reset is limited per email (three codes an hour, five tries a code), so
// per address forgot and reset only stop floods
const RESET_REQUESTS_PER_ADDRESS = 30;

// Accounts and sessions: a random token in an httpOnly cookie, kept by the app
// as a session row and checked on every request. An app creates one with its
// user and session stores, its admin rule, its session lifetimes with the
// roles that get the short one, and its sign-up form, and mounts `router` for
// sign-up, login, logout, the password reset, the email confirmation and the
// account answer. The routes throw AppError, so the app mounts server-kit's
// errorHandler after them.
export function createAuth<
  Role extends string,
  User extends AuthUser<Role>,
  Signup extends SignupFields,
  Lang extends string,
>(options: AuthOptions<Role, User, Signup, Lang>) {
  const { store, sessions, lifetimes, secureCookie, limiter } = options;
  const cookieName = sessionCookieName(secureCookie);
  const cookieOptions = {
    httpOnly: true,
    secure: secureCookie,
    sameSite: 'lax',
    path: '/',
  } as const;

  // A throwaway hash compared against when the email is unknown. Running one
  // bcrypt comparison on every login keeps response timing the same whether
  // or not the account exists, so timing can't be used to enumerate users.
  const DUMMY_PASSWORD_HASH = bcrypt.hashSync(crypto.randomUUID(), BCRYPT_COST);

  // Hashing and checking a password keeps the server's only thread busy for
  // about a tenth of a second, and many started together run back to back with
  // nothing else getting a turn, the async ones too. So they wait in one line,
  // and between two of them every other request moves on
  let lastInLine: Promise<unknown> = Promise.resolve();
  function inLine<T>(work: () => Promise<T>): Promise<T> {
    const done = lastInLine.then(work);
    lastInLine = done.catch(() => {});
    return done;
  }

  function hashPassword(password: string): Promise<string> {
    return inLine(() => bcrypt.hash(password, BCRYPT_COST));
  }

  function passwordMatches(password: string, hash: string): Promise<boolean> {
    return inLine(() => bcrypt.compare(password, hash));
  }

  function hashSecret(secret: string): string {
    return crypto.createHash('sha256').update(secret).digest('hex');
  }

  // A language the emails come in, the first when the page sent none or another
  function languageOf(lang: string | undefined): Lang {
    return options.emailLanguages.find((l) => l === lang) ?? options.emailLanguages[0];
  }

  function lifetimeOf(role: Role): SessionLifetime {
    return options.shortSession(role) ? lifetimes.short : lifetimes.user;
  }

  // How long the cookie of a session seen at `seenAt` should last: until its
  // idle time runs out, or its absolute end when that comes first
  function cookieMaxAge(
    createdAt: number,
    seenAt: number,
    { idleMs, absoluteMs }: SessionLifetime,
  ) {
    return Math.min(idleMs, createdAt + absoluteMs - seenAt);
  }

  // The live session a token stands for, or null when the token is missing,
  // malformed or wrong, or its session ended, timed out or is gone. One that
  // timed out is deleted here; a wrong secret deletes nothing, so knowing an id
  // alone can't end someone's session
  async function liveSession(token: string | null | undefined) {
    const match = token ? TOKEN_SHAPE.exec(token) : null;
    if (!match) return null;
    const [, id, secret] = match as unknown as [string, string, string];
    const session = await sessions.find(id);
    if (!session) return null;
    const expected = Buffer.from(session.secretHash, 'hex');
    const given = Buffer.from(hashSecret(secret), 'hex');
    if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;
    const lifetime = lifetimeOf(session.role);
    const now = Date.now();
    const createdAt = session.createdAt.getTime();
    const lastSeenAt = session.lastSeenAt.getTime();
    if (now >= Math.min(lastSeenAt + lifetime.idleMs, createdAt + lifetime.absoluteMs)) {
      await sessions.delete(id);
      return null;
    }
    return { id, token: token!, userId: session.userId, createdAt, lastSeenAt, lifetime };
  }

  // The user a session token signs in, or null. The WebSockets ask it with the
  // cookie of their upgrade request; it doesn't count as use, since a socket
  // can't set the cookie again
  async function sessionUserId(token: string | null | undefined): Promise<number | null> {
    return (await liveSession(token))?.userId ?? null;
  }

  // The user a request's session signs in, or null. A session last seen an hour
  // ago or more is seen now: its idle time starts over, and its cookie is set
  // again to last as long as the session can. The cookie of a session that
  // ended, timed out or never was is cleared, so the browser stops sending it
  // and the app takes it for a guest again
  async function requestUserId(req: Request, res: Response): Promise<number | null> {
    const token = req.cookies?.[cookieName];
    const session = await liveSession(token);
    if (!session) {
      if (token) res.clearCookie(cookieName, cookieOptions);
      return null;
    }
    const now = Date.now();
    if (now - session.lastSeenAt >= SEEN_EVERY_MS) {
      await sessions.touch(session.id, new Date(now));
      res.cookie(cookieName, session.token, {
        ...cookieOptions,
        maxAge: cookieMaxAge(session.createdAt, now, session.lifetime),
      });
    }
    return session.userId;
  }

  // Starts a new session for the account and signs this browser in with it.
  // A login passes the password hash it checked: a password change or reset
  // that lands while the login runs deletes the sessions before this one is
  // made, so the hash is read again once it is, and the session is dropped
  // when the password moved on
  async function startSession(
    res: Response,
    userId: number,
    checkedPasswordHash?: string,
  ): Promise<void> {
    const role = await store.role(userId);
    if (role === null) throw new AppError(404, 'User not found');
    const id = crypto.randomBytes(ID_BYTES).toString('base64url');
    const secret = crypto.randomBytes(SECRET_BYTES).toString('base64url');
    const now = Date.now();
    await sessions.create({ id, userId, secretHash: hashSecret(secret), createdAt: new Date(now) });
    if (
      checkedPasswordHash !== undefined &&
      (await store.passwordHash(userId)) !== checkedPasswordHash
    ) {
      await sessions.delete(id);
      throw new AppError(401, 'Invalid email or password');
    }
    res.cookie(cookieName, `${id}.${secret}`, {
      ...cookieOptions,
      maxAge: cookieMaxAge(now, now, lifetimeOf(role)),
    });
  }

  // Ends the session this browser is signed in with, if any. A login ends it
  // too before it starts a new one, so a browser never leaves one behind
  async function endSession(req: Request): Promise<void> {
    const session = await liveSession(req.cookies?.[cookieName]);
    if (!session) return;
    await sessions.delete(session.id);
    options.onSessionsEnded?.(session.userId);
  }

  // Sets a new password and ends every session of the account, and the app
  // hears of it. The session that made a change in Settings starts a new one
  // after (startSession), so it alone stays signed in
  async function setPassword(userId: number, newPassword: string): Promise<void> {
    await store.setPassword(userId, await hashPassword(newPassword));
    await sessions.deleteForUser(userId);
    options.onSessionsEnded?.(userId);
  }

  // Gives the account a new confirmation link and sends it. The token is kept
  // before the answer goes; the email is sent outside the request path, so a
  // mail provider that is down fails neither the sign-up nor the resend
  async function sendConfirmation(userId: number, email: string, lang: Lang): Promise<void> {
    const token = crypto.randomBytes(CONFIRM_TOKEN_BYTES).toString('base64url');
    const expiresAt = new Date(Date.now() + CONFIRM_LINK_HOURS * 60 * 60 * 1000);
    await store.setConfirmToken(userId, hashSecret(token), expiresAt);
    void options.sendConfirmLink(email, token, lang).catch((err) => {
      console.error('[confirm-email] failed to send the link:', err);
    });
  }

  // Deletes the sessions past the longest lifetime; the app runs it now and
  // then. A shorter one is deleted when its next request finds it timed out
  function deleteExpiredSessions(): Promise<number> {
    const now = Date.now();
    const idleMs = Math.max(lifetimes.user.idleMs, lifetimes.short.idleMs);
    const absoluteMs = Math.max(lifetimes.user.absoluteMs, lifetimes.short.absoluteMs);
    return sessions.deleteExpired(new Date(now - idleMs), new Date(now - absoluteMs));
  }

  // For a change the account's owner makes while signed in (a new password or
  // email): throws unless the password is the account's
  async function checkCurrentPassword(userId: number, password: string): Promise<void> {
    const hash = await store.passwordHash(userId);
    if (hash === null) throw new AppError(404, 'User not found');
    if (!(await passwordMatches(password, hash))) {
      throw new AppError(401, 'Current password is incorrect');
    }
  }

  // A session that ended, timed out or never was gets the same answer as one
  // whose cookie expired in the browser
  async function authenticateToken(req: Request, res: Response, next: NextFunction): Promise<void> {
    if (!req.cookies?.[cookieName]) {
      res.status(401).json({ error: 'No token provided' });
      return;
    }

    try {
      const id = await requestUserId(req, res);
      if (id === null) {
        res.status(403).json({ error: 'Invalid token' });
        return;
      }
      req.user = { id };
      next();
    } catch (err) {
      next(err);
    }
  }

  // A session that ended, timed out or never was continues as a guest
  async function optionalAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = await requestUserId(req, res);
      if (id !== null) req.user = { id };
      next();
    } catch (err) {
      next(err);
    }
  }

  // Must run AFTER authenticateToken. The role is never in the cookie (its
  // token is random, with nothing in it); the store reads it fresh by the
  // signed-in user's id, so a tampered client or cookie cannot escalate.
  async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const role = await store.role(req.user!.id);
      if (role === null || !options.isAdmin(role)) {
        res.status(403).json({ error: 'Admin access required' });
        return;
      }
      next();
    } catch (err) {
      next(err);
    }
  }

  const tooMany = { error: 'Too many attempts, try again later' };

  const signupLimiter = limiter({
    windowMs: 60 * 60 * 1000,
    limit: SIGNUPS_PER_HOUR,
    message: tooMany,
  });

  const loginLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: LOGINS_PER_ADDRESS,
    message: tooMany,
  });

  // What the limits on failed logins count: a wrong email or password alone. A
  // right password costs nothing, and neither does an answer that says nothing
  // about the password: a server error, a badly formed email or a 429
  const failedLoginsOnly = {
    skipSuccessfulRequests: true,
    requestWasSuccessful: (_req: Request, res: Response) => res.statusCode !== 401,
  };

  const failedLoginLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: FAILED_LOGINS_PER_ADDRESS,
    ...failedLoginsOnly,
    message: tooMany,
  });

  // The two limits on one email count it as typed, whether or not an account
  // uses it, so the answer never tells. Past one even the right password is
  // refused, until the window ends or the password is reset, which clears both
  // counts. They run after validation, so the email is always there

  // From one address. It comes first, so what it refuses never reaches the
  // count of all addresses
  const emailAndAddress = (req: Request) => `${ipKeyGenerator(req.ip ?? '')} ${req.body.email}`;
  const accountAddressLoginLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: FAILED_LOGINS_PER_ACCOUNT_AND_ADDRESS,
    ...failedLoginsOnly,
    keyGenerator: emailAndAddress,
    message: tooMany,
  });

  // From all addresses together
  const accountLoginLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: FAILED_LOGINS_PER_ACCOUNT,
    ...failedLoginsOnly,
    keyGenerator: (req) => req.body.email,
    message: tooMany,
  });

  const confirmEmailLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: CONFIRMATIONS_PER_ADDRESS,
    message: tooMany,
  });

  // Forgot and reset each get their own, so typing codes never keeps a new
  // code from being asked for
  const forgotPasswordLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: RESET_REQUESTS_PER_ADDRESS,
    message: tooMany,
  });
  const resetPasswordLimiter = limiter({
    windowMs: LIMIT_WINDOW_MS,
    limit: RESET_REQUESTS_PER_ADDRESS,
    message: tooMany,
  });

  // Keyed by the email, not the IP: three reset codes an hour per address from
  // all IPs together, counted whether or not an account uses it so the answer
  // never tells. Runs after validation, so the email is always there. On in
  // tests too, since they check the limit
  const resetCodeLimiter = limiter({
    windowMs: 60 * 60 * 1000,
    limit: 3,
    alsoInTests: true,
    keyGenerator: (req) => req.body.email,
    message: { error: 'Too many codes asked for this email, try again later' },
  });

  // Three confirmation links an hour per account, keyed by the signed-in user,
  // so a page left open can't fill someone's inbox. On in tests too
  const confirmLinkLimiter = limiter({
    windowMs: 60 * 60 * 1000,
    limit: 3,
    alsoInTests: true,
    keyGenerator: (req) => String(req.user!.id),
    message: { error: 'Too many links asked for, try again later' },
  });

  const router = Router();

  // What the account routes answer is about one account and never to be kept by
  // a browser or a proxy
  router.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  // The new account works at once; its email waits for the link sent to it,
  // written in the page's language (`lang` beside the form, which the app's
  // form needn't name: it is read before the form strips what it doesn't)
  router.post(
    '/signup',
    (req, res, next) => {
      res.locals.lang = typeof req.body?.lang === 'string' ? req.body.lang : undefined;
      next();
    },
    validateBody(options.signupSchema),
    // After validation, so a mistyped form takes no turn of the class's. A
    // taken email does, so nobody can try emails without end
    signupLimiter,
    async (req, res) => {
      const { password, ...fields } = req.body as Signup;
      const id = await store.create({ ...fields, passwordHash: await hashPassword(password) });
      if (id === null) throw new AppError(409, 'User already exists');
      await endSession(req);
      await startSession(res, id);
      // The account and its session are made by now, so a link that can't be
      // kept fails not the sign-up: the banner asks for a new one
      await sendConfirmation(id, fields.email, languageOf(res.locals.lang)).catch((err) => {
        console.error('[confirm-email] failed to keep the link at sign-up:', err);
      });
      res.json({ message: 'User created successfully' });
    },
  );

  // The link from the email. It needs no session, since it is often opened on
  // another device than the one that signed up
  router.post(
    '/confirm-email',
    confirmEmailLimiter,
    validateBody(confirmEmailSchema),
    async (req, res) => {
      const { token } = req.body as { token: string };
      const id = await store.confirmEmail(hashSecret(token));
      if (id === null) throw new AppError(400, 'This link has expired or was already used');
      options.onEmailConfirmed?.(id);
      res.json({ message: 'Email confirmed' });
    },
  );

  // A new link for the signed-in account, the earlier one no longer working
  router.post(
    '/confirm-email/resend',
    authenticateToken,
    validateBody(resendConfirmationSchema(options.emailLanguages)),
    confirmLinkLimiter,
    async (req, res) => {
      const { lang } = req.body as { lang?: Lang };
      const email = await store.unconfirmedEmail(req.user!.id);
      if (email === null) throw new AppError(409, 'Email already confirmed');
      await sendConfirmation(req.user!.id, email, languageOf(lang));
      res.json({ message: 'Confirmation link sent' });
    },
  );

  router.post(
    '/login',
    loginLimiter,
    failedLoginLimiter,
    validateBody(loginSchema),
    accountAddressLoginLimiter,
    accountLoginLimiter,
    async (req, res) => {
      const { email, password } = req.body as { email: string; password: string };
      const account = await store.findLogin(email);

      // One generic message for both "no such email" and "wrong password" so the
      // response never reveals which accounts exist (user enumeration).
      const valid = await passwordMatches(password, account?.passwordHash ?? DUMMY_PASSWORD_HASH);
      if (!account || !valid) {
        throw new AppError(401, 'Invalid email or password');
      }

      await endSession(req);
      await startSession(res, account.id, account.passwordHash);
      res.json({ message: 'Login successful' });
    },
  );

  // Ends this browser's session on the server, so a copy of its cookie signs no
  // one in either, and has the browser drop the cookie. The cookie goes first,
  // so a failed delete still signs this browser out. The account's other
  // sessions, on other devices, stay signed in
  router.post('/logout', async (req, res) => {
    res.clearCookie(cookieName, cookieOptions);
    await endSession(req);
    res.json({ message: 'Logged out successfully' });
  });

  router.post(
    '/forgot-password',
    forgotPasswordLimiter,
    validateBody(forgotPasswordSchema(options.emailLanguages)),
    resetCodeLimiter,
    async (req, res) => {
      const { email, lang } = req.body as { email: string; lang?: Lang };
      const code = crypto.randomInt(100_000, 999_999).toString();
      const expiresAt = new Date(Date.now() + RESET_CODE_MINUTES * 60 * 1000);
      if (await store.setResetCode(email, code, expiresAt)) {
        // Send outside the request path: keeps response timing for known vs
        // unknown emails close (no awaited email round-trip), and a
        // mail-provider failure doesn't 500 the request or strand the reset
        // code already stored.
        void options.sendResetCode(email, code, lang ?? options.emailLanguages[0]).catch((err) => {
          console.error('[forgot-password] failed to send reset code:', err);
        });
      }
      res.json({ message: 'If that email exists, a reset code was sent' });
    },
  );

  router.post(
    '/reset-password',
    resetPasswordLimiter,
    validateBody(resetPasswordSchema),
    async (req, res) => {
      const { email, code, password } = req.body as {
        email: string;
        code: string;
        password: string;
      };
      // Every try takes one, the right one too, so the right code after five
      // wrong ones is refused as well
      if (!(await store.takeResetAttempt(email, MAX_RESET_ATTEMPTS))) {
        throw new AppError(400, 'This code has expired or used up its attempts, ask for a new one');
      }
      const id = await store.findResetCode(email, code);
      if (id === null) {
        throw new AppError(400, 'Invalid or expired code');
      }
      await setPassword(id, password);
      // The reset ended every session and started none, so the owner logs in
      // next: the failed logins that came before, from all addresses together
      // and from this one, no longer count against them
      await accountLoginLimiter.resetKey(email);
      await accountAddressLoginLimiter.resetKey(emailAndAddress(req));
      // The code reached the inbox, which is all a confirmation link proves
      await store.markEmailConfirmed(id);
      options.onEmailConfirmed?.(id);
      res.json({ message: 'Password reset successfully' });
    },
  );

  router.get('/me', authenticateToken, async (req, res) => {
    const user = await store.findById(req.user!.id);
    if (!user) throw new AppError(404, 'User not found');
    const { id, name, email, role } = user;
    res.json(options.account ? await options.account(user) : { id, name, email, role });
  });

  return {
    router,
    cookieName,
    authenticateToken,
    optionalAuth,
    requireAdmin,
    sessionUserId,
    startSession,
    setPassword,
    checkCurrentPassword,
    deleteExpiredSessions,
  };
}
