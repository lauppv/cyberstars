import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import i18next from 'i18next';
import type { ConversationDTO, MessageDTO } from '@cyberstars/shared/messages';
import type { UserSocketFrame } from '@cyberstars/shared/notifications';
import { ApiClientError } from '../../services/apiClient';

const h = vi.hoisted(() => ({
  // The thread's live frame handler, to push frames as the socket would
  onFrame: null as null | ((frame: UserSocketFrame) => void),
  // What the thread does once a dropped socket is back
  onReopen: null as null | (() => void),
  service: {
    getHistory: vi.fn(),
    sendMessage: vi.fn(),
    markRead: vi.fn(),
    editMessage: vi.fn(),
    deleteMessage: vi.fn(),
    toggleReaction: vi.fn(),
    reportMessage: vi.fn(),
    deleteConversation: vi.fn(),
    sendTyping: vi.fn(),
  },
  blocks: { block: vi.fn() },
  // Stable, as the real context's are: new ones each render would reload the history
  messages: {
    setActiveConversation: vi.fn(),
    markConversationRead: vi.fn(),
    refresh: vi.fn(),
    dropConversation: vi.fn(),
  },
}));

vi.mock('../../services/messagesService', () => h.service);
vi.mock('../../services/blocksService', () => h.blocks);
vi.mock('../../context/MessagesContext', () => ({
  useMessages: () => h.messages,
}));
vi.mock('../../context/UserSocketContext', () => ({
  useUserSocketFrames: (fn: (frame: UserSocketFrame) => void) => {
    h.onFrame = fn;
  },
  useUserSocketReopen: (fn: () => void) => {
    h.onReopen = fn;
  },
}));
vi.mock('../ui/UserLink', () => ({
  UserLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

import { DraftThread, MessageThread } from './MessageThread';

const conversation: ConversationDTO = {
  id: 10,
  other: { id: 2, name: 'Ben', avatarUrl: null, staff: false },
  lastMessage: null,
  unreadCount: 0,
  updatedAt: '2026-07-17T10:00:00.000Z',
};

function msg(over: Partial<MessageDTO> = {}): MessageDTO {
  return {
    id: 100,
    conversationId: 10,
    senderId: 1,
    content: 'salut',
    deleted: false,
    readAt: null,
    editedAt: null,
    createdAt: '2026-07-17T11:00:00.000Z',
    reactions: [],
    ...over,
  };
}

// The account's switch, on as for a new account
const emoji = { showEmoji: true, onShowEmoji: vi.fn() };

function renderThread() {
  return render(
    <MessageThread conversation={conversation} currentUserId={1} {...emoji} onBack={() => {}} />,
  );
}

function openMenu() {
  fireEvent.click(screen.getByRole('button', { name: 'Message actions' }));
}

const box = () => screen.getByPlaceholderText('Write a message…') as HTMLTextAreaElement;

beforeEach(() => {
  vi.clearAllMocks();
  h.service.getHistory.mockResolvedValue({ messages: [msg()], hasMore: false });
  h.service.markRead.mockResolvedValue({ ok: true });
  h.service.sendTyping.mockResolvedValue(undefined);
});

describe('MessageThread failures', () => {
  it('shows an error with a retry instead of an empty thread when the history fails', async () => {
    h.service.getHistory.mockRejectedValueOnce(new Error('down'));
    renderThread();
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "This conversation couldn't be loaded.",
    );
    expect(screen.queryByPlaceholderText('Write a message…')).toBeNull();

    fireEvent.click(screen.getByText('Try again'));
    expect(await screen.findByText('salut')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(h.service.getHistory).toHaveBeenCalledTimes(2);
  });

  it('keeps the text and says why when a message is not sent', async () => {
    h.service.sendMessage.mockRejectedValueOnce(new ApiClientError(404, 'Conversation not found'));
    renderThread();
    await screen.findByText('salut');
    fireEvent.change(box(), { target: { value: 'hello there' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Conversation not found');
    expect(box().value).toBe('hello there');

    h.service.sendMessage.mockResolvedValueOnce({ message: msg({ id: 101, content: 'hi' }) });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(await screen.findByText('hi')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(box().value).toBe('');
  });

  it('keeps the editor open with the draft when an edit fails', async () => {
    h.service.editMessage.mockRejectedValueOnce(new ApiClientError(404, 'Message not found'));
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByText('Edit'));
    const editor = screen.getByDisplayValue('salut');
    fireEvent.change(editor, { target: { value: 'salut, Ben' } });
    fireEvent.click(screen.getByText('Save'));
    expect(await screen.findByRole('alert')).toHaveTextContent('Message not found');
    expect(screen.getByDisplayValue('salut, Ben')).toBeInTheDocument();

    h.service.editMessage.mockResolvedValueOnce({
      message: msg({ content: 'salut, Ben', editedAt: '2026-07-17T11:05:00.000Z' }),
    });
    fireEvent.click(screen.getByText('Save'));
    // The editor's textarea holds the draft as text too, so wait for it to close
    await waitFor(() => expect(screen.queryByDisplayValue('salut, Ben')).toBeNull());
    expect(screen.getByText('salut, Ben')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('forgets the edit error when the editor is cancelled', async () => {
    h.service.editMessage.mockRejectedValueOnce(new Error('boom'));
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByText('Edit'));
    fireEvent.change(screen.getByDisplayValue('salut'), { target: { value: 'other' } });
    fireEvent.click(screen.getByText('Save'));
    await screen.findByRole('alert');
    fireEvent.click(screen.getByText('Cancel'));
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByText('salut')).toBeInTheDocument();
  });

  it('says why a delete failed and keeps the message', async () => {
    h.service.deleteMessage.mockRejectedValueOnce(new ApiClientError(404, 'Message not found'));
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByText('Delete'));
    expect(await screen.findByRole('alert')).toHaveTextContent('Message not found');
    expect(screen.getByText('salut')).toBeInTheDocument();
  });

  it('says why a reaction failed and clears it once one goes through', async () => {
    h.service.toggleReaction.mockRejectedValueOnce(
      new ApiClientError(400, 'Cannot react to a deleted message'),
    );
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByText('😎'));
    expect(await screen.findByRole('alert')).toHaveTextContent('Cannot react to a deleted message');

    h.service.toggleReaction.mockResolvedValueOnce({
      message: msg({ reactions: [{ userId: 1, emoji: '😎' }] }),
    });
    openMenu();
    fireEvent.click(screen.getAllByText('😎')[0]);
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
  });

  it('says why older messages did not load and keeps the button', async () => {
    h.service.getHistory.mockResolvedValueOnce({ messages: [msg()], hasMore: true });
    h.service.getHistory.mockRejectedValueOnce(new Error(''));
    renderThread();
    fireEvent.click(await screen.findByText('Load older messages'));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. Please try again.',
    );
    expect(screen.getByText('Load older messages')).toBeInTheDocument();

    h.service.getHistory.mockResolvedValueOnce({
      messages: [msg({ id: 99, content: 'earlier' })],
      hasMore: false,
    });
    fireEvent.click(screen.getByText('Load older messages'));
    expect(await screen.findByText('earlier')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('clears the reason of another action once one goes through', async () => {
    h.service.getHistory.mockResolvedValueOnce({ messages: [msg()], hasMore: true });
    h.service.getHistory.mockRejectedValueOnce(new Error('down'));
    renderThread();
    fireEvent.click(await screen.findByText('Load older messages'));
    expect(await screen.findByRole('alert')).toHaveTextContent('down');

    h.service.sendMessage.mockResolvedValueOnce({ message: msg({ id: 101, content: 'hi' }) });
    fireEvent.change(box(), { target: { value: 'hi' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
    expect(screen.getByText('Load older messages')).toBeInTheDocument();
  });

  it('says it in Romanian on a Romanian page', async () => {
    await i18next.changeLanguage('ro');
    try {
      h.service.getHistory.mockRejectedValueOnce(new Error('down'));
      renderThread();
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Conversația nu s-a putut încărca.',
      );
      h.service.getHistory.mockResolvedValueOnce({ messages: [msg()], hasMore: false });
      fireEvent.click(screen.getByText('Încearcă din nou'));
      await screen.findByText('salut');
      h.service.deleteMessage.mockRejectedValueOnce(new ApiClientError(404, 'Message not found'));
      fireEvent.click(screen.getByRole('button', { name: i18next.t('messages.actions') }));
      fireEvent.click(screen.getByText(i18next.t('messages.delete')));
      expect(await screen.findByRole('alert')).toHaveTextContent('Mesajul nu există');
    } finally {
      await i18next.changeLanguage('en');
    }
  });
});

describe('MessageThread block and report (CYB-140)', () => {
  it('offers Report only on a message received', async () => {
    renderThread();
    await screen.findByText('salut');
    openMenu();
    expect(screen.queryByRole('menuitem', { name: 'Report' })).toBeNull();
  });

  it('sends a report with the note and says it went through', async () => {
    h.service.getHistory.mockResolvedValue({ messages: [msg({ senderId: 2 })], hasMore: false });
    h.service.reportMessage.mockResolvedValue({ ticketId: 7 });
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Report' }));
    fireEvent.change(screen.getByLabelText("What's wrong? (optional)"), {
      target: { value: '  rude  ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send report' }));
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Thank you. The admins will look at it.',
    );
    expect(h.service.reportMessage).toHaveBeenCalledWith(100, 'rude');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps the report dialog open and says why when it fails', async () => {
    h.service.getHistory.mockResolvedValue({ messages: [msg({ senderId: 2 })], hasMore: false });
    h.service.reportMessage.mockRejectedValue(new Error('Too many requests'));
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Report' }));
    fireEvent.click(screen.getByRole('button', { name: 'Send report' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Too many requests');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('blocks after asking, then refreshes the inbox and goes back to the list', async () => {
    h.blocks.block.mockResolvedValue({ ok: true });
    const onBack = vi.fn();
    render(
      <MessageThread conversation={conversation} currentUserId={1} {...emoji} onBack={onBack} />,
    );
    await screen.findByText('salut');
    fireEvent.click(screen.getByRole('button', { name: 'Block' }));
    expect(screen.getByRole('dialog')).toHaveTextContent("Ben won't be able to send you messages");
    fireEvent.click(screen.getByRole('dialog').querySelectorAll('button')[1]);
    await waitFor(() => expect(onBack).toHaveBeenCalled());
    expect(h.blocks.block).toHaveBeenCalledWith(2);
    expect(h.messages.refresh).toHaveBeenCalled();
    expect(h.messages.dropConversation).toHaveBeenCalledWith(conversation.id);
  });

  it('offers no Block for someone of the team', async () => {
    render(
      <MessageThread
        conversation={{ ...conversation, other: { ...conversation.other, staff: true } }}
        currentUserId={1}
        {...emoji}
        onBack={() => {}}
      />,
    );
    await screen.findByText('salut');
    expect(screen.queryByRole('button', { name: 'Block' })).toBeNull();
  });
});

describe('MessageThread delete conversation (#503)', () => {
  it('deletes after asking, then takes it out of the inbox and goes back to the list', async () => {
    h.service.deleteConversation.mockResolvedValue({ ok: true });
    const onBack = vi.fn();
    render(
      <MessageThread conversation={conversation} currentUserId={1} {...emoji} onBack={onBack} />,
    );
    await screen.findByText('salut');
    fireEvent.click(screen.getByRole('button', { name: 'Delete conversation' }));
    expect(screen.getByRole('dialog')).toHaveTextContent('Ben keeps all the messages');
    fireEvent.click(screen.getByRole('dialog').querySelectorAll('button')[1]);
    await waitFor(() => expect(onBack).toHaveBeenCalled());
    expect(h.service.deleteConversation).toHaveBeenCalledWith(conversation.id);
    expect(h.messages.dropConversation).toHaveBeenCalledWith(conversation.id);
  });

  it('keeps the dialog open and says why when it fails', async () => {
    h.service.deleteConversation.mockRejectedValue(new Error('nope'));
    const onBack = vi.fn();
    render(
      <MessageThread conversation={conversation} currentUserId={1} {...emoji} onBack={onBack} />,
    );
    await screen.findByText('salut');
    fireEvent.click(screen.getByRole('button', { name: 'Delete conversation' }));
    fireEvent.click(screen.getByRole('dialog').querySelectorAll('button')[1]);
    expect(await screen.findByRole('alert')).toHaveTextContent('nope');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(onBack).not.toHaveBeenCalled();
    expect(h.messages.dropConversation).not.toHaveBeenCalled();
  });

  it('offers it for someone of the team too', async () => {
    render(
      <MessageThread
        conversation={{ ...conversation, other: { ...conversation.other, staff: true } }}
        currentUserId={1}
        {...emoji}
        onBack={() => {}}
      />,
    );
    await screen.findByText('salut');
    expect(screen.getByRole('button', { name: 'Delete conversation' })).toBeInTheDocument();
  });
});

describe('MessageThread emoticons as emoji (#626)', () => {
  const typed = 'nice :) see a:Docs <3';

  it('shows standing emoticons as emoji while the switch is on', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [msg({ content: typed })],
      hasMore: false,
    });
    renderThread();
    expect(await screen.findByText('nice 🙂 see a:Docs ❤️')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show emoticons as emoji' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('shows the message as typed while it is off', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [msg({ content: typed })],
      hasMore: false,
    });
    render(
      <MessageThread
        conversation={conversation}
        currentUserId={1}
        showEmoji={false}
        onShowEmoji={emoji.onShowEmoji}
        onBack={() => {}}
      />,
    );
    expect(await screen.findByText(typed)).toBeInTheDocument();
    const toggle = screen.getByRole('button', { name: 'Show emoticons as emoji' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(toggle);
    expect(emoji.onShowEmoji).toHaveBeenCalledWith(true);
  });

  it('turns it off from the header', async () => {
    renderThread();
    await screen.findByText('salut');
    fireEvent.click(screen.getByRole('button', { name: 'Show emoticons as emoji' }));
    expect(emoji.onShowEmoji).toHaveBeenCalledWith(false);
  });

  it('edits the message as typed', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [msg({ content: typed })],
      hasMore: false,
    });
    renderThread();
    await screen.findByText('nice 🙂 see a:Docs ❤️');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(screen.getByDisplayValue(typed)).toBeInTheDocument();
  });
});

describe('DraftThread', () => {
  const ben = { id: 2, name: 'Ben', avatarUrl: null, staff: false };

  it('shows who the draft is to and loads nothing', () => {
    render(<DraftThread other={ben} onSend={vi.fn()} {...emoji} onBack={() => {}} />);
    expect(screen.getByText('Ben')).toBeInTheDocument();
    expect(h.service.getHistory).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Delete conversation' })).toBeNull();
  });

  it('keeps the text and says why when the first message is not sent', async () => {
    const onSend = vi.fn().mockRejectedValue(new Error('nope'));
    render(<DraftThread other={ben} onSend={onSend} {...emoji} onBack={() => {}} />);
    fireEvent.change(box(), { target: { value: 'hi' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('nope');
    expect(onSend).toHaveBeenCalledWith('hi');
    expect(box().value).toBe('hi');
  });
});

describe('MessageThread edit box (#615)', () => {
  // jsdom has no scrollIntoView; each test file runs in its own window
  const seen = vi.fn();
  beforeEach(() => {
    Element.prototype.scrollIntoView = seen;
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('opens as tall as the whole message, with the caret at its end', async () => {
    const content = 'line one\nline two\nline three';
    h.service.getHistory.mockResolvedValue({ messages: [msg({ content })], hasMore: false });
    // 20px a line plus 16px of padding; the borders take 2px
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this instanceof HTMLTextAreaElement ? this.value.split('\n').length * 20 + 16 : 0;
    });
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(38);
    renderThread();
    await screen.findByText(/line one/);
    openMenu();
    fireEvent.click(screen.getByText('Edit'));

    const editor = screen.getByRole('textbox', { name: 'Edit' }) as HTMLTextAreaElement;
    expect(editor.style.height).toBe('78px');
    expect(editor).toHaveFocus();
    expect(editor.selectionStart).toBe(content.length);
  });

  it('keeps itself in sight inside the thread as it opens and grows', async () => {
    renderThread();
    await screen.findByText('salut');
    openMenu();
    fireEvent.click(screen.getByText('Edit'));
    expect(seen).toHaveBeenLastCalledWith({ block: 'nearest' });

    const calls = seen.mock.calls.length;
    fireEvent.change(screen.getByDisplayValue('salut'), { target: { value: 'salut\nBen' } });
    expect(seen.mock.calls.length).toBeGreaterThan(calls);
  });
});

describe('MessageThread ⋮ menu (#615)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // jsdom lays nothing out: the ⋮ stands where the test says, in a window of
  // 1024 by 768, and the menu is 224 by 150
  function layout(triggerTop: number, triggerLeft = 600) {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      if (this.querySelector(':scope > [aria-label="Message actions"]')) {
        return {
          top: triggerTop,
          bottom: triggerTop + 24,
          left: triggerLeft,
          right: triggerLeft + 24,
        } as DOMRect;
      }
      return { top: 0, bottom: 0, left: 0, right: 0 } as DOMRect;
    });
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(150);
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(224);
  }

  it('opens below the ⋮ when there is room', async () => {
    layout(300);
    renderThread();
    await screen.findByText('salut');
    openMenu();
    expect(screen.getByRole('menu')).toHaveClass('top-full');
  });

  it('opens above the ⋮ on a message at the bottom of the thread', async () => {
    layout(720);
    renderThread();
    await screen.findByText('salut');
    openMenu();
    expect(screen.getByRole('menu')).toHaveClass('bottom-full');
    expect(screen.getByRole('menu')).not.toHaveClass('top-full');
  });

  it('moves sideways to stay inside the window', async () => {
    // Mine, so aligned to the ⋮'s right edge, which is at 124: it would start at -100
    layout(300, 100);
    renderThread();
    await screen.findByText('salut');
    openMenu();
    expect(screen.getByRole('menu').style.transform).toBe('translateX(108px)');
  });

  it('opens below again the next time there is room', async () => {
    layout(720);
    renderThread();
    await screen.findByText('salut');
    openMenu();
    expect(screen.getByRole('menu')).toHaveClass('bottom-full');
    openMenu();
    vi.restoreAllMocks();
    layout(300);
    openMenu();
    expect(screen.getByRole('menu')).toHaveClass('top-full');
  });
});

describe('MessageThread reading place (#615)', () => {
  // jsdom scrolls nothing: the thread holds 1000px, shows 400 and sits where
  // the test scrolls it
  async function scrollable(pane: HTMLElement) {
    let top = 600;
    Object.defineProperty(pane, 'scrollHeight', { configurable: true, get: () => 1000 });
    Object.defineProperty(pane, 'clientHeight', { configurable: true, get: () => 400 });
    Object.defineProperty(pane, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (v: number) => {
        top = Math.min(v, 600);
      },
    });
    // the thread's first scroll to its newest message can land after the
    // messages show on a slow runner: let it run before the test scrolls
    await act(async () => {});
    return {
      scrollTo(v: number) {
        top = v;
        fireEvent.scroll(pane);
      },
      top: () => top,
    };
  }

  const older = msg({ id: 99, senderId: 2, content: 'first' });
  const newer = msg({ id: 100, content: 'second' });

  it('stays where the student reads when they react to a message further up', async () => {
    h.service.getHistory.mockResolvedValue({ messages: [newer, older], hasMore: false });
    renderThread();
    const pane = (await screen.findByText('first')).closest('.overflow-y-auto') as HTMLElement;
    const scroll = await scrollable(pane);
    scroll.scrollTo(0);

    h.service.toggleReaction.mockResolvedValueOnce({
      message: { ...older, reactions: [{ userId: 1, emoji: '😎' }] },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Message actions' })[0]);
    fireEvent.click(screen.getByText('😎'));
    expect(await screen.findByRole('button', { pressed: true })).toBeInTheDocument();
    expect(scroll.top()).toBe(0);
  });

  it('goes to a new message even from further up', async () => {
    h.service.getHistory.mockResolvedValue({ messages: [newer, older], hasMore: false });
    renderThread();
    const pane = (await screen.findByText('first')).closest('.overflow-y-auto') as HTMLElement;
    const scroll = await scrollable(pane);
    scroll.scrollTo(0);

    h.service.sendMessage.mockResolvedValueOnce({ message: msg({ id: 101, content: 'third' }) });
    fireEvent.change(box(), { target: { value: 'third' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(h.service.sendMessage).toHaveBeenCalled());
    await waitFor(() => expect(scroll.top()).toBe(600));
  });

  it('stays at the bottom when the newest message changes there', async () => {
    h.service.getHistory.mockResolvedValue({ messages: [newer, older], hasMore: false });
    renderThread();
    const pane = (await screen.findByText('first')).closest('.overflow-y-auto') as HTMLElement;
    const scroll = await scrollable(pane);
    scroll.scrollTo(590);

    h.service.toggleReaction.mockResolvedValueOnce({
      message: { ...newer, reactions: [{ userId: 2, emoji: '😎' }] },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Message actions' })[1]);
    fireEvent.click(screen.getByText('😎'));
    expect(await screen.findByRole('button', { pressed: false })).toBeInTheDocument();
    // the scroll is an effect, which can run after the reaction shows
    await waitFor(() => expect(scroll.top()).toBe(600));
  });
});

describe('MessageThread typing (#506)', () => {
  const typingFrame = (userId: number, conversationId = 10): UserSocketFrame => ({
    channel: 'dm',
    type: 'typing',
    payload: { conversationId, userId },
  });

  it('tells the other side once while the student keeps typing, and again after a send', async () => {
    h.service.sendMessage.mockResolvedValue({ message: msg({ id: 101, content: 'hey' }) });
    renderThread();
    await screen.findByText('salut');

    fireEvent.change(box(), { target: { value: 'h' } });
    fireEvent.change(box(), { target: { value: 'he' } });
    fireEvent.change(box(), { target: { value: 'hey' } });
    expect(h.service.sendTyping).toHaveBeenCalledTimes(1);
    expect(h.service.sendTyping).toHaveBeenCalledWith(10);

    fireEvent.keyDown(box(), { key: 'Enter' });
    await screen.findByText('hey');
    fireEvent.change(box(), { target: { value: 'a' } });
    expect(h.service.sendTyping).toHaveBeenCalledTimes(2);
  });

  it('sends nothing for a box emptied or only spaces', async () => {
    renderThread();
    await screen.findByText('salut');
    fireEvent.change(box(), { target: { value: '   ' } });
    expect(h.service.sendTyping).not.toHaveBeenCalled();
  });

  it('shows the other person typing until their message comes', async () => {
    renderThread();
    await screen.findByText('salut');

    act(() => h.onFrame!(typingFrame(2)));
    expect(screen.getByRole('status')).toHaveTextContent('Ben is typing…');

    act(() =>
      h.onFrame!({
        channel: 'dm',
        type: 'message',
        payload: msg({ id: 102, senderId: 2, content: 'gata' }),
      }),
    );
    expect(await screen.findByText('gata')).toBeInTheDocument();
    expect(screen.queryByText('Ben is typing…')).toBeNull();
  });

  it('hides it a few seconds after the last signal', async () => {
    renderThread();
    await screen.findByText('salut');
    vi.useFakeTimers();
    try {
      act(() => h.onFrame!(typingFrame(2)));
      expect(screen.getByText('Ben is typing…')).toBeInTheDocument();
      act(() => vi.advanceTimersByTime(5000));
      expect(screen.queryByText('Ben is typing…')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('ignores its own echo and another conversation', async () => {
    renderThread();
    await screen.findByText('salut');
    act(() => h.onFrame!(typingFrame(1)));
    act(() => h.onFrame!(typingFrame(2, 11)));
    expect(screen.queryByText(/is typing/)).toBeNull();
  });

  it('says it in Romanian on a Romanian page', async () => {
    await i18next.changeLanguage('ro');
    try {
      renderThread();
      await screen.findByText('salut');
      act(() => h.onFrame!(typingFrame(2)));
      expect(screen.getByText('Ben scrie…')).toBeInTheDocument();
    } finally {
      await i18next.changeLanguage('en');
    }
  });
});

describe('MessageThread days and groups (#507)', () => {
  // On the reader's own clock, so the days hold in any time zone. The history
  // comes newest first, so each list is written oldest first and turned round
  const at = (day: number, hour: number, minute = 0) =>
    new Date(2026, 6, day, hour, minute).toISOString();
  const time = (iso: string) =>
    new Date(iso).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' });

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 6, 17, 18, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('draws a line where the day changes and the time only under a group’s last message', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [
        msg({ id: 1, content: 'first', createdAt: at(15, 9) }),
        msg({ id: 2, content: 'second', createdAt: at(16, 20) }),
        msg({ id: 3, content: 'third', createdAt: at(16, 20, 2) }),
        msg({ id: 4, content: 'answer', senderId: 2, createdAt: at(17, 8) }),
      ].reverse(),
      hasMore: false,
    });
    renderThread();
    await screen.findByText('answer');

    expect(screen.getByText('Wednesday, July 15')).toBeInTheDocument();
    expect(screen.getByText('Yesterday')).toBeInTheDocument();
    expect(screen.getByText('Today')).toBeInTheDocument();
    expect(screen.queryByText(time(at(16, 20)))).toBeNull();
    expect(screen.getByText(time(at(16, 20, 2)))).toBeInTheDocument();
    expect(screen.getAllByText('Sent')).toHaveLength(2);
  });

  it('keeps the whole date in the tooltip of every message', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [
        msg({ id: 1, content: 'one', createdAt: at(16, 20) }),
        msg({ id: 2, content: 'two', createdAt: at(16, 20, 1) }),
      ].reverse(),
      hasMore: false,
    });
    renderThread();
    expect(await screen.findByText('one')).toHaveAttribute(
      'title',
      expect.stringContaining('Thursday, July 16, 2026'),
    );
  });

  it('keeps the edited and deleted marks inside a group', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [
        msg({ id: 1, content: 'typo fixed', createdAt: at(17, 10), editedAt: at(17, 10, 1) }),
        msg({ id: 2, content: '', deleted: true, createdAt: at(17, 10, 2) }),
        msg({ id: 3, content: 'last', createdAt: at(17, 10, 3) }),
      ].reverse(),
      hasMore: false,
    });
    renderThread();
    await screen.findByText('last');

    expect(screen.getByText(`edited ${time(at(17, 10, 1))}`)).toBeInTheDocument();
    expect(screen.getByText('Message deleted')).toBeInTheDocument();
    expect(screen.queryByText(time(at(17, 10)))).toBeNull();
    expect(screen.getByText(time(at(17, 10, 3)))).toBeInTheDocument();
  });

  it('shows Sent/Seen under the last message of a group that is not deleted', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [
        msg({ id: 1, content: 'a', createdAt: at(17, 10), readAt: at(17, 11) }),
        msg({ id: 2, content: '', deleted: true, createdAt: at(17, 10, 1) }),
      ].reverse(),
      hasMore: false,
    });
    renderThread();
    await screen.findByText('a');
    expect(screen.getByText('Seen')).toBeInTheDocument();
    expect(screen.getByText(time(at(17, 10, 1)))).toBeInTheDocument();
  });

  it('keeps the group’s time and Sent under the edit box of its last message', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [
        msg({ id: 1, content: 'one', createdAt: at(17, 10) }),
        msg({ id: 2, content: 'two', createdAt: at(17, 10, 1) }),
      ].reverse(),
      hasMore: false,
    });
    renderThread();
    await screen.findByText('two');
    fireEvent.click(screen.getAllByRole('button', { name: 'Message actions' })[1]);
    fireEvent.click(screen.getByText('Edit'));
    expect(screen.getByRole('textbox', { name: 'Edit' })).toBeInTheDocument();
    expect(screen.getByText(time(at(17, 10, 1)))).toBeInTheDocument();
    expect(screen.getByText('Sent')).toBeInTheDocument();
  });

  it('moves the day lines on at midnight while the thread stays open', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    vi.setSystemTime(new Date(2026, 6, 17, 23, 50));
    h.service.getHistory.mockResolvedValueOnce({
      messages: [msg({ id: 1, content: 'late', createdAt: at(17, 23, 40) })],
      hasMore: false,
    });
    renderThread();
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(screen.getByText('Today')).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(20 * 60 * 1000));
    expect(screen.getByText('Yesterday')).toBeInTheDocument();
  });

  it('marks the day line as a divider for screen readers', async () => {
    h.service.getHistory.mockResolvedValueOnce({
      messages: [msg({ id: 1, content: 'hi', createdAt: at(16, 9) })],
      hasMore: false,
    });
    renderThread();
    await screen.findByText('hi');
    expect(screen.getByRole('separator', { name: 'Yesterday' })).toBeInTheDocument();
  });

  it('says the day in Romanian on a Romanian page', async () => {
    await i18next.changeLanguage('ro');
    try {
      h.service.getHistory.mockResolvedValueOnce({
        messages: [msg({ id: 1, content: 'salut', createdAt: at(16, 9) })],
        hasMore: false,
      });
      renderThread();
      await screen.findByText('salut');
      expect(screen.getByText('Ieri')).toBeInTheDocument();
    } finally {
      await i18next.changeLanguage('en');
    }
  });
});

