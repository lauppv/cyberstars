import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { EventEmitter } from 'node:events';
import type { IncomingMessage } from 'http';
import type { WebSocket } from 'ws';

process.env.DB_USER = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'test';
process.env.DB_PASSWORD = 'test';

const mockRun = vi.fn();

// A run that names its lesson goes through the hidden part (harness.test.ts
// covers the wrapping itself).
const mockProgramForRun = vi.fn((code: string, _language: string, lesson: unknown) =>
  lesson ? `wrapped: ${code}` : code,
);
vi.mock('./harness.js', () => ({
  programForRun: (code: string, language: string, lesson: unknown) =>
    mockProgramForRun(code, language, lesson),
}));

const openSessionMock = vi.fn();
const closeSessionMock = vi.fn();
const sessionOwnersMock = vi.fn((): string[] => []);
const destroyOwnerMock = vi.fn();
vi.mock('./sandbox.js', () => ({
  sandbox: {
    run: (...args: unknown[]) => mockRun(...args),
    openSession: (...args: unknown[]) => openSessionMock(...args),
    closeSession: (...args: unknown[]) => closeSessionMock(...args),
    sessionOwners: () => sessionOwnersMock(),
    destroyOwner: (...args: unknown[]) => destroyOwnerMock(...args),
  },
}));

// A project's reference solution, read from disk by the real loader
vi.mock('./project-files.js', () => ({
  projectSolution: (language: string, slug: string, lang: string) =>
    language === 'python' && slug === 'league-table' ? `solution-${lang}` : null,
}));

const registerUserSocketMock = vi.fn();
const unregisterUserSocketMock = vi.fn();
vi.mock('./ws-user.js', () => ({
  registerUserSocket: (...args: unknown[]) => registerUserSocketMock(...args),
  unregisterUserSocket: (...args: unknown[]) => unregisterUserSocketMock(...args),
}));

const getRoleMock = vi.fn();
vi.mock('../repositories/user.repository.js', () => ({
  getRole: (...args: unknown[]) => getRoleMock(...args),
}));

// The upgrade's session check; by default a token signs in whoever it names
const sessionUserIdMock = vi.fn();
vi.mock('./auth.js', () => ({
  auth: {
    cookieName: 'session',
    sessionUserId: (...args: unknown[]) => sessionUserIdMock(...args),
  },
}));

// A stand-in WebSocketServer that hands the upgrade straight to the connection
// handler, so the upgrade router can be driven without real sockets.
vi.mock('ws', async (importOriginal) => {
  const actual = await importOriginal<typeof import('ws')>();
  const { EventEmitter: EE } = await import('node:events');
  class FakeWebSocketServer extends EE {
    close = vi.fn();
    handleUpgrade(
      req: unknown,
      _socket: unknown,
      _head: unknown,
      cb: (ws: unknown, req: unknown) => void,
    ) {
      cb(upgradedSocket, req);
    }
  }
  return { ...actual, WebSocketServer: FakeWebSocketServer };
});

/** The socket the faked WebSocketServer hands to the connection handlers. */
let upgradedSocket: { close: ReturnType<typeof vi.fn>; emit: (event: string) => void };

const {
  parseTokenCookie,
  tryStartRun,
  endRun,
  startCodeRun,
  handleConnection,
  handlePresenceConnection,
  attachRunWebSocket,
  resolveOwner,
  extractIp,
} = await import('./ws-run.js');

const { GUEST_RUN_BUDGET, recordGuestRun } = await import('./guest-budget.service.js');
const { config } = await import('../config/index.js');
const { PREVIEW_FEATURES } = await import('@cyberstars/shared/features');

class FakeWs extends EventEmitter {
  OPEN = 1;
  readyState = 1;
  send = vi.fn();
  close = vi.fn();
}

// The network socket of an upgrade. Its 'error' with no listener throws, as it
// would crash the server.
function fakeSocket() {
  return Object.assign(new EventEmitter(), { write: vi.fn(), destroy: vi.fn() });
}

// A guest id shaped like the ones the server hands out, the same for the same label
const guestIds = new Map<string, string>();
function gid(label: string): string {
  if (!guestIds.has(label)) guestIds.set(label, crypto.randomUUID());
  return guestIds.get(label)!;
}

function fakeReq(cookie?: string, ip = '127.0.0.1'): IncomingMessage {
  return {
    headers: cookie ? { cookie } : {},
    socket: { remoteAddress: ip },
  } as unknown as IncomingMessage;
}

// A session token the faked session check reads the user from
const token = (id: number) => `user-${id}`;

beforeEach(() => {
  vi.clearAllMocks();
  mockRun.mockResolvedValue(undefined);
  sessionUserIdMock.mockImplementation(async (t: string | null) =>
    t?.startsWith('user-') ? Number(t.slice('user-'.length)) : null,
  );
});

// lets the upgrade's async session check finish
const settle = () => new Promise((r) => setImmediate(r));

