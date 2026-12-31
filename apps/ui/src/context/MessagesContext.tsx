import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { canAccessFeature } from '@cyberstars/shared/features';
import { useUserSocketFrames } from './UserSocketContext';
import { useCatchUp } from '../hooks/useCatchUp';
import * as messagesService from '../services/messagesService';
import type { ConversationDTO, MessageDTO } from '@cyberstars/shared/messages';
import type { UserSocketFrame } from '@cyberstars/shared/notifications';

interface MessagesContextValue {
  enabled: boolean;
  conversations: ConversationDTO[];
  totalUnread: number;
  loading: boolean;
  // The last inbox load failed; the page shows it only when it has no list to keep
  loadFailed: boolean;
  refresh: () => void;
  // Sends the first message to someone, which creates the conversation
  startWith: (recipientId: number, content: string) => Promise<ConversationDTO>;
  // The page marks which conversation is on screen so incoming messages for it
  // don't inflate the unread badge (they're being read live).
  setActiveConversation: (id: number | null) => void;
  markConversationRead: (id: number) => void;
  // Takes a conversation out of the inbox at once, as after a block or a
  // delete, without waiting for a reload that might fail
  dropConversation: (id: number) => void;
}

const MessagesContext = createContext<MessagesContextValue | null>(null);