describe('MessageThread after a dropped socket', () => {
  const theirs = (id: number, over: Partial<MessageDTO> = {}) =>
    msg({ id, senderId: 2, content: `message ${id}`, ...over });
  const shown = () => screen.queryAllByText(/^message \d+/).map((el) => el.textContent);
  // As the server sends a page, newest first
  const page = (messages: MessageDTO[], hasMore = false) => ({
    messages: [...messages].reverse(),
    hasMore,
  });

  it('shows what was sent and changed meanwhile, and marks it read', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100), theirs(101)], true));
    renderThread();
    await screen.findByText('message 101');
    h.service.markRead.mockClear();

    h.service.getHistory.mockResolvedValueOnce(
      page([theirs(101, { content: 'message 101, edited' }), theirs(102)], true),
    );
    await act(async () => h.onReopen?.());
    expect(shown()).toEqual(['message 100', 'message 101, edited', 'message 102']);
    expect(h.service.markRead).toHaveBeenCalledWith(10, 102);
  });

  it('keeps a message that came live before the answer', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    renderThread();
    await screen.findByText('message 100');

    let answer: (value: unknown) => void = () => {};
    h.service.getHistory.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
    act(() => h.onReopen?.());
    act(() => h.onFrame?.({ channel: 'dm', type: 'message', payload: theirs(102) }));
    await act(async () => answer(page([theirs(100), theirs(101)])));
    expect(shown()).toEqual(['message 100', 'message 101', 'message 102']);
  });

  it('starts over from the newest page when more came than it holds', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    renderThread();
    await screen.findByText('message 100');
    expect(screen.queryByText('Load older messages')).toBeNull();

    h.service.getHistory.mockResolvedValueOnce(page([theirs(140), theirs(141)], true));
    await act(async () => h.onReopen?.());
    expect(shown()).toEqual(['message 140', 'message 141']);
    expect(screen.getByText('Load older messages')).toBeInTheDocument();
  });

  it('stays as it was when the read fails', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    renderThread();
    await screen.findByText('message 100');
    h.service.getHistory.mockRejectedValueOnce(new Error('down'));
    await act(async () => h.onReopen?.());
    expect(shown()).toEqual(['message 100']);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('loads a history that had failed', async () => {
    h.service.getHistory.mockRejectedValueOnce(new Error('down'));
    renderThread();
    await screen.findByRole('alert');
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    await act(async () => h.onReopen?.());
    expect(shown()).toEqual(['message 100']);
  });

  it('marks nothing read once the thread is left', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    const { unmount } = renderThread();
    await screen.findByText('message 100');
    h.service.markRead.mockClear();

    let answer: (value: unknown) => void = () => {};
    h.service.getHistory.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
    act(() => h.onReopen?.());
    unmount();
    await act(async () => answer(page([theirs(100), theirs(101)])));
    expect(h.service.markRead).not.toHaveBeenCalled();
  });

  // A page the test answers when it wants
  function heldPage() {
    let answer: (value: unknown) => void = () => {};
    h.service.getHistory.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
    return (value: unknown) => act(async () => answer(value));
  }

  it('keeps a delete, an edit and a reaction that came before an older answer', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100), theirs(101), theirs(102)]));
    renderThread();
    await screen.findByText('message 102');

    const answer = heldPage();
    act(() => h.onReopen?.());
    act(() => {
      h.onFrame?.({
        channel: 'dm',
        type: 'deleted',
        payload: theirs(100, { deleted: true, content: '' }),
      });
      h.onFrame?.({
        channel: 'dm',
        type: 'edited',
        payload: theirs(101, { content: 'message 101, edited' }),
      });
      h.onFrame?.({
        channel: 'dm',
        type: 'reaction',
        payload: { conversationId: 10, messageId: 102, reactions: [{ userId: 2, emoji: '👍' }] },
      });
    });
    await answer(page([theirs(100), theirs(101), theirs(102)]));
    expect(shown()).toEqual(['message 101, edited', 'message 102']);
    expect(screen.getByRole('button', { name: /👍/ })).toBeInTheDocument();
  });

  it('keeps a live change that came before the first history', async () => {
    const answer = heldPage();
    renderThread();
    act(() => h.onFrame?.({ channel: 'dm', type: 'message', payload: theirs(101) }));
    await answer(page([theirs(100)]));
    expect(shown()).toEqual(['message 100', 'message 101']);
  });

  it('starts over when the only newer message it holds was sent from here', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    renderThread();
    await screen.findByText('message 100');
    h.service.sendMessage.mockResolvedValueOnce({ message: msg({ id: 150, content: 'mine' }) });
    fireEvent.change(box(), { target: { value: 'mine' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    await screen.findByText('mine');

    h.service.getHistory.mockResolvedValueOnce(
      page([theirs(121), msg({ id: 150, content: 'mine' })], true),
    );
    await act(async () => h.onReopen?.());
    expect(shown()).toEqual(['message 121']);
    expect(screen.getByText('mine')).toBeInTheDocument();
    expect(screen.getByText('Load older messages')).toBeInTheDocument();
  });

  it('reads the history again when the socket is back before it loaded', async () => {
    const early = heldPage();
    renderThread();
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100), theirs(101)]));
    await act(async () => h.onReopen?.());
    await early(page([theirs(100)]));
    expect(shown()).toEqual(['message 100', 'message 101']);
  });

  it('drops older messages asked for before it started over', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)], true));
    renderThread();
    await screen.findByText('message 100');
    const older = heldPage();
    fireEvent.click(screen.getByText('Load older messages'));

    h.service.getHistory.mockResolvedValueOnce(page([theirs(140), theirs(141)], true));
    await act(async () => h.onReopen?.());
    await older(page([theirs(98), theirs(99)]));
    expect(shown()).toEqual(['message 140', 'message 141']);
    expect(screen.getByText('Load older messages')).toBeInTheDocument();
  });

  it('tries a failed read again, and marks nothing read until it caught up', async () => {
    h.service.getHistory.mockResolvedValueOnce(page([theirs(100)]));
    renderThread();
    await screen.findByText('message 100');
    h.service.markRead.mockClear();
    vi.useFakeTimers();
    try {
      h.service.getHistory.mockRejectedValueOnce(new ApiClientError(502, ''));
      await act(async () => h.onReopen?.());
      act(() => h.onFrame?.({ channel: 'dm', type: 'message', payload: theirs(104) }));
      expect(shown()).toEqual(['message 100', 'message 104']);
      expect(h.service.markRead).not.toHaveBeenCalled();

      h.service.getHistory.mockResolvedValueOnce(
        page([theirs(100), theirs(101), theirs(102), theirs(104)]),
      );
      await act(async () => vi.advanceTimersByTimeAsync(3_000));
      expect(shown()).toEqual(['message 100', 'message 101', 'message 102', 'message 104']);
      expect(h.service.markRead).toHaveBeenCalledExactlyOnceWith(10, 104);
    } finally {
      vi.useRealTimers();
    }
  });
});