describe('parseTokenCookie', () => {
  it('returns null when no header', () => {
    expect(parseTokenCookie(undefined)).toBeNull();
  });
  it('extracts the token among other cookies', () => {
    expect(parseTokenCookie('a=1; session=abc123; b=2')).toBe('abc123');
  });
  it('returns null when token cookie absent', () => {
    expect(parseTokenCookie('a=1; token=abc123; b=2')).toBeNull();
  });
  it('skips malformed cookie parts that have no = separator', () => {
    expect(parseTokenCookie('flag; session=abc123')).toBe('abc123');
  });
});

describe('extractIp', () => {
  const forwardedReq = {
    headers: { 'x-forwarded-for': '1.2.3.4, 5.6.7.8' },
    socket: { remoteAddress: '127.0.0.1' },
  } as unknown as IncomingMessage;

  it('on production, takes the hop nginx appended, not one the client wrote', () => {
    Object.assign(config, { isProduction: true });
    try {
      expect(extractIp(forwardedReq)).toBe('5.6.7.8');
    } finally {
      Object.assign(config, { isProduction: false });
    }
  });
  it('ignores x-forwarded-for outside production, where no proxy vouches for it', () => {
    expect(extractIp(forwardedReq)).toBe('127.0.0.1');
  });
  it('falls back to socket.remoteAddress', () => {
    const req = {
      headers: {},
      socket: { remoteAddress: '10.0.0.1' },
    } as unknown as IncomingMessage;
    expect(extractIp(req)).toBe('10.0.0.1');
  });
  it('returns "unknown" when neither header nor remoteAddress is set', () => {
    const req = { headers: {}, socket: {} } as unknown as IncomingMessage;
    expect(extractIp(req)).toBe('unknown');
  });
});

describe('resolveOwner', () => {
  it('keys logged-in users by id', () => {
    expect(resolveOwner(fakeReq(), 42)).toEqual({
      ownerKey: 'user:42',
      isGuest: false,
    });
  });

  it('keys guests by their per-browser guestId cookie', () => {
    expect(resolveOwner(fakeReq(`guestId=${gid('abc')}`), null)).toEqual({
      ownerKey: `guest:${gid('abc')}`,
      isGuest: true,
    });
  });

  // A student's key, or bytes that are not even valid percent-encoding
  it('falls back to IP for a guestId the server never handed out', () => {
    for (const cookie of ['guestId=user:42', 'guestId=%E0']) {
      expect(resolveOwner(fakeReq(cookie, '9.9.9.9'), null)).toEqual({
        ownerKey: 'ip:9.9.9.9',
        isGuest: true,
      });
    }
  });

  it('falls back to IP when a guest has no guestId cookie yet', () => {
    expect(resolveOwner(fakeReq(undefined, '9.9.9.9'), null)).toEqual({
      ownerKey: 'ip:9.9.9.9',
      isGuest: true,
    });
  });
});

describe('tryStartRun / endRun', () => {
  // Pins the 10-runs-per-minute limit: change either number and this fails.
  it('allows 10 runs per minute, then blocks with the remaining cooldown', () => {
    const key = 'user:1001';
    const start = 1_000_000;
    for (let i = 0; i < 10; i++) {
      expect(tryStartRun(key, start)).toEqual({ ok: true });
      endRun(key);
    }
    // 11th run, 25s into the window → blocked, 35s of cooldown left.
    expect(tryStartRun(key, start + 25_000)).toEqual({ ok: false, retryAfterMs: 35_000 });
  });

  it('applies the same limit to guests and logged-in users', () => {
    const start = 2_000_000;
    const guest = 'ip:192.168.1.1';
    const user = 'user:1002';
    for (let i = 0; i < 10; i++) {
      expect(tryStartRun(guest, start).ok).toBe(true);
      endRun(guest);
      expect(tryStartRun(user, start).ok).toBe(true);
      endRun(user);
    }
    expect(tryStartRun(guest, start).ok).toBe(false);
    expect(tryStartRun(user, start).ok).toBe(false);
  });

  it('resets the window after 60s', () => {
    const key = 'user:1003';
    const start = 3_000_000;
    for (let i = 0; i < 10; i++) {
      tryStartRun(key, start);
      endRun(key);
    }
    expect(tryStartRun(key, start).ok).toBe(false);
    expect(tryStartRun(key, start + 60_000)).toEqual({ ok: true });
  });

  it('caps concurrent active runs independently of the window', () => {
    const key = 'user:1004';
    const start = 4_000_000;
    for (let i = 0; i < 5; i++) expect(tryStartRun(key, start).ok).toBe(true);
    expect(tryStartRun(key, start)).toEqual({ ok: false, active: true });
    endRun(key);
    expect(tryStartRun(key, start).ok).toBe(true);
  });

  it('endRun is a harmless no-op for a key with no active runs', () => {
    expect(() => endRun('user:never-started')).not.toThrow();
  });
});

