import type { WebSocket, WebSocketServer } from 'ws';

// Cloudflare closes a WebSocket that stays silent for about two minutes
const PING_MS = 30_000;

/**
 * Pings every socket open on `servers`, over and over, so nothing between the
 * page and the server takes a silent one for dead. A browser answers on its
 * own; a socket that didn't answer the ping before is gone without a word (a
 * laptop asleep, a network lost), so it's closed. Hands back what stops it.
 */
export function keepAlive(
  servers: Pick<WebSocketServer, 'clients'>[],
  everyMs = PING_MS,
): () => void {
  const unanswered = new WeakSet<WebSocket>();
  const timer = setInterval(() => {
    for (const { clients } of servers) {
      for (const ws of clients) {
        if (unanswered.has(ws)) {
          ws.terminate();
          continue;
        }
        unanswered.add(ws);
        ws.once('pong', () => unanswered.delete(ws));
        ws.ping();
      }
    }
  }, everyMs);
  timer.unref();
  return () => clearInterval(timer);
}
