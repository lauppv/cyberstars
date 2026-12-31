import { describe, it, expect, afterEach } from 'vitest';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { WebSocket, WebSocketServer } from 'ws';
import { keepAlive } from './ws-keepalive.js';

// Real sockets, since the pings and their answers are the `ws` package's own
const PING_MS = 50;

let server: WebSocketServer;
let stop: () => void;

async function connect(options?: { autoPong: boolean }): Promise<WebSocket> {
  server = new WebSocketServer({ port: 0, host: '127.0.0.1' });
  await once(server, 'listening');
  stop = keepAlive([server], PING_MS);
  const ws = new WebSocket(`ws://127.0.0.1:${(server.address() as AddressInfo).port}`, options);
  await once(ws, 'open');
  return ws;
}

afterEach(() => {
  stop();
  for (const ws of server.clients) ws.terminate();
  server.close();
});

describe('keepAlive', () => {
  it('pings a silent socket again and again, and keeps one that answers', async () => {
    const ws = await connect();
    for (let i = 0; i < 4; i++) await once(ws, 'ping');
    expect(ws.readyState).toBe(WebSocket.OPEN);
    expect(server.clients.size).toBe(1);
  });

  it('closes a socket that did not answer the ping before', async () => {
    const ws = await connect({ autoPong: false });
    let pings = 0;
    ws.on('ping', () => pings++);
    const [code] = (await once(ws, 'close')) as [number];
    expect(code).toBe(1006);
    expect(pings).toBe(1);
  });

  it('pings no more once stopped', async () => {
    const ws = await connect();
    await once(ws, 'ping');
    stop();
    let pings = 0;
    ws.on('ping', () => pings++);
    await new Promise((resolve) => setTimeout(resolve, PING_MS * 3));
    expect(pings).toBe(0);
  });
});
