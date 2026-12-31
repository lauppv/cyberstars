import { describe, it, expect, vi, beforeEach, afterEach, type MockInstance } from 'vitest';
import request from 'supertest';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { SESSION_COOKIE } from '../testing/sessions.js';
import { AVATARS_DIR } from '../config/paths.js';

process.env.DB_USER = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'test';
process.env.DB_PASSWORD = 'test';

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

vi.mock('@prisma/client', () => ({
  PrismaClient: class {
    constructor() {
      return makePrismaProxy();
    }
  },
}));
vi.mock('../config/db.js', () => ({ prisma: makePrismaProxy() }));

const mockUserRepo = {
  findByEmail: vi.fn().mockResolvedValue(null),
  findById: vi.fn().mockResolvedValue(null),
  create: vi.fn().mockResolvedValue(null),
  updateProfile: vi.fn().mockResolvedValue(null),
  saveInterests: vi.fn().mockResolvedValue(undefined),
  saveCodeLanguage: vi.fn().mockResolvedValue(undefined),
  saveShowEmoji: vi.fn().mockResolvedValue(undefined),
  markOnboarded: vi.fn().mockResolvedValue(undefined),
  getRole: vi.fn().mockResolvedValue('USER'),
};
vi.mock('../repositories/user.repository.js', () => mockUserRepo);
vi.mock('../repositories/curriculum.repository.js', () => ({
  getLessonsByCourse: vi.fn().mockResolvedValue([]),
  getLessonCount: vi.fn().mockResolvedValue(0),
}));
vi.mock('../repositories/progress.repository.js', () => ({
  getProgress: vi.fn().mockResolvedValue([]),
  markComplete: vi.fn().mockResolvedValue(null),
  getSavedCode: vi.fn().mockResolvedValue(null),
  saveCode: vi.fn().mockResolvedValue(null),
  trackAccess: vi.fn().mockResolvedValue(null),
}));

vi.mock('file-type', () => ({
  fileTypeFromBuffer: vi.fn().mockResolvedValue({ mime: 'image/png', ext: 'png' }),
}));

const { app } = await import('../app.js');
const { fileTypeFromBuffer } = await import('file-type');
const mockFileType = vi.mocked(fileTypeFromBuffer);

vi.mock('../repositories/session.repository.js', async () =>
  (await import('../testing/sessions.js')).fakeSessionRepo(1),
);

beforeEach(() => vi.clearAllMocks());

// The uploads write real files; take back the ones these tests made.
const written: string[] = [];
afterEach(async () => {
  await Promise.all(
    written
      .splice(0)
      .map((url) => fs.rm(path.join(AVATARS_DIR, path.basename(url)), { force: true })),
  );
});

const png = () =>
  sharp({ create: { width: 30, height: 20, channels: 3, background: '#123' } })
    .png()
    .toBuffer();

describe('PATCH /api/profile', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).patch('/api/profile');
    expect(res.status).toBe(401);
  });

  it('updates bio', async () => {
    const res = await request(app)
      .patch('/api/profile')
      .set('Cookie', SESSION_COOKIE)
      .send({ bio: 'Hello world' });

    expect(res.status).toBe(200);
    expect(mockUserRepo.updateProfile).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ bio: 'Hello world' }),
    );
  });

  it('clears bio when empty string', async () => {
    const res = await request(app)
      .patch('/api/profile')
      .set('Cookie', SESSION_COOKIE)
      .send({ bio: '' });

    expect(res.status).toBe(200);
    expect(mockUserRepo.updateProfile).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ bio: null }),
    );
  });

  it('sets status with 24h expiry', async () => {
    const before = Date.now();
    const res = await request(app)
      .patch('/api/profile')
      .set('Cookie', SESSION_COOKIE)
      .send({ status: 'Coding' });

    expect(res.status).toBe(200);
    const call = mockUserRepo.updateProfile.mock.calls[0];
    expect(call[1].status).toBe('Coding');
    expect(call[1].statusExpiresAt.getTime()).toBeGreaterThanOrEqual(
      before + 24 * 60 * 60 * 1000 - 1000,
    );
  });

  it('truncates bio at 200 chars', async () => {
    const res = await request(app)
      .patch('/api/profile')
      .set('Cookie', SESSION_COOKIE)
      .send({ bio: 'x'.repeat(300) });

    expect(res.status).toBe(200);
    expect(mockUserRepo.updateProfile.mock.calls[0][1].bio).toHaveLength(200);
  });

  it('clears status and expiresAt when status is empty string', async () => {
    const res = await request(app)
      .patch('/api/profile')
      .set('Cookie', SESSION_COOKIE)
      .send({ status: '' });

    expect(res.status).toBe(200);
    const call = mockUserRepo.updateProfile.mock.calls[0];
    expect(call[1].status).toBeNull();
    expect(call[1].statusExpiresAt).toBeNull();
  });

  it('forwards repository errors to the error handler', async () => {
    mockUserRepo.updateProfile.mockRejectedValueOnce(new Error('DB down'));
    const res = await request(app)
      .patch('/api/profile')
      .set('Cookie', SESSION_COOKIE)
      .send({ bio: 'hi' });

    expect(res.status).toBe(500);
  });
});

