// Loaded only in a pull request's preview build (main.tsx, VITE_PREVIEW): it
// takes over fetch() for /api and /auth, answering from fakeApi.ts, and
// WebSocket for /ws, so nothing leaves the browser for a server.
import { withBase } from '../basePath';
import { createFakeApi, NOT_IN_PREVIEW } from './fakeApi';

const realFetch = window.fetch.bind(window);

async function readFile(path: string): Promise<unknown> {
  const res = await realFetch(withBase(path));
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

const answer = createFakeApi(readFile);

function isApi(url: URL): boolean {
  return (
    url.origin === window.location.origin &&
    (url.pathname.startsWith('/api/') || url.pathname.startsWith('/auth/'))
  );
}

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const request = input instanceof Request ? input : null;
  const url = new URL(request ? request.url : String(input), window.location.href);
  if (!isApi(url)) return realFetch(input, init);
  const method = (init?.method ?? request?.method ?? 'GET').toUpperCase();
  const body = init?.body ?? (request ? await request.text() : undefined);
  const result = await answer(method, url, body);
  // As the server: an empty answer carries no type, so nothing reads it as JSON
  if (result.status === 204 || method === 'HEAD')
    return new Response(null, { status: result.status });
  return new Response(JSON.stringify(result.body ?? null), {
    status: result.status,
    headers: { 'Content-Type': 'application/json' },
  });
};

// A socket that opens and stays quiet: the presence and the user's events have
// nothing to say in a preview. A run gets one line saying it can't run here.
class PreviewSocket extends EventTarget {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSING = 2;
  static readonly CLOSED = 3;
  readonly CONNECTING = 0;
  readonly OPEN = 1;
  readonly CLOSING = 2;
  readonly CLOSED = 3;

  readyState = PreviewSocket.CONNECTING;
  onopen: ((event: Event) => void) | null = null;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;
  onclose: ((event: CloseEvent) => void) | null = null;
  private readonly isRun: boolean;

  constructor(url: string | URL) {
    super();
    this.isRun = new URL(String(url), window.location.href).pathname.endsWith('/ws/run');
    setTimeout(() => {
      if (this.readyState !== PreviewSocket.CONNECTING) return;
      this.readyState = PreviewSocket.OPEN;
      this.fire('open', new Event('open'));
    }, 0);
  }

  send(data: string): void {
    if (!this.isRun || this.readyState !== PreviewSocket.OPEN) return;
    const msg = JSON.parse(data) as { type: string };
    if (msg.type !== 'run') return;
    setTimeout(() => {
      this.message({ type: 'stderr', data: `${NOT_IN_PREVIEW}: running code needs the server.\n` });
      this.message({ type: 'exit', code: 1 });
    }, 0);
  }

  close(): void {
    if (this.readyState === PreviewSocket.CLOSED) return;
    this.readyState = PreviewSocket.CLOSED;
    setTimeout(() => this.fire('close', new CloseEvent('close', { code: 1000 })), 0);
  }

  private message(msg: unknown): void {
    if (this.readyState !== PreviewSocket.OPEN) return;
    this.fire('message', new MessageEvent('message', { data: JSON.stringify(msg) }));
  }

  private fire(type: 'open' | 'message' | 'close', event: Event): void {
    this.dispatchEvent(event);
    if (type === 'open') this.onopen?.(event);
    if (type === 'message') this.onmessage?.(event as MessageEvent);
    if (type === 'close') this.onclose?.(event as CloseEvent);
  }
}

window.WebSocket = PreviewSocket as unknown as typeof WebSocket;