describe('startCodeRun', () => {
  // An embedded build goes through it too, so a build and an editor run share
  // the owner's 10 a minute
  it('counts against the same window as editor runs, and gives the place back on end', () => {
    const key = 'user:1005';
    for (let i = 0; i < 9; i++) {
      expect(tryStartRun(key).ok).toBe(true);
      endRun(key);
    }
    const gate = startCodeRun(key, false, undefined);
    expect(gate.ok).toBe(true);
    if (gate.ok) gate.end();
    expect(startCodeRun(key, false, undefined)).toMatchObject({ ok: false, reason: 'rate' });
  });

  it("spends a guest's budget and refuses once it is gone", () => {
    const key = `guest:${gid('budget-build')}`;
    for (let i = 0; i < GUEST_RUN_BUDGET; i++) recordGuestRun(key);
    expect(startCodeRun(key, true, '10.0.0.9')).toMatchObject({
      ok: false,
      reason: 'budget',
      message: expect.stringContaining(`${GUEST_RUN_BUDGET} free runs`),
    });
  });

  it("holds a guest's run against their network too", () => {
    const key = `guest:${gid('network-build')}`;
    const gate = startCodeRun(key, true, '10.0.0.10');
    expect(gate.ok).toBe(true);
    // The network's place is taken while the run goes (10 at once by default)
    // and handed back with it
    const network = 'guest-ip:10.0.0.10';
    const limits = { maxActive: 10, perWindow: 60 };
    for (let i = 0; i < 9; i++) expect(tryStartRun(network, Date.now(), limits).ok).toBe(true);
    expect(tryStartRun(network, Date.now(), limits)).toEqual({ ok: false, active: true });
    if (gate.ok) gate.end();
    expect(tryStartRun(network, Date.now(), limits).ok).toBe(true);
  });
});

describe('handleConnection', () => {
  it('allows guest connections (no token) and runs code', () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(undefined, '10.0.0.50'), null);
    expect(ws.close).not.toHaveBeenCalled();
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' }));
    // A guest's network goes along, for the sandboxes it may hold
    expect(mockRun).toHaveBeenCalledWith(ws, 'print(1)', 'python', 'ip:10.0.0.50', '10.0.0.50');
    ws.emit('close');
  });

  it('runs code on a valid run message (authenticated)', () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2001);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' }));
    expect(mockRun).toHaveBeenCalledWith(ws, 'print(1)', 'python', 'user:2001', undefined);
    ws.emit('close');
  });

  it("runs an algorithm challenge's code in its set language, the hidden part by the challenge", () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2010);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'algo-java' }));
    expect(mockProgramForRun).toHaveBeenCalledWith('x', 'algo-java', undefined);
    expect(mockRun).toHaveBeenCalledWith(ws, 'x', 'java', 'user:2010', undefined);
    ws.emit('close');
  });

  it("runs a challenge's function inside its hidden part when the run names the lesson", () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2003);
    const lesson = { courseKey: 'algo-trees-graphs', lessonSlug: 'max-depth', lang: 'en' };
    ws.emit('message', JSON.stringify({ type: 'run', code: 'f()', language: 'python', lesson }));
    expect(mockProgramForRun).toHaveBeenCalledWith('f()', 'python', lesson);
    expect(mockRun).toHaveBeenCalledWith(ws, 'wrapped: f()', 'python', 'user:2003', undefined);
    ws.emit('close');
  });

  it('ignores malformed and non-run messages', () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2002);
    ws.emit('message', 'not json');
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'x' }));
    expect(mockRun).not.toHaveBeenCalled();
    ws.emit('close');
  });

  it('parses a Buffer frame the same as a string frame', () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2050);
    ws.emit(
      'message',
      Buffer.from(JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' })),
    );
    expect(mockRun).toHaveBeenCalledWith(ws, 'print(1)', 'python', 'user:2050', undefined);
    ws.emit('close');
  });

  it('ignores further messages once a run has started', () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2051);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' }));
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(2)', language: 'python' }));
    expect(mockRun).toHaveBeenCalledTimes(1);
    ws.emit('close');
  });

  it('skips the error reply when the socket is no longer open', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockRun.mockRejectedValueOnce(new Error('boom'));
    const ws = new FakeWs();
    ws.readyState = 3; // CLOSED
    handleConnection(ws as unknown as WebSocket, fakeReq(), 3050);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    await Promise.resolve();
    await Promise.resolve();
    expect(ws.send).not.toHaveBeenCalled();
    ws.emit('close');
    errSpy.mockRestore();
  });

  it('lets a guest run within budget and records the run under their guestId', () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(`guestId=${gid('budget-ok')}`), null);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' }));
    expect(mockRun).toHaveBeenCalledWith(
      ws,
      'print(1)',
      'python',
      `guest:${gid('budget-ok')}`,
      '127.0.0.1',
    );
    ws.emit('close');
  });

  it('blocks a guest over budget with a sign-up nudge and no run', () => {
    const key = `guest:${gid('budget-spent')}`;
    for (let i = 0; i < GUEST_RUN_BUDGET; i++) recordGuestRun(key);
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(`guestId=${gid('budget-spent')}`), null);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' }));
    expect(mockRun).not.toHaveBeenCalled();
    const messages = ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));
    expect(messages.some((m) => m.type === 'stderr' && /free account/.test(m.data))).toBe(true);
    ws.emit('close');
  });

  it('reports an internal error when the run handler rejects', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockRun.mockRejectedValueOnce(new Error('boom'));
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 3001);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    await Promise.resolve();
    await Promise.resolve();
    const messages = ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));
    expect(messages.some((m) => m.type === 'stderr' && /Internal error/.test(m.data))).toBe(true);
    ws.emit('close');
    errSpy.mockRestore();
  });

  it('rejects with a cooldown message when the per-minute limit is hit', () => {
    const key = 'user:2003';
    for (let i = 0; i < 10; i++) {
      tryStartRun(key);
      endRun(key);
    }
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2003);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    expect(mockRun).not.toHaveBeenCalled();
    expect(ws.close).toHaveBeenCalledWith(4429, 'Rate limit');
    const messages = ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));
    expect(messages.some((m) => m.type === 'stderr' && /per minute/.test(m.data))).toBe(true);
  });

  it('rejects with a busy message when the active-run cap is reached', () => {
    const key = 'user:2004';
    for (let i = 0; i < 5; i++) tryStartRun(key); // saturate concurrent runs
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 2004);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    expect(mockRun).not.toHaveBeenCalled();
    expect(ws.close).toHaveBeenCalledWith(4429, 'Rate limit');
    const messages = ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));
    expect(messages.some((m) => m.type === 'stderr' && /in progress/.test(m.data))).toBe(true);
  });

  it('rate-limits guests by IP with the same limit', () => {
    const guestIp = '10.99.99.99';
    const key = `ip:${guestIp}`;
    for (let i = 0; i < 10; i++) {
      tryStartRun(key);
      endRun(key);
    }
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(undefined, guestIp), null);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    expect(mockRun).not.toHaveBeenCalled();
    expect(ws.close).toHaveBeenCalledWith(4429, 'Rate limit');
  });
});

