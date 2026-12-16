import { describe, it, expect } from 'vitest';
import { agent, createAuthenticatedAgent, userIdFor } from './helpers.js';
import { prisma } from '../../src/config/db.js';

async function admin() {
  const { agent: a, email } = await createAuthenticatedAgent();
  const id = await userIdFor(email);
  await prisma.user.update({ where: { id }, data: { role: 'ADMIN' } });
  return a;
}

// A day so many days from today, in Romania
const dayFrom = (n: number) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(
    Date.now() + n * 24 * 60 * 60 * 1000,
  );

const update = (title: string, day = dayFrom(0)) => ({
  day,
  icon: 'terminal',
  color: '#FCC624',
  title: { en: title, ro: `${title} RO` },
  text: { en: 'First.\n\nSecond.', ro: 'Primul.\n\nAl doilea.' },
});

describe('Updates', () => {
  it('only an admin writes them and sees them all; a guest sees none', async () => {
    const { agent: user } = await createAuthenticatedAgent();
    await user.get('/api/admin/updates').expect(403);
    await user.post('/api/admin/updates').send(update('Hi')).expect(403);
    await user.put('/api/admin/updates/1').send(update('Hi')).expect(403);
    await user.delete('/api/admin/updates/1').expect(403);
    await agent().get('/api/updates').expect(401);
    expect(await prisma.update.count()).toBe(0);
  });

  it('show on the dashboard for 14 days from their day, newest first', async () => {
    const a = await admin();
    const written: [string, number][] = [
      ['Gone', -14],
      ['Last day', -13],
      ['Today', 0],
      ['Today too', 0],
      ['Tomorrow', 1],
    ];
    for (const [title, n] of written) {
      await a
        .post('/api/admin/updates')
        .send(update(title, dayFrom(n)))
        .expect(204);
    }
    const { agent: user } = await createAuthenticatedAgent();
    const { body } = await user.get('/api/updates').expect(200);
    expect(body.map((u: { title: { en: string } }) => u.title.en)).toEqual([
      'Today too',
      'Today',
      'Last day',
    ]);
    expect(body[0]).toEqual({ id: expect.any(Number), ...update('Today too') });

    const all = (await a.get('/api/admin/updates').expect(200)).body;
    expect(
      all.map((u: { title: { en: string }; status: string }) => [u.title.en, u.status]),
    ).toEqual([
      ['Tomorrow', 'scheduled'],
      ['Today too', 'live'],
      ['Today', 'live'],
      ['Last day', 'live'],
      ['Gone', 'over'],
    ]);
  });

  it('are changed and deleted, with a 404 once gone', async () => {
    const a = await admin();
    await a.post('/api/admin/updates').send(update('Typo')).expect(204);
    const { id } = await prisma.update.findFirstOrThrow();
    await a.put(`/api/admin/updates/${id}`).send(update('Fixed ')).expect(204);
    expect((await a.get('/api/updates')).body).toEqual([
      { id, ...update('Fixed'), title: { en: 'Fixed', ro: 'Fixed  RO' } },
    ]);

    await a.delete(`/api/admin/updates/${id}`).expect(204);
    expect((await a.get('/api/updates')).body).toEqual([]);
    await a.put(`/api/admin/updates/${id}`).send(update('Late')).expect(404);
    await a.delete(`/api/admin/updates/${id}`).expect(404);
  });

  it('refuses one half translated, or with a day, an icon or a colour that is not one', async () => {
    const a = await admin();
    const good = update('Hi');
    for (const bad of [
      { ...good, title: { en: 'Hi', ro: '  ' } },
      { ...good, title: { en: 'x'.repeat(81), ro: 'Hi' } },
      { ...good, text: { en: 'Hi' } },
      { ...good, text: { en: 'Hi', ro: 'x'.repeat(1001) } },
      { ...good, day: '2026-02-30' },
      { ...good, day: undefined },
      { ...good, icon: 'skull' },
      { ...good, color: 'red' },
    ]) {
      await a.post('/api/admin/updates').send(bad).expect(400);
    }
    expect(await prisma.update.count()).toBe(0);
  });
});