describe('PUT /api/profile/interests', () => {
  const put = (body: object) =>
    request(app).put('/api/profile/interests').set('Cookie', SESSION_COOKIE).send(body);

  it('returns 401 without token', async () => {
    const res = await request(app)
      .put('/api/profile/interests')
      .send({ interests: ['c'] });
    expect(res.status).toBe(401);
  });

  it('saves the picked interests', async () => {
    const res = await put({ interests: ['linux', 'algorithms'] });
    expect(res.status).toBe(204);
    expect(mockUserRepo.saveInterests).toHaveBeenCalledWith(1, ['linux', 'algorithms']);
  });

  it('refuses none, an unknown one or the same one twice', async () => {
    for (const interests of [[], ['kotlin'], ['c', 'c']]) {
      expect((await put({ interests })).status).toBe(400);
    }
    expect(mockUserRepo.saveInterests).not.toHaveBeenCalled();
  });
});

describe('POST /api/profile/skip-tour', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).post('/api/profile/skip-tour');
    expect(res.status).toBe(401);
  });

  it('ends the tour without finishing its lesson', async () => {
    const res = await request(app).post('/api/profile/skip-tour').set('Cookie', SESSION_COOKIE);
    expect(res.status).toBe(204);
    expect(mockUserRepo.markOnboarded).toHaveBeenCalledWith(1);
  });
});

describe('PUT /api/profile/code-language', () => {
  const put = (body: object) =>
    request(app).put('/api/profile/code-language').set('Cookie', SESSION_COOKIE).send(body);

  it('returns 401 without token', async () => {
    const res = await request(app).put('/api/profile/code-language').send({ language: 'c' });
    expect(res.status).toBe(401);
  });

  it('saves the language picked', async () => {
    const res = await put({ language: 'java' });
    expect(res.status).toBe(204);
    expect(mockUserRepo.saveCodeLanguage).toHaveBeenCalledWith(1, 'java');
  });

  it('refuses a language the lessons are not taught in', async () => {
    for (const language of ['ruby', 'algo-c', undefined]) {
      expect((await put({ language })).status).toBe(400);
    }
    expect(mockUserRepo.saveCodeLanguage).not.toHaveBeenCalled();
  });

  it('passes a storage failure on as an error', async () => {
    mockUserRepo.saveCodeLanguage.mockRejectedValueOnce(new Error('db down'));
    expect((await put({ language: 'c' })).status).toBe(500);
  });
});

describe('PUT /api/profile/show-emoji', () => {
  const put = (body: object) =>
    request(app).put('/api/profile/show-emoji').set('Cookie', SESSION_COOKIE).send(body);

  it('returns 401 without token', async () => {
    const res = await request(app).put('/api/profile/show-emoji').send({ showEmoji: false });
    expect(res.status).toBe(401);
  });

  it('saves the choice', async () => {
    expect((await put({ showEmoji: false })).status).toBe(204);
    expect(mockUserRepo.saveShowEmoji).toHaveBeenCalledWith(1, false);
  });

  it('refuses anything but true or false', async () => {
    for (const showEmoji of ['yes', 1, null, undefined]) {
      expect((await put({ showEmoji })).status).toBe(400);
    }
    expect(mockUserRepo.saveShowEmoji).not.toHaveBeenCalled();
  });
});

