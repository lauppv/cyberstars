import path from 'path';
import { describe, it, expect, vi } from 'vitest';
import { agent, createAuthenticatedAgent, userIdFor } from './helpers.js';
import { prisma } from '../../src/config/db.js';

// The server reads its books from the test fixtures here, so these tests
// don't hang on a book the site publishes
vi.mock('@cyberstars/content/paths', async (importOriginal) => {
  const paths = await importOriginal<typeof import('@cyberstars/content/paths')>();
  return {
    ...paths,
    BOOKS_DIR: path.join(path.dirname(paths.BOOKS_DIR), 'test-fixtures', 'books'),
  };
});

// The sample book of packages/content/test-fixtures/books, which a Python
// lesson's course owns, so it is open to every account
const BOOKMARK = '/api/books/sample-book/bookmark';
const TAB = '6f1c2b1e-4d5a-4b8e-9c3f-2a7d8e9f0a1b';
const OTHER_TAB = '0b9e8d7c-6a5f-4e3d-8c2b-1a0f9e8d7c6b';

// A save of the place, as the tab TAB sends it
function place(chapter: string, block: number, seq = 1, writer = TAB) {
  return { chapter, block, writer, seq };
}

describe('Book bookmarks', () => {
  it('keeps one place per book, the last one saved', async () => {
    const { agent: a } = await createAuthenticatedAgent();

    expect((await a.get(BOOKMARK).expect(200)).body.bookmark).toBeNull();

    await a
      .put(BOOKMARK)
      .send(place('counting-in-binary', 4, 1))
      .expect(200);
    await a
      .put(BOOKMARK)
      .send(place('adding-two-numbers', 2, 2))
      .expect(200);

    expect((await a.get(BOOKMARK).expect(200)).body.bookmark).toEqual({
      chapter: 'adding-two-numbers',
      block: 2,
    });
  });

  it("keeps a tab's newest place when an older save arrives after it", async () => {
    const { agent: a } = await createAuthenticatedAgent();
    await a
      .put(BOOKMARK)
      .send(place('adding-two-numbers', 9, 2))
      .expect(200);
    await a
      .put(BOOKMARK)
      .send(place('counting-in-binary', 4, 1))
      .expect(200);
    await a
      .put(BOOKMARK)
      .send(place('counting-in-binary', 5, 2))
      .expect(200);
    expect((await a.get(BOOKMARK).expect(200)).body.bookmark).toEqual({
      chapter: 'adding-two-numbers',
      block: 9,
    });
  });

  it("takes another tab's place, whatever its number", async () => {
    const { agent: a } = await createAuthenticatedAgent();
    await a
      .put(BOOKMARK)
      .send(place('adding-two-numbers', 9, 5))
      .expect(200);
    await a
      .put(BOOKMARK)
      .send(place('counting-in-binary', 4, 1, OTHER_TAB))
      .expect(200);
    expect((await a.get(BOOKMARK).expect(200)).body.bookmark).toEqual({
      chapter: 'counting-in-binary',
      block: 4,
    });
  });

  it("keeps each account's place apart", async () => {
    const { agent: a } = await createAuthenticatedAgent();
    const { agent: b } = await createAuthenticatedAgent();

    await a.put(BOOKMARK).send(place('counting-in-binary', 7)).expect(200);

    expect((await b.get(BOOKMARK).expect(200)).body.bookmark).toBeNull();
  });

  it('refuses a book or a chapter that does not exist, and a wrong place', async () => {
    const { agent: a } = await createAuthenticatedAgent();

    await a.get('/api/books/no-such-book/bookmark').expect(404);
    await a.put('/api/books/no-such-book/bookmark').send(place('x', 0)).expect(404);
    await a.get('/api/books/..%2Fsample-book/bookmark').expect(404);
    await a.put(BOOKMARK).send(place('no-such-chapter', 0)).expect(400);
    await a.put(BOOKMARK).send(place('counting-in-binary', -1)).expect(400);
    await a.put(BOOKMARK).send(place('counting-in-binary', 1.5)).expect(400);
    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', writer: TAB, seq: 1 }).expect(400);
    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', block: 0 }).expect(400);
    await a
      .put(BOOKMARK)
      .send(place('counting-in-binary', 0, 1, 'tab'))
      .expect(400);
    await a
      .put(BOOKMARK)
      .send(place('counting-in-binary', 0, -1))
      .expect(400);

    expect(await prisma.userBookmark.count()).toBe(0);
  });

  it('keeps nothing for a guest', async () => {
    await agent().get(BOOKMARK).expect(401);
    await agent().put(BOOKMARK).send(place('counting-in-binary', 0)).expect(401);
  });

  it('deletes the bookmarks with the account', async () => {
    const { agent: a, email } = await createAuthenticatedAgent();
    await a.put(BOOKMARK).send(place('counting-in-binary', 3)).expect(200);
    expect(await prisma.userBookmark.count()).toBe(1);

    await prisma.user.delete({ where: { id: await userIdFor(email) } });

    expect(await prisma.userBookmark.count()).toBe(0);
  });
});