describe('guest runs per IP', () => {
  const runAs = (guestId: string, ip: string) => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(`guestId=${gid(guestId)}`, ip), null);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    return ws;
  };

  it('stops a guest who rotates guestIds once their IP hits its per-minute cap', () => {
    const ip = '10.50.0.1';
    for (let i = 0; i < 60; i++) runAs(`rot-${i}`, ip).emit('close');
    expect(mockRun).toHaveBeenCalledTimes(60);

    const ws = runAs('rot-60', ip);
    expect(mockRun).toHaveBeenCalledTimes(60);
    expect(ws.close).toHaveBeenCalledWith(4429, 'Rate limit');
    const messages = ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));
    expect(messages.some((m) => m.type === 'stderr' && /from your network/.test(m.data))).toBe(
      true,
    );
    // The refused attempt is handed back: that guest's own window is untouched.
    expect(tryStartRun(`guest:${gid('rot-60')}`)).toEqual({ ok: true });
    endRun(`guest:${gid('rot-60')}`);
  });

  it('counts a whole IPv6 block as one address, so rotating within it buys nothing', () => {
    // Anyone holding a /64 can pick a fresh address in it for every request.
    for (let i = 0; i < 60; i++) runAs(`v6-${i}`, `2001:db8:1:2::${i.toString(16)}`).emit('close');
    expect(mockRun).toHaveBeenCalledTimes(60);

    const ws = runAs('v6-60', '2001:db8:1:2:dead:beef:0:1');
    expect(mockRun).toHaveBeenCalledTimes(60);
    expect(ws.close).toHaveBeenCalledWith(4429, 'Rate limit');
  });

  it('reads an IPv4 address mapped into IPv6 as that IPv4 address', () => {
    for (let i = 0; i < 60; i++) runAs(`mapped-${i}`, '10.50.0.4').emit('close');
    runAs('mapped-60', '::ffff:10.50.0.4');
    expect(mockRun).toHaveBeenCalledTimes(60);
  });

  it('caps concurrent guest runs per IP, and frees the slot when a run ends', () => {
    const ip = '10.50.0.2';
    const open = Array.from({ length: 10 }, (_, i) => runAs(`busy-${i}`, ip));
    expect(mockRun).toHaveBeenCalledTimes(10);
    runAs('busy-10', ip);
    expect(mockRun).toHaveBeenCalledTimes(10);

    open[0].emit('close');
    runAs('busy-11', ip);
    expect(mockRun).toHaveBeenCalledTimes(11);
  });

  it('leaves logged-in users out of the per-IP guest gate', () => {
    const ip = '10.50.0.3';
    for (let i = 0; i < 10; i++) runAs(`crowd-${i}`, ip);
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(undefined, ip), 3001);
    ws.emit('message', JSON.stringify({ type: 'run', code: 'x', language: 'python' }));
    expect(mockRun).toHaveBeenCalledTimes(11);
  });
});