export function MessagesProvider({ children }: { children: ReactNode }) {
  const { user, isLoggedIn } = useAuth();
  const enabled = isLoggedIn && canAccessFeature('messaging', user?.role, import.meta.env.PROD);

  const [conversations, setConversations] = useState<ConversationDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const activeRef = useRef<number | null>(null);
  // Mirror of the known conversation ids, so a socket frame can decide whether a
  // conversation is new (→ refetch) without an impure read inside a state updater.
  const knownIds = useRef<Set<number>>(new Set());
  useEffect(() => {
    knownIds.current = new Set(conversations.map((c) => c.id));
  }, [conversations]);

  // Bumped by each load and when the inbox goes away, so only the latest
  // load's answer lands
  const loads = useRef(0);
  // Bumped by each change made here. One that comes while a load is on its way
  // may be missing from the answer, which is then asked for again
  const changes = useRef(0);
  const change = useCallback((next: (prev: ConversationDTO[]) => ConversationDTO[]) => {
    changes.current++;
    setConversations(next);
  }, []);

  // Rejects when the inbox can't be read
  const load = useCallback(async () => {
    if (!enabled) return;
    const mine = ++loads.current;
    setLoading(true);
    try {
      let seen: number;
      let inbox: ConversationDTO[];
      do {
        seen = changes.current;
        inbox = (await messagesService.getConversations()).conversations;
        if (mine !== loads.current) return;
      } while (seen !== changes.current);
      setConversations(inbox);
      setLoadFailed(false);
    } catch (err) {
      if (mine !== loads.current) return;
      setLoadFailed(true);
      throw err;
    } finally {
      if (mine === loads.current) setLoading(false);
    }
  }, [enabled]);

  // Drops the answer of any load still on its way
  const dropLoad = useCallback(() => {
    loads.current++;
  }, []);

  const refresh = useCallback(() => {
    load().catch(() => {});
  }, [load]);

  useEffect(() => {
    if (!enabled) {
      setConversations([]); // eslint-disable-line react-hooks/set-state-in-effect
      setLoadFailed(false);
      return;
    }
    refresh();
    return dropLoad;
  }, [enabled, refresh, dropLoad]);

  // Fold a fresh message into the inbox: update last message, bump to the top,
  // and (unless the thread is on screen) increment unread.
  const applyIncoming = useCallback(
    (message: MessageDTO) => {
      // First message from someone new: the conversation isn't in the inbox yet,
      // so refetch rather than trying to synthesize it here.
      if (!knownIds.current.has(message.conversationId)) {
        refresh();
        return;
      }
      const mine = message.senderId === user?.id;
      const active = activeRef.current === message.conversationId;
      const bump = !mine && !active ? 1 : 0;
      change((prev) => {
        const conv = prev.find((c) => c.id === message.conversationId);
        // A load that landed before this frame has the message already
        if (!conv || (conv.lastMessage && conv.lastMessage.id >= message.id)) return prev;
        const updated: ConversationDTO = {
          ...conv,
          lastMessage: message,
          updatedAt: message.createdAt,
          unreadCount: conv.unreadCount + bump,
        };
        return [updated, ...prev.filter((c) => c.id !== message.conversationId)];
      });
    },
    [user?.id, refresh, change],
  );

  // An edited message refreshes the inbox preview in place when it's the last
  // message of its conversation, with no reordering, no unread change.
  const applyEdited = useCallback(
    (message: MessageDTO) => {
      change((prev) =>
        prev.map((c) =>
          c.id === message.conversationId && c.lastMessage?.id === message.id
            ? { ...c, lastMessage: message }
            : c,
        ),
      );
    },
    [change],
  );

  // A deleted message redacts the inbox preview, with no reordering. If it was
  // still unread (sent by the other side, never read), it no longer counts:
  // the server excludes deleted messages from unread, so mirror that here.
  const applyDeleted = useCallback(
    (message: MessageDTO) => {
      const wasUnread = message.senderId !== user?.id && !message.readAt;
      change((prev) =>
        prev.map((c) => {
          if (c.id !== message.conversationId) return c;
          return {
            ...c,
            lastMessage: c.lastMessage?.id === message.id ? message : c.lastMessage,
            unreadCount: wasUnread ? Math.max(0, c.unreadCount - 1) : c.unreadCount,
          };
        }),
      );
    },
    [user?.id, change],
  );

  // The reader's own `read` echo (readerId === me, possibly from another tab):
  // clear that conversation's unread count so the badge syncs across tabs.
  const markConversationRead = useCallback(
    (id: number) => {
      change((prev) => prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)));
    },
    [change],
  );

  const dropConversation = useCallback(
    (id: number) => {
      change((prev) => prev.filter((c) => c.id !== id));
    },
    [change],
  );

  const onFrame = useCallback(
    (frame: UserSocketFrame) => {
      if (frame.channel !== 'dm') return;
      if (frame.type === 'message') applyIncoming(frame.payload);
      else if (frame.type === 'edited') applyEdited(frame.payload);
      else if (frame.type === 'deleted') applyDeleted(frame.payload);
      else if (frame.type === 'read' && frame.payload.readerId === user?.id)
        markConversationRead(frame.payload.conversationId);
      // Deleted in another tab: it leaves this tab's inbox too
      else if (frame.type === 'hidden') dropConversation(frame.payload.conversationId);
    },
    [applyIncoming, applyEdited, applyDeleted, markConversationRead, dropConversation, user?.id],
  );
  useUserSocketFrames(onFrame);
  // Messages sent while the socket was down never came
  useCatchUp(load);

  // The conversation lands in the inbox before the page opens it
  const startWith = useCallback(
    async (recipientId: number, content: string) => {
      const { conversation } = await messagesService.startConversation(recipientId, content);
      change((prev) => [conversation, ...prev.filter((c) => c.id !== conversation.id)]);
      return conversation;
    },
    [change],
  );

  const setActiveConversation = useCallback((id: number | null) => {
    activeRef.current = id;
  }, []);

  const totalUnread = useMemo(
    () => conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    [conversations],
  );

  return (
    <MessagesContext
      value={{
        enabled,
        conversations,
        totalUnread,
        loading,
        loadFailed,
        refresh,
        startWith,
        setActiveConversation,
        markConversationRead,
        dropConversation,
      }}
    >
      {children}
    </MessagesContext>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMessages(): MessagesContextValue {
  const ctx = useContext(MessagesContext);
  if (!ctx) throw new Error('useMessages must be used within MessagesProvider');
  return ctx;
}
