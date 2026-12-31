import http from 'http';
import type { AddressInfo } from 'net';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Response } from 'express';
import { requestSignal } from './runs.controller.js';

// On a real server, since what matters is when Node says a request closed
let server: http.Server;

async function serve(onRequest: (signal: AbortSignal, res: http.ServerResponse) => void) {
  server = http.createServer((_req, res) => onRequest(requestSignal(res as Response), res));
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

afterEach(() => new Promise((resolve) => server.close(resolve)));

describe('requestSignal', () => {
  it('aborts when the page leaves before the answer', async () => {
    let signal: AbortSignal | undefined;
    const url = await serve((s) => (signal = s));
    const page = new AbortController();
    const asked = fetch(url, { signal: page.signal }).catch(() => {});
    await vi.waitFor(() => expect(signal).toBeDefined());
    expect(signal!.aborted).toBe(false);
    page.abort();
    await asked;
    await vi.waitFor(() => expect(signal!.aborted).toBe(true));
  });

  it('stays quiet once the answer went out', async () => {
    let signal: AbortSignal | undefined;
    let closed = false;
    const url = await serve((s, res) => {
      signal = s;
      res.on('close', () => (closed = true));
      res.end('done');
    });
    expect(await (await fetch(url)).text()).toBe('done');
    await vi.waitFor(() => expect(closed).toBe(true));
    expect(signal!.aborted).toBe(false);
  });
});