describe('handleConnection: a project demo', () => {
  const demo = (extra: object = {}) =>
    JSON.stringify({ type: 'demo', language: 'python', slug: 'league-table', ...extra });
  const replies = (ws: FakeWs) => ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));

  it("runs the project's solution in a container of its own, never the owner's", async () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 4001);
    ws.emit('message', demo({ lang: 'ro' }));
    await settle();
    expect(mockRun).toHaveBeenCalledWith(ws, 'solution-ro', 'python', 'demo:user:4001', undefined, {
      hideErrors: true,
    });
    ws.emit('close');
  });

  it('shows the English one where the page asks for no language', async () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 4002);
    ws.emit('message', demo());
    await settle();
    expect(mockRun).toHaveBeenCalledWith(ws, 'solution-en', 'python', 'demo:user:4002', undefined, {
      hideErrors: true,
    });
    ws.emit('close');
  });

  it("leaves a guest's run budget alone", async () => {
    const key = `guest:${gid('demo-budget')}`;
    for (let i = 0; i < GUEST_RUN_BUDGET; i++) recordGuestRun(key);
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(`guestId=${gid('demo-budget')}`), null);
    ws.emit('message', demo());
    await settle();
    expect(mockRun).toHaveBeenCalledWith(ws, 'solution-en', 'python', `demo:${key}`, '127.0.0.1', {
      hideErrors: true,
    });
    ws.emit('close');
  });

  it('counts against the runs a minute like any run', async () => {
    const key = 'user:4003';
    for (let i = 0; i < 10; i++) {
      tryStartRun(key);
      endRun(key);
    }
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 4003);
    ws.emit('message', demo());
    await settle();
    expect(mockRun).not.toHaveBeenCalled();
    expect(ws.close).toHaveBeenCalledWith(4429, 'Rate limit');
  });

  it.each([
    ['a Linux project', { language: 'linux', slug: 'downloads-cleanup' }],
    ['a project that does not exist', { slug: 'no-such-project' }],
    ['a project without its solution', { slug: 'library-desk' }],
    ['a message without a slug', { slug: 3 }],
  ])('refuses %s', async (_name, extra) => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 4004);
    ws.emit('message', demo(extra));
    await settle();
    expect(mockRun).not.toHaveBeenCalled();
    expect(replies(ws)).toEqual([
      { type: 'stderr', data: 'This project has no demo.\n' },
      { type: 'exit', code: 1 },
    ]);
  });

  it('runs once, whatever else the socket sends', async () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 4005);
    ws.emit('message', demo());
    ws.emit('message', JSON.stringify({ type: 'run', code: 'print(1)', language: 'python' }));
    await settle();
    expect(mockRun).toHaveBeenCalledTimes(1);
    expect(mockRun.mock.calls[0][3]).toBe('demo:user:4005');
    ws.emit('close');
  });

  it('says nothing to a socket closed before the demo starts', async () => {
    const ws = new FakeWs();
    handleConnection(ws as unknown as WebSocket, fakeReq(), 4006);
    ws.emit('message', demo({ slug: 'no-such-project' }));
    ws.readyState = 3;
    await settle();
    expect(ws.send).not.toHaveBeenCalled();
  });
});

describe('handlePresenceConnection', () => {
  it("drops the demo's container once the owner's last tab closes", () => {
    const ws = new FakeWs();
    handlePresenceConnection(ws as unknown as WebSocket, fakeReq(), 8);
    ws.emit('close');
    expect(destroyOwnerMock).toHaveBeenCalledWith('demo:user:8');
  });

  it("keeps the demo's container while another tab of the owner is open", () => {
    sessionOwnersMock.mockReturnValueOnce(['user:9']);
    const ws = new FakeWs();
    handlePresenceConnection(ws as unknown as WebSocket, fakeReq(), 9);
    ws.emit('close');
    expect(destroyOwnerMock).not.toHaveBeenCalled();
  });

  it('opens a session on connect and closes it on disconnect (authenticated)', () => {
    const ws = new FakeWs();
    handlePresenceConnection(ws as unknown as WebSocket, fakeReq(), 7);
    expect(openSessionMock).toHaveBeenCalledWith('user:7');
    expect(closeSessionMock).not.toHaveBeenCalled();
    ws.emit('close');
    expect(closeSessionMock).toHaveBeenCalledWith('user:7');
  });

  it('keys guests by IP', () => {
    const ws = new FakeWs();
    handlePresenceConnection(ws as unknown as WebSocket, fakeReq(undefined, '8.8.8.8'), null);
    expect(openSessionMock).toHaveBeenCalledWith('ip:8.8.8.8');
    ws.emit('close');
    expect(closeSessionMock).toHaveBeenCalledWith('ip:8.8.8.8');
  });
});

