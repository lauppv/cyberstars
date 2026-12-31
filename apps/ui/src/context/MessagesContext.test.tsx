import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import type { ConversationDTO, MessageDTO } from '@cyberstars/shared/messages';
import type { UserSocketFrame } from '@cyberstars/shared/notifications';

const h = vi.hoisted(() => ({
  auth: { isLoggedIn: true, user: { id: 1, role: 'USER' } as { id: number; role: string } | null },
  service: {
    getConversations: vi.fn(),
    startConversation: vi.fn(),
    getHistory: vi.fn(),
    sendMessage: vi.fn(),
    markRead: vi.fn(),
    deleteMessage: vi.fn(),
  },
  // Captures the fan-out handler UserSocketProvider hands to the raw socket hook.
  frameHandler: null as ((f: UserSocketFrame) => void) | null,
  reopen: null as (() => void) | null,
}));

vi.mock('../context/AuthContext', () => ({ useAuth: () => h.auth }));
vi.mock('./AuthContext', () => ({ useAuth: () => h.auth }));
vi.mock('../services/messagesService', () => h.service);
vi.mock('../hooks/useUserSocket', () => ({
  useUserSocket: (
    _enabled: boolean,
    onFrame: (f: UserSocketFrame) => void,
    onReopen: () => void,
  ) => {
    h.frameHandler = onFrame;
    h.reopen = onReopen;
  },
}));

import { UserSocketProvider } from './UserSocketContext';
import { MessagesProvider, useMessages } from './MessagesContext';

function conv(over: Partial<ConversationDTO> = {}): ConversationDTO {
  return {
    id: 10,
    other: { id: 2, name: 'Ben', avatarUrl: null, staff: false },
    lastMessage: null,
    unreadCount: 0,
    updatedAt: '2026-07-17T10:00:00.000Z',
    ...over,
  };
}

function msg(over: Partial<MessageDTO> = {}): MessageDTO {
  return {
    id: 100,
    conversationId: 10,
    senderId: 2,
    content: 'salut',
    deleted: false,
    readAt: null,
    editedAt: null,
    createdAt: '2026-07-17T11:00:00.000Z',
    reactions: [],
    ...over,
  };
}

function Probe() {
  const {
    conversations,
    totalUnread,
    loadFailed,
    refresh,
    startWith,
    setActiveConversation,
    markConversationRead,
    dropConversation,
  } = useMessages();
  return (
    <div>
      <span data-testid="failed">{String(loadFailed)}</span>
      <button onClick={refresh}>refresh</button>
      <span data-testid="unread">{totalUnread}</span>
      <span data-testid="count">{conversations.length}</span>
      <span data-testid="ids">{conversations.map((c) => c.id).join(',')}</span>
      <button onClick={() => startWith(2, 'hi')}>start</button>
      <button onClick={() => setActiveConversation(10)}>activate</button>
      <button onClick={() => markConversationRead(10)}>read</button>
      <button onClick={() => dropConversation(10)}>drop</button>
    </div>
  );
}

function renderProvider() {
  return render(
    <UserSocketProvider>
      <MessagesProvider>
        <Probe />
      </MessagesProvider>
    </UserSocketProvider>,
  );
}

function dispatch(frame: UserSocketFrame) {
  act(() => h.frameHandler?.(frame));
}

