import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { canAccessFeature } from '@cyberstars/shared/features';
import { useUserSocket } from '../hooks/useUserSocket';
import type { UserSocketFrame } from '@cyberstars/shared/notifications';

type FrameHandler = (frame: UserSocketFrame) => void;

interface UserSocketContextValue {
  subscribe: (handler: FrameHandler) => () => void;
  subscribeReopen: (handler: () => void) => () => void;
}

const UserSocketContext = createContext<UserSocketContextValue | null>(null);

// Owns the one shared /ws/user connection at app root and fans each frame out to
// every subscriber. Notifications and messaging both ride this single socket
// (demuxed client-side on `frame.channel`), so we never open two connections.
export function UserSocketProvider({ children }: { children: ReactNode }) {
  const { user, isLoggedIn } = useAuth();
  const enabled =
    isLoggedIn &&
    (canAccessFeature('notifications', user?.role, import.meta.env.PROD) ||
      canAccessFeature('messaging', user?.role, import.meta.env.PROD));

  const handlers = useRef(new Set<FrameHandler>());
  const reopenHandlers = useRef(new Set<() => void>());

  const onFrame = useCallback((frame: UserSocketFrame) => {
    for (const handler of handlers.current) handler(frame);
  }, []);
  const onReopen = useCallback(() => {
    for (const handler of reopenHandlers.current) handler();
  }, []);
  useUserSocket(enabled, onFrame, onReopen);

  const subscribe = useCallback((handler: FrameHandler) => {
    handlers.current.add(handler);
    return () => {
      handlers.current.delete(handler);
    };
  }, []);

  const subscribeReopen = useCallback((handler: () => void) => {
    reopenHandlers.current.add(handler);
    return () => {
      reopenHandlers.current.delete(handler);
    };
  }, []);

  return <UserSocketContext value={{ subscribe, subscribeReopen }}>{children}</UserSocketContext>;
}

// Subscribe to the shared socket for the lifetime of the calling component. The
// latest `onFrame` is always used without re-subscribing.
// eslint-disable-next-line react-refresh/only-export-components
export function useUserSocketFrames(onFrame: FrameHandler): void {
  const ctx = useContext(UserSocketContext);
  const ref = useRef(onFrame);
  useEffect(() => {
    ref.current = onFrame;
  });
  useEffect(() => {
    if (!ctx) return;
    return ctx.subscribe((frame) => ref.current(frame));
  }, [ctx]);
}

// Calls `onReopen` each time the shared socket is back after a drop, to read
// again what may have been pushed meanwhile.
// eslint-disable-next-line react-refresh/only-export-components
export function useUserSocketReopen(onReopen: () => void): void {
  const ctx = useContext(UserSocketContext);
  const ref = useRef(onReopen);
  useEffect(() => {
    ref.current = onReopen;
  });
  useEffect(() => {
    if (!ctx) return;
    return ctx.subscribeReopen(() => ref.current());
  }, [ctx]);
}
