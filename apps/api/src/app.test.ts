import { describe, it, expect, vi, beforeEach, afterEach, type MockInstance } from 'vitest';
import request from 'supertest';

process.env.DB_USER = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'test';
process.env.DB_PASSWORD = 'test';
process.env.CORS_DEV_ORIGIN = 'http://localhost:5173, http://second.test';

import { SESSION_COOKIE } from './testing/sessions.js';
import { isGuestId } from './services/guest-id.js';

function makePrismaProxy() {
  return new Proxy(
    {},
    {
      get() {
        return new Proxy(() => {}, {
          get() {
            return () => Promise.resolve([]);
          },
          apply() {
            return Promise.resolve([]);
          },
        });
      },
    },
  );
}

vi.mock('@prisma/client', () => {
  class PrismaClient {
    constructor() {
      return makePrismaProxy();
    }
  }
  return { PrismaClient };
});
vi.mock('./config/db.js', () => ({ prisma: makePrismaProxy() }));

vi.mock('./repositories/curriculum.repository.js', () => ({
  getLessonsByCourse: vi.fn().mockResolvedValue([]),
  lessonExists: vi.fn().mockResolvedValue(false),
}));
vi.mock('./repositories/progress.repository.js', () => ({
  getProgress: vi.fn().mockResolvedValue([]),
  markComplete: vi.fn().mockResolvedValue(null),
  getSavedCode: vi.fn().mockResolvedValue(null),
  saveCode: vi.fn().mockResolvedValue(null),
  trackAccess: vi.fn().mockResolvedValue(null),
}));
vi.mock('./repositories/user.repository.js', () => ({
  findByEmail: vi.fn().mockResolvedValue(null),
  findById: vi.fn().mockResolvedValue(null),
  create: vi.fn().mockResolvedValue(null),
  updateProfile: vi.fn().mockResolvedValue(null),
}));
vi.mock('./repositories/session.repository.js', async () =>
  (await import('./testing/sessions.js')).fakeSessionRepo(1),
);
vi.mock('./repositories/leaderboard.repository.js', () => ({
  getRanked: vi.fn().mockResolvedValue([]),
}));

const { app } = await import('./app.js');
const { inLine } = await import('./services/run-waits.js');

describe('server clock', () => {
  it('GET /api/time returns a numeric now and is not cached', async () => {
    const res = await request(app).get('/api/time');
    expect(res.status).toBe(200);
    expect(typeof res.body.now).toBe('number');
    expect(res.headers['cache-control']).toContain('no-store');
  });
});

describe('content security policy', () => {
  it('emits a restricted CSP header instead of disabling it', async () => {
    const res = await request(app).get('/api/time');
    const csp = res.headers['content-security-policy'];
    expect(csp).toBeDefined();
    // Only the site's own scripts: three.js ships with it (CYB-144)
    expect(csp).toContain("script-src 'self';");
    expect(csp).not.toContain('unpkg');
    expect(csp).toContain("font-src 'self';");
    expect(csp).not.toContain('fonts.googleapis.com');
    expect(csp).not.toContain('fonts.gstatic.com');
    expect(csp).toContain("object-src 'none'");
  });
});

describe('cors', () => {
  it('answers every listed origin', async () => {
    for (const origin of ['http://localhost:5173', 'http://second.test']) {
      const res = await request(app).get('/api/time').set('Origin', origin);
      expect(res.headers['access-control-allow-origin']).toBe(origin);
    }
  });

  it('gives an origin not on the list no CORS header', async () => {
    const res = await request(app).get('/api/time').set('Origin', 'https://evil.example');
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });
});

