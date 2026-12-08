// DTOs for 1-to-1 direct messaging. The DB is the source of truth; the shared
// /ws/user socket only delivers these instantly when the recipient is online.

export interface ConversationParticipant {
  id: number;
  name: string;
  avatarUrl: string | null;
  // A moderator, an admin or the founder, whom a student can't block
  staff: boolean;
}

// Raw per-user reaction rows; the client groups by emoji and derives `active`
// from its own user id, so the same payload works for both participants (no
// per-viewer shaping server-side, unlike the forum's grouped DTO).
export interface MessageReactionDTO {
  emoji: string;
  userId: number;
}

export interface MessageDTO {
  id: number;
  conversationId: number;
  senderId: number;
  content: string; // replaced with a placeholder when `deleted`
  deleted: boolean;
  readAt: string | null;
  editedAt: string | null; // when the sender last edited the content, else null
  createdAt: string;
  reactions: MessageReactionDTO[];
}

export interface ConversationDTO {
  id: number;
  other: ConversationParticipant;
  lastMessage: MessageDTO | null;
  unreadCount: number;
  updatedAt: string;
}

// Keyset-paginated history (newest-first by id); `hasMore` drives "load older".
export interface ConversationHistory {
  conversation: ConversationDTO;
  messages: MessageDTO[];
  hasMore: boolean;
}

// Frames pushed over the shared per-user socket (/ws/user) on the `dm` channel.
// `read` tells the other participant their messages were read up to an id.
export type DmSocketFrame =
  | { channel: 'dm'; type: 'message'; payload: MessageDTO }
  // Edited content: the refreshed DTO (new content + editedAt), so the other
  // participant's bubble updates in place without a refetch.
  | { channel: 'dm'; type: 'edited'; payload: MessageDTO }
  // Soft-delete redaction: the already-blanked DTO, so the deleted content
  // disappears from the other participant's screen without a refetch.
  | { channel: 'dm'; type: 'deleted'; payload: MessageDTO }
  | {
      channel: 'dm';
      type: 'read';
      payload: { conversationId: number; upToMessageId: number; readerId: number };
    }
  // A reaction was toggled: the full refreshed list for one message, pushed to
  // both participants (add and remove alike; the list is authoritative).
  | {
      channel: 'dm';
      type: 'reaction';
      payload: { conversationId: number; messageId: number; reactions: MessageReactionDTO[] };
    }
  // The user deleted the conversation for themselves: sent only to their own
  // tabs, so it leaves the inbox everywhere. The other side gets nothing.
  | { channel: 'dm'; type: 'hidden'; payload: { conversationId: number } }
  // The other participant is typing in the conversation: sent only to them,
  // never saved. It shows until TYPING_SHOW_MS pass without another one, or
  // their message comes.
  | { channel: 'dm'; type: 'typing'; payload: { conversationId: number; userId: number } };

// A student typing sends the signal at most once in this long, and the other
// side shows it this long after the last one, a little more than the gap
// between two, so it stays up while they keep typing.
export const TYPING_SEND_MS = 3000;
export const TYPING_SHOW_MS = 5000;