describe('attachRunWebSocket', () => {
  it('rejects unknown upgrade paths and detaches the listener on close', () => {
    const server = new EventEmitter() as unknown as Parameters<typeof attachRunWebSocket>[0];
    const handle = attachRunWebSocket(server);
    const socket = fakeSocket();

    (server as unknown as EventEmitter).emit(
      'upgrade',
      { url: '/nope', headers: {} },
      socket,
      Buffer.alloc(0),
    );
    expect(socket.destroy).toHaveBeenCalled();

    expect((server as unknown as EventEmitter).listenerCount('upgrade')).toBe(1);
    handle.close();
    expect((server as unknown as EventEmitter).listenerCount('upgrade')).toBe(0);
  });
});

describe('upgrade origin check', () => {
  /** Sends one /ws/run upgrade with the given Origin header through the router. */
  async function upgradeFrom(origin?: string) {
    const server = new EventEmitter();
    attachRunWebSocket(server as unknown as Parameters<typeof attachRunWebSocket>[0]);
    const ws = new FakeWs();
    upgradedSocket = ws as unknown as typeof upgradedSocket;
    const socket = fakeSocket();
    server.emit(
      'upgrade',
      {
        url: '/ws/run',
        headers: origin === undefined ? {} : { origin },
        socket: { remoteAddress: '127.0.0.1' },
      },
      socket,
      Buffer.alloc(0),
    );
    await settle();
    ws.emit('message', JSON.stringify({ type: 'run', language: 'python', code: 'print(1)' }));
    return socket;
  }

  it('refuses a socket opened by a website not on the list', async () => {
    const socket = await upgradeFrom('https://evil.example');
    expect(socket.write).toHaveBeenCalledWith(expect.stringMatching(/^HTTP\/1\.1 403 /));
    expect(socket.destroy).toHaveBeenCalled();
    expect(mockRun).not.toHaveBeenCalled();
  });

  it('refuses the opaque origin of a sandboxed page', async () => {
    await upgradeFrom('null');
    expect(mockRun).not.toHaveBeenCalled();
  });

  it('accepts a socket opened by a listed website', async () => {
    const socket = await upgradeFrom(config.allowedOrigins[0]);
    expect(socket.destroy).not.toHaveBeenCalled();
    expect(mockRun).toHaveBeenCalled();
  });

  it('accepts a client that sends no origin', async () => {
    await upgradeFrom(undefined);
    expect(mockRun).toHaveBeenCalled();
  });
});

