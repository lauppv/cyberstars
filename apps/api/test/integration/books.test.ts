import { describe, it, expect } from 'vitest';
import { agent, createAuthenticatedAgent, userIdFor } from './helpers.js';
import { prisma } from '../../src/config/db.js';

// The sample book under packages/content/books, which a Python lesson's
// course owns, so it is open to every account
const BOOKMARK = '/api/books/sample-book/bookmark';

describe('Book bookmarks', () => {
  it('keeps one place per book, the last one saved', async () => {
    const { agent: a } = await createAuthenticatedAgent();

    expect((await a.get(BOOKMARK).expect(200)).body.bookmark).toBeNull();

    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', block: 4 }).expect(200);
    await a.put(BOOKMARK).send({ chapter: 'adding-two-numbers', block: 2 }).expect(200);

    expect((await a.get(BOOKMARK).expect(200)).body.bookmark).toEqual({
      chapter: 'adding-two-numbers',
      block: 2,
    });
  });

  it("keeps each account's place apart", async () => {
    const { agent: a } = await createAuthenticatedAgent();
    const { agent: b } = await createAuthenticatedAgent();

    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', block: 7 }).expect(200);

    expect((await b.get(BOOKMARK).expect(200)).body.bookmark).toBeNull();
  });

  it('refuses a book or a chapter that does not exist, and a wrong place', async () => {
    const { agent: a } = await createAuthenticatedAgent();

    await a.get('/api/books/no-such-book/bookmark').expect(404);
    await a.put('/api/books/no-such-book/bookmark').send({ chapter: 'x', block: 0 }).expect(404);
    await a.get('/api/books/..%2Fsample-book/bookmark').expect(404);
    await a.put(BOOKMARK).send({ chapter: 'no-such-chapter', block: 0 }).expect(400);
    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', block: -1 }).expect(400);
    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', block: 1.5 }).expect(400);
    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary' }).expect(400);

    expect(await prisma.userBookmark.count()).toBe(0);
  });

  it('keeps nothing for a guest', async () => {
    await agent().get(BOOKMARK).expect(401);
    await agent().put(BOOKMARK).send({ chapter: 'counting-in-binary', block: 0 }).expect(401);
  });

  it('deletes the bookmarks with the account', async () => {
    const { agent: a, email } = await createAuthenticatedAgent();
    await a.put(BOOKMARK).send({ chapter: 'counting-in-binary', block: 3 }).expect(200);
    expect(await prisma.userBookmark.count()).toBe(1);

    await prisma.user.delete({ where: { id: await userIdFor(email) } });

    expect(await prisma.userBookmark.count()).toBe(0);
  });
});
