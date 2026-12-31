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
import { useUserSocketFrames, useUserSocketReopen } from './UserSocketContext';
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

  const load = useCallback(() => {
    if (!enabled) return;
    setLoading(true);
    messagesService
      .getConversations()
      .then((res) => {
        setConversations(res.conversations);
        setLoadFailed(false);
      })
      .catch(() => setLoadFailed(true))
      .finally(() => setLoading(false));
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      setConversations([]); // eslint-disable-line react-hooks/set-state-in-effect
      setLoadFailed(false);
      return;
    }
    load();
  }, [enabled, load]);

  // Fold a fresh message into the inbox: update last message, bump to the top,
  // and (unless the thread is on screen) increment unread.
  const applyIncoming = useCallback(
    (message: MessageDTO) => {
      // First message from someone new: the conversation isn't in the inbox yet,
      // so refetch rather than trying to synthesize it here.
      if (!knownIds.current.has(message.conversationId)) {
        load();
        return;
      }
      const mine = message.senderId === user?.id;
      const active = activeRef.current === message.conversationId;
      const bump = !mine && !active ? 1 : 0;
      setConversations((prev) => {
        const conv = prev.find((c) => c.id === message.conversationId);
        if (!conv) return prev;
        const updated: ConversationDTO = {
          ...conv,
          lastMessage: message,
          updatedAt: message.createdAt,
          unreadCount: conv.unreadCount + bump,
        };
        return [updated, ...prev.filter((c) => c.id !== message.conversationId)];
      });
    },
    [user?.id, load],
  );

  // An edited message refreshes the inbox preview in place when it's the last
  // message of its conversation, with no reordering, no unread change.
  const applyEdited = useCallback((message: MessageDTO) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === message.conversationId && c.lastMessage?.id === message.id
          ? { ...c, lastMessage: message }
          : c,
      ),
    );
  }, []);

  // A deleted message redacts the inbox preview, with no reordering. If it was
  // still unread (sent by the other side, never read), it no longer counts:
  // the server excludes deleted messages from unread, so mirror that here.
  const applyDeleted = useCallback(
    (message: MessageDTO) => {
      const wasUnread = message.senderId !== user?.id && !message.readAt;
      setConversations((prev) =>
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
    [user?.id],
  );

  // The reader's own `read` echo (readerId === me, possibly from another tab):
  // clear that conversation's unread count so the badge syncs across tabs.
  const applyOwnRead = useCallback((conversationId: number) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c)),
    );
  }, []);

  // Deleted in another tab: it leaves this tab's inbox too
  const applyHidden = useCallback((conversationId: number) => {
    setConversations((prev) => prev.filter((c) => c.id !== conversationId));
  }, []);

  const onFrame = useCallback(
    (frame: UserSocketFrame) => {
      if (frame.channel !== 'dm') return;
      if (frame.type === 'message') applyIncoming(frame.payload);
      else if (frame.type === 'edited') applyEdited(frame.payload);
      else if (frame.type === 'deleted') applyDeleted(frame.payload);
      else if (frame.type === 'read' && frame.payload.readerId === user?.id)
        applyOwnRead(frame.payload.conversationId);
      else if (frame.type === 'hidden') applyHidden(frame.payload.conversationId);
    },
    [applyIncoming, applyEdited, applyDeleted, applyOwnRead, applyHidden, user?.id],
  );
  useUserSocketFrames(onFrame);
  // Messages sent while the socket was down never came
  useUserSocketReopen(load);

  // The conversation lands in the inbox before the page opens it
  const startWith = useCallback(async (recipientId: number, content: string) => {
    const { conversation } = await messagesService.startConversation(recipientId, content);
    setConversations((prev) => [conversation, ...prev.filter((c) => c.id !== conversation.id)]);
    return conversation;
  }, []);

  const setActiveConversation = useCallback((id: number | null) => {
    activeRef.current = id;
  }, []);

  const markConversationRead = useCallback((id: number) => {
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)));
  }, []);

  const dropConversation = useCallback((id: number) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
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
        refresh: load,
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