describe('POST /api/profile/avatar', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).post('/api/profile/avatar');
    expect(res.status).toBe(401);
  });

  it('uploads avatar successfully', async () => {
    mockFileType.mockResolvedValue({ mime: 'image/png', ext: 'png' } as never);
    mockUserRepo.findById.mockResolvedValue({ avatarUrl: null });

    const res = await request(app)
      .post('/api/profile/avatar')
      .set('Cookie', SESSION_COOKIE)
      .attach('avatar', await png(), 'test.png');
    written.push(res.body.avatarUrl);

    expect(res.status).toBe(200);
    expect(res.body.avatarUrl).toMatch(/^\/uploads\/avatars\/1-\d+\.webp$/);
    expect(mockUserRepo.updateProfile).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ avatarUrl: expect.stringContaining('/uploads/avatars/') }),
    );
  });

  it('rejects invalid file type', async () => {
    mockFileType.mockResolvedValue({ mime: 'application/pdf', ext: 'pdf' } as never);

    const res = await request(app)
      .post('/api/profile/avatar')
      .set('Cookie', SESSION_COOKIE)
      .attach('avatar', Buffer.from('fakepdf'), 'test.pdf');

    expect(res.status).toBe(400);
  });

  it('replaces existing avatar when user already has one', async () => {
    mockFileType.mockResolvedValue({ mime: 'image/png', ext: 'png' } as never);
    mockUserRepo.findById.mockResolvedValue({ avatarUrl: '/uploads/avatars/old.png' });

    const res = await request(app)
      .post('/api/profile/avatar')
      .set('Cookie', SESSION_COOKIE)
      .attach('avatar', await png(), 'test.png');
    written.push(res.body.avatarUrl);

    expect(res.status).toBe(200);
    expect(mockUserRepo.updateProfile).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ avatarUrl: expect.stringContaining('/uploads/avatars/') }),
    );
  });
  it('saves a phone photo without its location or any other EXIF', async () => {
    const { fileTypeFromBuffer: realFileType } =
      await vi.importActual<typeof import('file-type')>('file-type');
    mockFileType.mockImplementation(realFileType as never);
    mockUserRepo.findById.mockResolvedValue({ avatarUrl: null });
    const photo = await sharp({
      create: { width: 400, height: 300, channels: 3, background: '#888' },
    })
      .jpeg()
      .withExif({
        IFD0: { Copyright: 'home-secret' },
        IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '45/1 45/1 0/1' },
      })
      .toBuffer();

    const res = await request(app)
      .post('/api/profile/avatar')
      .set('Cookie', SESSION_COOKIE)
      .attach('avatar', photo, 'photo.jpg');
    written.push(res.body.avatarUrl);

    expect(res.status).toBe(200);
    const saved = await fs.readFile(path.join(AVATARS_DIR, path.basename(res.body.avatarUrl)));
    const meta = await sharp(saved).metadata();
    expect(meta.format).toBe('webp');
    expect(meta.exif).toBeUndefined();
    expect(saved.includes('home-secret')).toBe(false);
  });

  it('refuses a broken picture with a 400 and keeps the old avatar', async () => {
    mockFileType.mockResolvedValue({ mime: 'image/png', ext: 'png' } as never);
    mockUserRepo.findById.mockResolvedValue({ avatarUrl: '/uploads/avatars/old.png' });

    const res = await request(app)
      .post('/api/profile/avatar')
      .set('Cookie', SESSION_COOKIE)
      .attach('avatar', Buffer.from('fakepng'), 'test.png');

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/couldn't read/);
    expect(mockUserRepo.updateProfile).not.toHaveBeenCalled();
  });
});

describe('POST /api/profile/avatar with a request it cannot read', () => {
  let log: MockInstance;
  beforeEach(() => {
    log = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => log.mockRestore());

  const post = () => request(app).post('/api/profile/avatar').set('Cookie', SESSION_COOKIE);

  it('answers 413 to a picture over 2 MB, and logs nothing', async () => {
    const res = await post().attach('avatar', Buffer.alloc(2 * 1024 * 1024 + 1), 'big.png');
    expect(res.status).toBe(413);
    expect(res.body).toEqual({ error: 'This picture is too big. Try a smaller one.' });
    expect(log).not.toHaveBeenCalled();
    expect(mockUserRepo.updateProfile).not.toHaveBeenCalled();
  });

  it('answers 400 to a file under another name, and logs nothing', async () => {
    const res = await post().attach('photo', Buffer.from('x'), 'a.png');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });

  it('answers 400 to a form cut short, and logs nothing', async () => {
    const res = await post()
      .set('Content-Type', 'multipart/form-data; boundary=x')
      .send('--x\r\nbroken');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid request' });
    expect(log).not.toHaveBeenCalled();
  });
});

describe('DELETE /api/profile/avatar', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).delete('/api/profile/avatar');
    expect(res.status).toBe(401);
  });

  it('removes avatar', async () => {
    mockUserRepo.findById.mockResolvedValue({ avatarUrl: '/uploads/avatars/old.png' });

    const res = await request(app).delete('/api/profile/avatar').set('Cookie', SESSION_COOKIE);

    expect(res.status).toBe(200);
    expect(mockUserRepo.updateProfile).toHaveBeenCalledWith(1, { avatarUrl: null });
  });
});