describe('upgrade routing', () => {
  /** Drives one upgrade through the real path router with a faked socket. */
  async function upgrade(url: string, cookie?: string, socket = fakeSocket()) {
    const server = new EventEmitter();
    attachRunWebSocket(server as unknown as Parameters<typeof attachRunWebSocket>[0]);
    const ws = new FakeWs();
    upgradedSocket = ws as unknown as typeof upgradedSocket;
    server.emit(
      'upgrade',
      { url, headers: cookie ? { cookie } : {}, socket: { remoteAddress: '127.0.0.1' } },
      socket,
      Buffer.alloc(0),
    );
    await settle();
    return ws;
  }

  it('routes /ws/run to the run handler', async () => {
    const ws = await upgrade('/ws/run');
    ws.emit('message', JSON.stringify({ type: 'run', language: 'python', code: 'print(1)' }));
    expect(mockRun).toHaveBeenCalled();
  });

  it('routes /ws/presence to the presence handler', async () => {
    await upgrade('/ws/presence', `session=${token(7)}`);
    expect(sessionUserIdMock).toHaveBeenCalledWith(token(7));
    expect(openSessionMock).toHaveBeenCalledWith('user:7');
  });

  it('treats a session ended by a password change as a guest', async () => {
    sessionUserIdMock.mockResolvedValue(null);
    await upgrade('/ws/presence', `session=${token(7)}`);
    expect(openSessionMock).toHaveBeenCalledWith('ip:127.0.0.1');
  });

  it('drops the upgrade when the session check fails', async () => {
    sessionUserIdMock.mockRejectedValue(new Error('db down'));
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const socket = fakeSocket();
    await upgrade('/ws/user', `session=${token(7)}`, socket);
    expect(socket.destroy).toHaveBeenCalled();
    expect(registerUserSocketMock).not.toHaveBeenCalled();
    errSpy.mockRestore();
  });

  it('rejects a /ws/user upgrade from an ended session', async () => {
    sessionUserIdMock.mockResolvedValue(null);
    const ws = await upgrade('/ws/user', `session=${token(7)}`);
    await vi.waitFor(() => expect(ws.close).toHaveBeenCalledWith(4401, 'Unauthorized'));
    expect(registerUserSocketMock).not.toHaveBeenCalled();
  });

  it('rejects a /ws/user upgrade with no session', async () => {
    const ws = await upgrade('/ws/user');
    await vi.waitFor(() => expect(ws.close).toHaveBeenCalledWith(4401, 'Unauthorized'));
    expect(registerUserSocketMock).not.toHaveBeenCalled();
  });

  it('registers a /ws/user socket and unregisters it on close', async () => {
    const ws = await upgrade('/ws/user', `session=${token(7)}`);
    await vi.waitFor(() => expect(registerUserSocketMock).toHaveBeenCalledWith(7, ws));

    ws.emit('close');
    expect(unregisterUserSocketMock).toHaveBeenCalledWith(7, ws);
  });

  it('outlives a client that resets the connection while its session is checked', async () => {
    let finishCheck: (userId: number | null) => void = () => {};
    sessionUserIdMock.mockReturnValue(new Promise((r) => (finishCheck = r)));
    const server = new EventEmitter();
    attachRunWebSocket(server as unknown as Parameters<typeof attachRunWebSocket>[0]);
    const socket = fakeSocket();
    server.emit(
      'upgrade',
      { url: '/ws/presence', headers: {}, socket: { remoteAddress: '127.0.0.1' } },
      socket,
      Buffer.alloc(0),
    );

    expect(() => socket.emit('error', new Error('read ECONNRESET'))).not.toThrow();
    finishCheck(null);
    await settle();
    // Once `ws` has the socket, its errors are its own
    expect(socket.listenerCount('error')).toBe(0);
  });

  it('outlives a refused origin whose client resets the connection', async () => {
    const server = new EventEmitter();
    attachRunWebSocket(server as unknown as Parameters<typeof attachRunWebSocket>[0]);
    const socket = fakeSocket();
    server.emit(
      'upgrade',
      { url: '/ws/run', headers: { origin: 'https://evil.example' }, socket: {} },
      socket,
      Buffer.alloc(0),
    );
    expect(() => socket.emit('error', new Error('write EPIPE'))).not.toThrow();
  });

  it('outlives a guest cookie that is not valid percent-encoding', async () => {
    await upgrade('/ws/presence', 'guestId=%E0');
    expect(openSessionMock).toHaveBeenCalledWith('ip:127.0.0.1');
  });

  it('drops an upgrade whose path is not a URL, and goes on', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const socket = fakeSocket();
    await upgrade('//ws%2Frun', undefined, socket);
    expect(socket.destroy).toHaveBeenCalled();
    expect(mockRun).not.toHaveBeenCalled();
    errSpy.mockRestore();
  });

  it('outlives an oversized frame on each socket, which still cleans up on close', async () => {
    const tooBig = () => new RangeError('Max payload size exceeded');

    const run = await upgrade('/ws/run');
    expect(() => run.emit('error', tooBig())).not.toThrow();

    const presence = await upgrade('/ws/presence', `session=${token(7)}`);
    expect(() => presence.emit('error', tooBig())).not.toThrow();
    presence.emit('close');
    expect(closeSessionMock).toHaveBeenCalledWith('user:7');

    const user = await upgrade('/ws/user', `session=${token(8)}`);
    await vi.waitFor(() => expect(registerUserSocketMock).toHaveBeenCalledWith(8, user));
    expect(() => user.emit('error', tooBig())).not.toThrow();
    user.emit('close');
    expect(unregisterUserSocketMock).toHaveBeenCalledWith(8, user);
  });

  describe('on production', () => {
    // The socket opens for either feature, so both go back to preview here,
    // whichever are launched
    const launched = { ...PREVIEW_FEATURES };
    beforeEach(() => {
      Object.assign(config, { isProduction: true });
      Object.assign(PREVIEW_FEATURES, { notifications: true, messaging: true });
    });
    afterEach(() => {
      Object.assign(config, { isProduction: false });
      Object.assign(PREVIEW_FEATURES, launched);
    });

    it('closes the socket for a user outside the preview gate', async () => {
      getRoleMock.mockResolvedValue('USER');
      const ws = await upgrade('/ws/user', `session=${token(7)}`);

      await vi.waitFor(() => expect(ws.close).toHaveBeenCalledWith(4404, 'Not found'));
      expect(getRoleMock).toHaveBeenCalledWith(7);
      expect(registerUserSocketMock).not.toHaveBeenCalled();
    });

    it('closes the socket when the role check fails, and goes on', async () => {
      getRoleMock.mockRejectedValue(new Error('db down'));
      const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      const ws = await upgrade('/ws/user', `session=${token(7)}`);

      await vi.waitFor(() => expect(ws.close).toHaveBeenCalledWith(1011, 'Internal error'));
      expect(registerUserSocketMock).not.toHaveBeenCalled();
      errSpy.mockRestore();
    });

    it('lets an admin through the preview gate', async () => {
      getRoleMock.mockResolvedValue('ADMIN');
      const ws = await upgrade('/ws/user', `session=${token(7)}`);

      await vi.waitFor(() => expect(registerUserSocketMock).toHaveBeenCalledWith(7, ws));
    });
  });
});

