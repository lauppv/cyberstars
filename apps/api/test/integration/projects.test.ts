import { describe, it, expect } from 'vitest';
import { createAuthenticatedAgent } from './helpers.js';

const CODE = '/api/projects/python/library-desk/code';
const TAB = '6f1c2b1e-4d5a-4b8e-9c3f-2a7d8e9f0a1b';
const OTHER_TAB = '0b9e8d7c-6a5f-4e3d-8c2b-1a0f9e8d7c6b';

describe('Project code', () => {
  it('answers null before the first save', async () => {
    const { agent } = await createAuthenticatedAgent();
    expect((await agent.get(CODE).expect(200)).body).toEqual({ code: null, updatedAt: null });
  });

  it('keeps a tab’s newest save when an older one arrives after it', async () => {
    const { agent } = await createAuthenticatedAgent();
    const v2 = await agent.put(CODE).send({ code: 'v2', writer: TAB, seq: 2 }).expect(200);
    const v1 = await agent.put(CODE).send({ code: 'v1', writer: TAB, seq: 1 }).expect(200);
    // The dropped save answers when the code the account holds was saved
    expect(v1.body.updatedAt).toBe(v2.body.updatedAt);
    const saved = (await agent.get(CODE).expect(200)).body;
    expect(saved).toEqual({ code: 'v2', updatedAt: v2.body.updatedAt });
  });

  it('takes another tab’s save, whatever its number', async () => {
    const { agent } = await createAuthenticatedAgent();
    await agent.put(CODE).send({ code: 'here', writer: TAB, seq: 5 }).expect(200);
    await agent.put(CODE).send({ code: 'there', writer: OTHER_TAB, seq: 1 }).expect(200);
    expect((await agent.get(CODE).expect(200)).body.code).toBe('there');
  });

  it('keeps the Romanian page’s code apart from the English one', async () => {
    const { agent } = await createAuthenticatedAgent();
    await agent.put(CODE).send({ code: 'list', writer: TAB, seq: 1 }).expect(200);
    await agent.put(CODE).send({ code: 'lista', writer: TAB, seq: 2, lang: 'ro' }).expect(200);
    expect((await agent.get(CODE).expect(200)).body.code).toBe('list');
    expect((await agent.get(`${CODE}?lang=ro`).expect(200)).body.code).toBe('lista');
  });

  it('names the languages the student wrote code in, an empty editor not counted', async () => {
    const { agent } = await createAuthenticatedAgent();
    const LANGS = '/api/projects/python/library-desk/langs';
    expect((await agent.get(LANGS).expect(200)).body).toEqual({ langs: [] });
    await agent.put(CODE).send({ code: 'list', writer: TAB, seq: 1 }).expect(200);
    await agent.put(CODE).send({ code: '', writer: TAB, seq: 2, lang: 'ro' }).expect(200);
    expect((await agent.get(LANGS).expect(200)).body).toEqual({ langs: ['en'] });
  });
});