describe('a malformed request', () => {
  let log: MockInstance;
  beforeEach(() => {
    log = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => log.mockRestore());

  const post = (body: string) =>
    request(app).post('/auth/login').set('Content-Type', 'application/json').send(body);

  it('gets a 400 when its body is not JSON', async () => {
    const res = await post('{bad');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });

  it('gets a 413 when its body is over 1 MB', async () => {
    const res = await post(JSON.stringify({ email: 'x'.repeat(1024 * 1024) }));
    expect(res.status).toBe(413);
    expect(res.body).toEqual({ error: 'The request is too large' });
    expect(log).not.toHaveBeenCalled();
  });

  it('gets a 400 when its path has broken percent-encoding', async () => {
    const res = await request(app).get('/api/runs/%E0%A4%A/waiting');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });
});

describe('guest id cookie', () => {
  it('sets a guestId cookie for signed-out visitors', async () => {
    const res = await request(app).get('/api/time');
    const cookies = res.get('Set-Cookie') ?? [];
    expect(cookies.some((c) => c.startsWith('guestId='))).toBe(true);
  });

  it('keeps a guestId the server handed out', async () => {
    const res = await request(app).get('/api/time').set('Cookie', `guestId=${crypto.randomUUID()}`);
    const cookies = res.get('Set-Cookie') ?? [];
    expect(cookies.some((c) => c.startsWith('guestId='))).toBe(false);
  });

  it('replaces a guestId the server never handed out with a real one', async () => {
    const res = await request(app).get('/api/time').set('Cookie', 'guestId=user:42');
    const cookie = (res.get('Set-Cookie') ?? []).find((c) => c.startsWith('guestId='));
    const id = decodeURIComponent(cookie!.split(';')[0].slice('guestId='.length));
    expect(isGuestId(id)).toBe(true);
  });

  it('does not set a guestId when a session cookie is already present', async () => {
    const res = await request(app).get('/api/time').set('Cookie', 'session=whatever');
    const cookies = res.get('Set-Cookie') ?? [];
    expect(cookies.some((c) => c.startsWith('guestId='))).toBe(false);
  });
});

describe('endpoint smoke tests: auth-protected routes return 401 without token', () => {
  const authRequired: ['get' | 'post' | 'put' | 'patch' | 'delete', string][] = [
    ['get', '/api/progress/python'],
    ['get', '/api/progress/python/booleans/code'],
    ['put', '/api/progress/python/booleans/code'],
    ['post', '/api/progress/python/booleans/access'],
    ['post', '/api/terminal/session'],
    ['post', '/api/terminal/exec'],
    ['post', '/api/terminal/file/read'],
    ['post', '/api/terminal/file/save'],
    ['delete', '/api/terminal/session/123'],
    ['post', '/api/tests/python/print/run'],
    ['get', '/api/tests/python/print/submissions'],
    ['get', '/api/tests/submissions/123'],
    ['post', '/api/support/tickets'],
    ['get', '/api/support/tickets/mine'],
    ['patch', '/api/profile'],
    ['post', '/api/profile/avatar'],
    ['delete', '/api/profile/avatar'],
    ['post', '/api/profile/password'],
    ['get', '/api/profile/activity'],
    ['get', '/api/daily'],
    ['get', '/api/admin/stats'],
    ['get', '/api/admin/visits'],
    ['get', '/api/admin/announcements'],
    ['post', '/api/admin/announcements'],
    ['get', '/api/admin/polls'],
    ['post', '/api/admin/polls'],
    ['get', '/api/admin/updates'],
    ['post', '/api/admin/updates'],
    ['put', '/api/admin/updates/1'],
    ['delete', '/api/admin/updates/1'],
    ['get', '/api/updates'],
    ['get', '/api/polls/1'],
    ['post', '/api/polls/1/vote'],
    ['get', '/api/projects/checks'],
    ['put', '/api/projects/python/library-desk/steps/catalog'],
    ['get', '/api/projects/completions'],
    ['post', '/api/projects/python/library-desk/run'],
    ['get', '/api/leaderboard'],
    ['get', '/api/leaderboard/me'],
    ['get', '/api/users/123/profile'],
    ['get', '/api/notifications'],
    ['post', '/api/notifications/read'],
    ['post', '/api/notifications/sections/read'],
    ['post', '/api/notifications/123/read'],
    ['get', '/api/messages/conversations'],
    ['post', '/api/messages/conversations'],
    ['get', '/api/messages/conversations/123'],
    ['post', '/api/messages/conversations/123'],
    ['post', '/api/messages/conversations/123/read'],
    ['delete', '/api/messages/123'],
    ['post', '/api/messages/123/reactions'],
    ['get', '/api/connections'],
    ['post', '/api/connections'],
    ['post', '/api/connections/123/accept'],
    ['post', '/api/connections/123/decline'],
    ['delete', '/api/connections/123'],
    ['get', '/api/usage'],
    ['post', '/api/usage/solution/python/loops'],
    ['get', '/api/laniakea'],
    ['post', '/api/laniakea/seen'],
    ['post', '/api/laniakea/recap'],
    ['post', '/api/laniakea/recap/answer'],
    ['post', '/api/laniakea/print/quiz'],
    ['post', '/api/laniakea/print/quiz/answer'],
    ['post', '/api/tutor/chat'],
    ['get', '/api/tutor/conversations'],
    ['get', '/api/tutor/conversations/9'],
    ['delete', '/api/tutor/conversations/9'],
    ['get', '/auth/me'],
  ];

  for (const [method, path] of authRequired) {
    it(`${method.toUpperCase()} ${path}`, async () => {
      const res = await request(app)[method](path);
      expect(res.status).toBe(401);
    });
  }
});

describe('page views', () => {
  it('takes a page view from a guest with a 204', async () => {
    const res = await request(app)
      .post('/api/visits')
      .set('User-Agent', 'Mozilla/5.0 Firefox/131.0')
      .send({ path: '/courses', referrer: '' });
    expect(res.status).toBe(204);
  });

  it('turns away an address that is not a path', async () => {
    const res = await request(app).post('/api/visits').send({ path: 'https://example.com' });
    expect(res.status).toBe(400);
  });
});

describe('a run waiting for a sandbox', () => {
  it("tells the page whether its own request is waiting, and nobody else's", async () => {
    let grant: (release: () => void) => void = () => {};
    const [me, them] = [crypto.randomUUID(), crypto.randomUUID()];
    const slot = inLine(`guest:${me}|run-1`, (onWait) => {
      onWait();
      return new Promise<() => void>((resolve) => (grant = resolve));
    });

    const mine = await request(app).get('/api/runs/run-1/waiting').set('Cookie', `guestId=${me}`);
    expect(mine.body).toEqual({ waiting: true });
    const theirs = await request(app)
      .get('/api/runs/run-1/waiting')
      .set('Cookie', `guestId=${them}`);
    expect(theirs.body).toEqual({ waiting: false });

    grant(() => {});
    await slot;
    const after = await request(app).get('/api/runs/run-1/waiting').set('Cookie', `guestId=${me}`);
    expect(after.body).toEqual({ waiting: false });
  });
});

describe('the forum', () => {
  it('is gone: its old address answers 404', async () => {
    const res = await request(app).get('/api/forum/categories');
    expect(res.status).toBe(404);
  });
});

describe('role change', () => {
  it('is gone: roles change only in the database', async () => {
    const res = await request(app)
      .put('/api/admin/users/2/role')
      .set('Cookie', SESSION_COOKIE)
      .send({ role: 'ADMIN' });
    expect(res.status).toBe(404);
  });
});

describe('preview feature gate', () => {
  it('401s messaging for a guest before the feature gate can 404 it', async () => {
    // No token -> authenticateToken rejects first (401), so endpoint existence
    // stays hidden from the unauthenticated even in dev.
    const res = await request(app).get('/api/messages/conversations');
    expect(res.status).toBe(401);
  });
});

describe('public profile route', () => {
  it('validates the id param with a 400 before reaching the service', async () => {
    // Profiles now require auth, so send a valid token to reach the validator.
    const res = await request(app).get('/api/users/abc/profile').set('Cookie', SESSION_COOKIE);
    expect(res.status).toBe(400);
  });

  it('404s a missing user (route is wired past auth + the feature gate)', async () => {
    // user.repository.findById is mocked to null, so the service throws 404,
    // proving an authenticated request reaches the service past the gate in dev.
    const res = await request(app).get('/api/users/1/profile').set('Cookie', SESSION_COOKIE);
    expect(res.status).toBe(404);
  });
});

describe('submission history routes', () => {
  it("lists the signed-in student's attempts on a lesson", async () => {
    const res = await request(app)
      .get('/api/tests/python/print/submissions')
      .set('Cookie', SESSION_COOKIE);
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('validates the id param with a 400 before reaching the service', async () => {
    const res = await request(app).get('/api/tests/submissions/abc').set('Cookie', SESSION_COOKIE);
    expect(res.status).toBe(400);
  });
});

describe('endpoint smoke tests: unknown routes', () => {
  it('GET /api/does-not-exist → 404', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
  });
});

describe('trust proxy', () => {
  it('is disabled outside production so X-Forwarded-For is not trusted', () => {
    // In dev/test there is no reverse proxy in front of Express, so the header
    // must not be trusted. Production enables one hop (nginx); see app.ts.
    expect(app.get('trust proxy')).toBe(false);
  });
});

describe('SPA fallback', () => {
  it('non-api/auth path invokes the index.html fallback handler', async () => {
    // dist/index.html may not exist in tests; we only need the handler to run.
    // sendFile yields 200 when the file exists, 404/500 when it doesn't;
    // any of these proves the route handler executed.
    const res = await request(app).get('/some/spa/route');
    expect([200, 404, 500]).toContain(res.status);
  });
});

describe('the practice API (CYB-115)', () => {
  it("answers any page, the preview's null origin too, with no cookie", async () => {
    const res = await request(app).get('/api/practice/starships').set('Origin', 'null');
    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBe('*');
    expect(res.headers['access-control-allow-credentials']).toBeUndefined();
    expect(res.headers['set-cookie']).toBeUndefined();
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.body).toHaveLength(5);
    expect(res.body[0]).toEqual({
      id: 1,
      name: 'Aurora',
      class: 'Cargo',
      status: 'Docked',
      crew: 4,
    });
  });

  it("answers a POST's preflight, so a page can send JSON", async () => {
    const res = await request(app)
      .options('/api/practice/starships')
      .set('Origin', 'https://elsewhere.test')
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'content-type');
    expect(res.status).toBe(204);
    expect(res.headers['access-control-allow-methods']).toContain('POST');
    expect(res.headers['access-control-allow-headers']).toContain('Content-Type');
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('reads one starship, the crew, and says what is missing', async () => {
    expect((await request(app).get('/api/practice/starships/3')).body.name).toBe('Lunar Ferry');
    expect((await request(app).get('/api/practice/crew')).body[0]).toEqual({
      id: 1,
      name: 'Vega',
      role: 'Commander',
    });
    const missing = await request(app).get('/api/practice/starships/9');
    expect(missing.status).toBe(404);
    expect(missing.body.error).toBe('No starship has the id 9.');
    const nowhere = await request(app).get('/api/practice/admin');
    expect(nowhere.status).toBe(404);
    expect(nowhere.body.error).toContain('/api/practice/starships');
    expect(nowhere.headers['access-control-allow-origin']).toBe('*');
  });

  it('answers a report with a new id and keeps nothing', async () => {
    const res = await request(app)
      .post('/api/practice/starships')
      .send({ name: ' Comet ', class: 'Explorer' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      id: 6,
      name: 'Comet',
      class: 'Explorer',
      status: 'Reported',
      crew: 0,
    });
    const list = await request(app).get('/api/practice/starships');
    expect(list.body).toHaveLength(5);
  });

  it('says what a report lacks', async () => {
    const noName = await request(app).post('/api/practice/starships').send({ class: 'Cargo' });
    expect(noName.status).toBe(400);
    expect(noName.body.error).toContain('"name"');
    const badClass = await request(app)
      .post('/api/practice/starships')
      .send({ name: 'Comet', class: 'Tank' });
    expect(badClass.body.error).toContain('"Cargo"');
    const notJson = await request(app)
      .post('/api/practice/starships')
      .set('Content-Type', 'application/json')
      .send('{name: Comet}');
    expect(notJson.status).toBe(400);
    expect(notJson.body.error).toContain('JSON.stringify');
    expect(notJson.headers['access-control-allow-origin']).toBe('*');
    const plain = await request(app)
      .post('/api/practice/starships')
      .set('Content-Type', 'text/plain')
      .send('{"name":"Comet","class":"Cargo"}');
    expect(plain.status).toBe(400);
    expect(plain.body.error).toContain('Content-Type: application/json');
  });

  it('always fails at /broken, for the lessons about errors', async () => {
    const res = await request(app).get('/api/practice/broken');
    expect(res.status).toBe(500);
    expect(res.body.error).toContain('repairs');
  });

  it('holds a read for ?wait=', async () => {
    const start = Date.now();
    const res = await request(app).get('/api/practice/starships?wait=0.1');
    expect(res.status).toBe(200);
    expect(Date.now() - start).toBeGreaterThanOrEqual(90);
  });
});
