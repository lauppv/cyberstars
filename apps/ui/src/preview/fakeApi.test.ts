import { describe, it, expect, beforeEach } from 'vitest';
import { createFakeApi, NOT_IN_PREVIEW } from './fakeApi';

const curriculum = [
  {
    key: 'python',
    title: 'Python',
    description: '',
    lessons: [
      { slug: 'print', title: 'Print', sortOrder: 1 },
      { slug: 'variables', title: 'Variables', sortOrder: 2 },
    ],
  },
];

const files: Record<string, unknown> = {
  '/curriculum.json': curriculum,
  '/preview/web-start/web-dev/ro/paragraphs.json': {
    course: '```html index.html\n<p>Salut</p>\n```',
  },
};

const api = createFakeApi(async (path) => {
  if (!(path in files)) throw new Error(`missing ${path}`);
  return files[path];
});

function call(method: string, path: string, body?: unknown) {
  return api(
    method,
    new URL(path, 'https://preview.test'),
    body === undefined ? undefined : JSON.stringify(body),
  );
}

const pat = { name: 'Pat', email: 'Pat@Example.com', password: 'secret-password-1' };

beforeEach(() => localStorage.clear());

describe('the preview API', () => {
  it('signs up an account that starts past the tour, with a confirmed email', async () => {
    expect((await call('POST', '/auth/signup', pat)).status).toBe(200);
    const me = await call('GET', '/auth/me');
    expect(me.status).toBe(200);
    expect(me.body).toMatchObject({
      name: 'Pat',
      email: 'pat@example.com',
      role: 'USER',
      emailConfirmed: true,
      interests: null,
    });
    expect((me.body as { onboardedAt: string | null }).onboardedAt).not.toBeNull();
    expect(me.body).not.toHaveProperty('password');
    // Every preview shares this storage, so no password goes in it
    expect(localStorage.getItem('cyberstars.preview.v1')).not.toContain(pat.password);
  });

  it('refuses a second account on the same email', async () => {
    await call('POST', '/auth/signup', pat);
    expect(await call('POST', '/auth/signup', { ...pat, email: 'pat@example.com' })).toEqual({
      status: 409,
      body: { error: 'User already exists' },
    });
  });

  it('signs out and back in with any password, and refuses an unknown email', async () => {
    await call('POST', '/auth/signup', pat);
    await call('POST', '/auth/logout');
    expect((await call('GET', '/auth/me')).status).toBe(401);
    expect(
      await call('POST', '/auth/login', { email: 'sam@example.com', password: pat.password }),
    ).toEqual({ status: 401, body: { error: 'Invalid email or password' } });
    expect(
      (await call('POST', '/auth/login', { email: 'PAT@example.com', password: 'nope-nope-1' }))
        .status,
    ).toBe(200);
    expect((await call('GET', '/auth/me')).status).toBe(200);
  });

  it('keeps a sign-out made while a slower request is still on its way', async () => {
    let release = () => {};
    const slowApi = createFakeApi(async (path) => {
      await new Promise<void>((done) => (release = done));
      return files[path];
    });
    await slowApi('POST', new URL('/auth/signup', 'https://preview.test'), JSON.stringify(pat));
    const progress = slowApi(
      'GET',
      new URL('/api/progress/python', 'https://preview.test'),
      undefined,
    );
    await slowApi('POST', new URL('/auth/logout', 'https://preview.test'), undefined);
    release();
    expect((await progress).status).toBe(200);
    expect((await call('GET', '/auth/me')).status).toBe(401);
  });

  it('answers a guest as the server does: signed out', async () => {
    expect(await call('GET', '/auth/me')).toEqual({
      status: 401,
      body: { error: 'No token provided' },
    });
    expect((await call('GET', '/api/notifications')).status).toBe(401);
    expect((await call('POST', '/api/visits', { path: '/' })).status).toBe(204);
  });

  it('keeps the interests and the profile on the account', async () => {
    await call('POST', '/auth/signup', pat);
    expect((await call('PUT', '/api/profile/interests', { interests: ['python'] })).status).toBe(
      204,
    );
    await call('PATCH', '/api/profile', { bio: 'Hi', role: 'ADMIN' });
    expect((await call('GET', '/auth/me')).body).toMatchObject({
      interests: ['python'],
      bio: 'Hi',
      role: 'USER',
    });
  });

  it('gives a course its lessons, none done, and its XP', async () => {
    await call('POST', '/auth/signup', pat);
    expect((await call('GET', '/api/progress/python')).body).toEqual({
      courseKey: 'python',
      completed: 0,
      total: 2,
      earnedXp: 0,
      totalXp: 40,
      lessons: [
        {
          slug: 'print',
          title: 'Print',
          completed: false,
          completedAt: null,
          lastAccessedAt: null,
        },
        {
          slug: 'variables',
          title: 'Variables',
          completed: false,
          completedAt: null,
          lastAccessedAt: null,
        },
      ],
    });
  });

  it('keeps a lesson’s code apart for each language', async () => {
    await call('POST', '/auth/signup', pat);
    await call('PUT', '/api/progress/trees-graphs/bfs/code', { code: 'py', language: 'python' });
    await call('PUT', '/api/progress/trees-graphs/bfs/code', { code: 'c', language: 'c' });
    expect((await call('GET', '/api/progress/trees-graphs/bfs/code?language=python')).body).toEqual(
      { code: 'py' },
    );
    expect((await call('GET', '/api/progress/trees-graphs/bfs/code?language=java')).body).toEqual({
      code: null,
    });
  });

  it('gives a project’s saved code back with the time it was saved', async () => {
    await call('POST', '/auth/signup', pat);
    expect((await call('GET', '/api/projects/python/league-table/code?lang=en')).body).toEqual({
      code: null,
      updatedAt: null,
    });
    const saved = await call('PUT', '/api/projects/python/league-table/code', {
      code: 'print(1)',
      lang: 'en',
    });
    const { updatedAt } = saved.body as { updatedAt: string };
    expect((await call('GET', '/api/projects/python/league-table/code?lang=en')).body).toEqual({
      code: 'print(1)',
      updatedAt,
    });
  });

  it('starts a web lesson from the site the build wrote for it', async () => {
    expect((await call('GET', '/api/lessons/web-dev/paragraphs/start?lang=ro')).body).toEqual({
      course: '```html index.html\n<p>Salut</p>\n```',
      passed: null,
    });
  });

  it('says what needs the server is not in the preview', async () => {
    await call('POST', '/auth/signup', pat);
    const notHere = { status: 501, body: { error: NOT_IN_PREVIEW } };
    expect(await call('POST', '/api/tests/python/print/run', { code: '' })).toEqual(notHere);
    expect(await call('POST', '/api/tutor/chat', { message: 'hi' })).toEqual(notHere);
    expect(await call('POST', '/auth/forgot-password', { email: 'x@y.z' })).toEqual(notHere);
    expect(await call('GET', '/api/progress/nope')).toEqual({
      status: 400,
      body: { error: 'Invalid course' },
    });
  });
});
