import { describe, it, expect } from 'vitest';
import { createAuthenticatedAgent } from './helpers.js';

const CODE = '/api/projects/python/library-desk/code';
const TAB = '6f1c2b1e-4d5a-4b8e-9c3f-2a7d8e9f0a1b';
const OTHER_TAB = '0b9e8d7c-6a5f-4e3d-8c2b-1a0f9e8d7c6b';

describe('Project code', () => {
  it('keeps a tab’s newest save when an older one arrives after it', async () => {
    const { agent } = await createAuthenticatedAgent();
    await agent.put(CODE).send({ code: 'v2', writer: TAB, seq: 2 }).expect(204);
    await agent.put(CODE).send({ code: 'v1', writer: TAB, seq: 1 }).expect(204);
    expect((await agent.get(CODE).expect(200)).body.code).toBe('v2');
  });

  it('takes another tab’s save, whatever its number', async () => {
    const { agent } = await createAuthenticatedAgent();
    await agent.put(CODE).send({ code: 'here', writer: TAB, seq: 5 }).expect(204);
    await agent.put(CODE).send({ code: 'there', writer: OTHER_TAB, seq: 1 }).expect(204);
    expect((await agent.get(CODE).expect(200)).body.code).toBe('there');
  });
});
