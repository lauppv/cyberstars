import { api } from './apiClient';
import type { ConversationDTO, ConversationHistory, MessageDTO } from '@cyberstars/shared/messages';

export function getConversations() {
  return api.get<{ conversations: ConversationDTO[] }>('/api/messages/conversations');
}

// The first message to someone, which creates the conversation
export function startConversation(recipientId: number, content: string) {
  return api.post<{ conversation: ConversationDTO; message: MessageDTO }>(
    '/api/messages/conversations',
    { recipientId, content },
  );
}

export function getHistory(conversationId: number, take = 30, before?: number) {
  const q = new URLSearchParams({ take: String(take) });
  if (before) q.set('before', String(before));
  return api.get<ConversationHistory>(`/api/messages/conversations/${conversationId}?${q}`);
}

export function sendMessage(conversationId: number, content: string) {
  return api.post<{ message: MessageDTO }>(`/api/messages/conversations/${conversationId}`, {
    content,
  });
}

// Deletes the conversation only for the current user
export function deleteConversation(conversationId: number) {
  return api.delete<{ ok: boolean }>(`/api/messages/conversations/${conversationId}`);
}

export function markRead(conversationId: number, upToMessageId: number) {
  return api.post<{ ok: boolean }>(`/api/messages/conversations/${conversationId}/read`, {
    upToMessageId,
  });
}

// Tells the other participant the student is typing; nothing is saved
export function sendTyping(conversationId: number) {
  return api.post<void>(`/api/messages/conversations/${conversationId}/typing`);
}

export function editMessage(messageId: number, content: string) {
  return api.patch<{ message: MessageDTO }>(`/api/messages/${messageId}`, { content });
}

export function deleteMessage(messageId: number) {
  return api.delete<{ message: MessageDTO }>(`/api/messages/${messageId}`);
}

export function toggleReaction(messageId: number, emoji: string) {
  return api.post<{ message: MessageDTO }>(`/api/messages/${messageId}/reactions`, { emoji });
}

// Sends the message to the admins as a support ticket
export function reportMessage(messageId: number, note?: string) {
  return api.post<{ ticketId: number }>(`/api/messages/${messageId}/report`, { note });
}