// Flush pending passive effects (the knownIds mirror sync) so a dispatched frame
// sees the up-to-date conversation set instead of racing the effect.
async function flushEffects() {
  await act(async () => {
    await Promise.resolve();
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  h.frameHandler = null;
  h.auth = { isLoggedIn: true, user: { id: 1, role: 'USER' } };
  h.service.getConversations.mockResolvedValue({ conversations: [conv({ unreadCount: 2 })] });
});

describe('MessagesContext', () => {
  it('loads the inbox and sums unread counts', async () => {
    renderProvider();
    // waitFor, not findByTestId: the span exists from the first render (with
    // '0'), so "found" doesn't mean the inbox fetch has resolved yet.
    await waitFor(() => expect(screen.getByTestId('count')).toHaveTextContent('1'));
    expect(screen.getByTestId('unread')).toHaveTextContent('2');
  });

  it('reads the inbox again once the socket is back', async () => {
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ unreadCount: 3 }), conv({ id: 11, unreadCount: 1 })],
    });
    act(() => h.reopen?.());
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('4'));
    expect(screen.getByTestId('ids')).toHaveTextContent('10,11');
  });

  it('asks again when a message comes before an older answer', async () => {
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
    await flushEffects();
    let answer: (value: unknown) => void = () => {};
    h.service.getConversations.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
    const live = msg({ id: 500, conversationId: 10 });
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ unreadCount: 3, lastMessage: live })],
    });
    act(() => h.reopen?.());
    dispatch({ channel: 'dm', type: 'message', payload: live });
    expect(screen.getByTestId('unread')).toHaveTextContent('3');
    await act(async () => answer({ conversations: [conv({ unreadCount: 2 })] }));
    expect(screen.getByTestId('unread')).toHaveTextContent('3');
    expect(h.service.getConversations).toHaveBeenCalledTimes(3);
  });

  it('counts a message once when the inbox had it before its frame', async () => {
    const live = msg({ id: 500, conversationId: 10 });
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ unreadCount: 3, lastMessage: live })],
    });
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('3'));
    await flushEffects();
    dispatch({ channel: 'dm', type: 'message', payload: live });
    expect(screen.getByTestId('unread')).toHaveTextContent('3');
  });

  it('drops a conversation from the inbox at once', async () => {
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('count')).toHaveTextContent('1'));
    fireEvent.click(screen.getByText('drop'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });

  it('drops a conversation deleted in another tab', async () => {
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ id: 10, unreadCount: 2 }), conv({ id: 11, unreadCount: 1 })],
    });
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('ids')).toHaveTextContent('10,11'));
    dispatch({ channel: 'dm', type: 'hidden', payload: { conversationId: 10 } });
    expect(screen.getByTestId('ids')).toHaveTextContent('11');
    expect(screen.getByTestId('unread')).toHaveTextContent('1');
  });

  it('marks the inbox as failed until a load goes through', async () => {
    h.service.getConversations.mockRejectedValueOnce(new Error('down'));
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('failed')).toHaveTextContent('true'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');

    fireEvent.click(screen.getByText('refresh'));
    await waitFor(() => expect(screen.getByTestId('failed')).toHaveTextContent('false'));
    expect(screen.getByTestId('count')).toHaveTextContent('1');
  });

  it('clears conversations and skips loading when disabled', async () => {
    h.auth = { isLoggedIn: false, user: null };
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('count')).toHaveTextContent('0'));
    expect(h.service.getConversations).not.toHaveBeenCalled();
  });

  it('bumps unread and moves a conversation to the top on an incoming message from the other side', async () => {
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ id: 10, unreadCount: 0 }), conv({ id: 11, unreadCount: 0 })],
    });
    renderProvider();
    await screen.findByTestId('count');
    await flushEffects();

    dispatch({ channel: 'dm', type: 'message', payload: msg({ id: 200, conversationId: 11 }) });

    await waitFor(() => expect(screen.getByTestId('ids')).toHaveTextContent('11,10'));
    expect(screen.getByTestId('unread')).toHaveTextContent('1');
  });

  it('does not bump unread for my own message', async () => {
    renderProvider();
    await screen.findByTestId('count');
    await flushEffects();
    dispatch({
      channel: 'dm',
      type: 'message',
      payload: msg({ id: 201, conversationId: 10, senderId: 1 }),
    });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
  });

  it('does not bump unread for the active conversation', async () => {
    renderProvider();
    await screen.findByTestId('count');
    await flushEffects();
    fireEvent.click(screen.getByText('activate'));
    dispatch({ channel: 'dm', type: 'message', payload: msg({ id: 202, conversationId: 10 }) });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
  });

  it('refetches when a message arrives for an unknown conversation', async () => {
    renderProvider();
    await screen.findByTestId('count');
    expect(h.service.getConversations).toHaveBeenCalledTimes(1);
    dispatch({ channel: 'dm', type: 'message', payload: msg({ id: 300, conversationId: 99 }) });
    await waitFor(() => expect(h.service.getConversations).toHaveBeenCalledTimes(2));
  });

  it('ignores non-dm frames', async () => {
    renderProvider();
    await screen.findByTestId('count');
    dispatch({
      channel: 'notification',
      type: 'unread-count',
      payload: {
        unreadCount: 5,
        sections: { support: [], connections: 0, laniakea: 0 },
      },
    });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
  });

  it('starts a conversation with its first message, adding it only if new', async () => {
    h.service.getConversations.mockResolvedValue({ conversations: [conv({ id: 30 })] });
    h.service.startConversation.mockResolvedValue({
      conversation: conv({ id: 20, lastMessage: msg({ id: 1, conversationId: 20 }) }),
      message: msg({ id: 1, conversationId: 20 }),
    });
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('ids')).toHaveTextContent('30'));

    fireEvent.click(screen.getByText('start'));
    await waitFor(() => expect(screen.getByTestId('ids')).toHaveTextContent('20,30'));
    expect(h.service.startConversation).toHaveBeenCalledWith(2, 'hi');

    // A second first message to the same person must not duplicate it
    fireEvent.click(screen.getByText('start'));
    await waitFor(() => expect(h.service.startConversation).toHaveBeenCalledTimes(2));
    expect(screen.getByTestId('ids')).toHaveTextContent('20,30');
  });

  it('clears a conversation unread count when marked read', async () => {
    renderProvider();
    await screen.findByTestId('count');
    expect(screen.getByTestId('unread')).toHaveTextContent('2');
    fireEvent.click(screen.getByText('read'));
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('0'));
  });

  it('leaves other conversations untouched when one is marked read', async () => {
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ id: 10, unreadCount: 2 }), conv({ id: 11, unreadCount: 3 })],
    });
    renderProvider();
    await screen.findByTestId('count');
    expect(screen.getByTestId('unread')).toHaveTextContent('5');
    fireEvent.click(screen.getByText('read')); // marks id 10 only
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('3'));
  });

  it('decrements unread when an unread message from the other side is deleted', async () => {
    const last = msg({ id: 100 });
    h.service.getConversations.mockResolvedValue({
      conversations: [conv({ unreadCount: 2, lastMessage: last })],
    });
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
    dispatch({
      channel: 'dm',
      type: 'deleted',
      payload: { ...last, deleted: true, content: '' },
    });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('1'));
  });

  it('does not decrement unread when my own message is deleted', async () => {
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
    dispatch({
      channel: 'dm',
      type: 'deleted',
      payload: msg({ id: 101, senderId: 1, deleted: true, content: '' }),
    });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
  });

  it("clears a conversation's unread on my own read echo from another tab", async () => {
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
    dispatch({
      channel: 'dm',
      type: 'read',
      payload: { conversationId: 10, upToMessageId: 100, readerId: 1 },
    });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('0'));
  });

  it("ignores the other side's read receipt (their unread, not mine)", async () => {
    renderProvider();
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
    dispatch({
      channel: 'dm',
      type: 'read',
      payload: { conversationId: 10, upToMessageId: 100, readerId: 2 },
    });
    await waitFor(() => expect(screen.getByTestId('unread')).toHaveTextContent('2'));
  });
});

describe('useMessages guard', () => {
  it('throws when used outside the provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Probe />)).toThrow(/within MessagesProvider/);
    spy.mockRestore();
  });
});