describe('connections per address', () => {
  const cap = config.websockets.maxPerAddress;
  beforeEach(() => Object.assign(config.websockets, { maxPerAddress: 2 }));
  afterEach(() => Object.assign(config.websockets, { maxPerAddress: cap }));

  /** Opens one upgrade from `ip` and hands back its network socket. */
  function open(ip: string, url = '/ws/presence', headers: Record<string, string> = {}) {
    const server = new EventEmitter();
    attachRunWebSocket(server as unknown as Parameters<typeof attachRunWebSocket>[0]);
    upgradedSocket = new FakeWs() as unknown as typeof upgradedSocket;
    const socket = fakeSocket();
    server.emit(
      'upgrade',
      { url, headers, socket: { remoteAddress: ip } },
      socket,
      Buffer.alloc(0),
    );
    return socket;
  }
  const refused = (socket: ReturnType<typeof fakeSocket>) =>
    socket.write.mock.calls.some(([data]) => /^HTTP\/1\.1 429 /.test(String(data)));

  it('refuses a socket past the cap with a 429, before its session is checked', async () => {
    const held = [open('198.51.100.1'), open('198.51.100.1')];
    await settle();
    sessionUserIdMock.mockClear();

    const third = open('198.51.100.1', '/ws/run');
    await settle();
    expect(refused(third)).toBe(true);
    expect(third.destroy).toHaveBeenCalled();
    expect(sessionUserIdMock).not.toHaveBeenCalled();
    expect(mockRun).not.toHaveBeenCalled();
    held.forEach((socket) => socket.emit('close'));
  });

  it('counts the sockets still waiting on their session check', async () => {
    sessionUserIdMock.mockReturnValue(new Promise(() => {}));
    const waiting = [open('198.51.100.2'), open('198.51.100.2')];
    expect(refused(open('198.51.100.2'))).toBe(true);
    waiting.forEach((socket) => socket.emit('close'));
  });

  it('gives the place back once a socket closes', async () => {
    const [first, second] = [open('198.51.100.3'), open('198.51.100.3')];
    await settle();
    first.emit('close');

    const next = open('198.51.100.3');
    await settle();
    expect(refused(next)).toBe(false);
    expect(refused(open('198.51.100.3'))).toBe(true);
    second.emit('close');
    next.emit('close');
  });

  it('gives the place back when the session check fails and drops the socket', async () => {
    sessionUserIdMock.mockRejectedValueOnce(new Error('db down'));
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const dropped = open('198.51.100.4');
    await settle();
    expect(dropped.destroy).toHaveBeenCalled();
    dropped.emit('close');
    errSpy.mockRestore();

    const held = [open('198.51.100.4'), open('198.51.100.4')];
    expect(held.some(refused)).toBe(false);
    held.forEach((socket) => socket.emit('close'));
  });

  it('counts no socket it refuses, whatever for', async () => {
    const held = open('198.51.100.5');
    const foreign = open('198.51.100.5', '/ws/run', { origin: 'https://evil.example' });
    const nowhere = open('198.51.100.5', '/nope');
    const overCap = [open('198.51.100.5'), open('198.51.100.5')][1];
    await settle();
    expect(foreign.destroy).toHaveBeenCalled();
    expect(nowhere.destroy).toHaveBeenCalled();
    expect(refused(overCap)).toBe(true);

    // A refused socket closes as well; that gives back nothing it never held
    [foreign, nowhere, overCap].forEach((socket) => socket.emit('close'));
    expect(refused(open('198.51.100.5'))).toBe(true);
    held.emit('close');
  });

  it('counts each address on its own, and a whole IPv6 block as one', async () => {
    const held = [open('198.51.100.6'), open('198.51.100.6'), open('198.51.100.7')];
    expect(held.some(refused)).toBe(false);

    const v6 = [open('2001:db8:9:1::1'), open('2001:db8:9:2::2')];
    expect(v6.some(refused)).toBe(false);
    expect(refused(open('2001:db8:9:3::3'))).toBe(true);
    [...held, ...v6].forEach((socket) => socket.emit('close'));
    await settle();
  });

  describe('on production', () => {
    beforeEach(() => Object.assign(config, { isProduction: true }));
    afterEach(() => Object.assign(config, { isProduction: false }));

    it('counts the address nginx saw, not the one the client wrote', async () => {
      // Every socket comes from nginx on the same host; the last hop tells them apart
      const via = (client: string, written = '10.0.0.1') =>
        open('127.0.0.1', '/ws/presence', { 'x-forwarded-for': `${written}, ${client}` });
      const held = [via('198.51.100.8'), via('198.51.100.8', '10.0.0.2')];
      expect(held.some(refused)).toBe(false);
      expect(refused(via('198.51.100.8', '10.0.0.3'))).toBe(true);

      const other = via('198.51.100.9');
      expect(refused(other)).toBe(false);
      [...held, other].forEach((socket) => socket.emit('close'));
      await settle();
    });
  });
});
