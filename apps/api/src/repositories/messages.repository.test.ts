import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockPrisma = {
  conversation: {
    findUnique: vi.fn(),
    create: vi.fn(),
    findMany: vi.fn(),
    update: vi.fn(),
  },
  directMessage: {
    groupBy: vi.fn(),
    findMany: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
    updateMany: vi.fn(),
    findUnique: vi.fn(),
  },
  dmReaction: {
    findUnique: vi.fn(),
    findMany: vi.fn(),
    create: vi.fn(),
    delete: vi.fn(),
  },
  $transaction: vi.fn(),
  $queryRaw: vi.fn(),
};

vi.mock('../config/db.js', () => ({ prisma: mockPrisma }));

const repo = await import('./messages.repository.js');

beforeEach(() => vi.clearAllMocks());

describe('sendToPair', () => {
  it('appends to the existing conversation of the canonical pair (a<b)', async () => {
    mockPrisma.conversation.findUnique.mockResolvedValue({ id: 1 });
    mockPrisma.$transaction.mockResolvedValue([{ id: 50 }, {}]);
    const message = await repo.sendToPair(5, 2, 'hi');
    expect(message).toEqual({ id: 50 });
    expect(mockPrisma.conversation.findUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userAId_userBId: { userAId: 2, userBId: 5 } } }),
    );
    expect(mockPrisma.directMessage.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: { conversationId: 1, senderId: 5, content: 'hi' } }),
    );
    expect(mockPrisma.conversation.create).not.toHaveBeenCalled();
  });

  it('creates the conversation together with its first message', async () => {
    mockPrisma.conversation.findUnique.mockResolvedValue(null);
    mockPrisma.conversation.create.mockResolvedValue({ id: 9, messages: [{ id: 51 }] });
    const message = await repo.sendToPair(2, 5, 'hi');
    expect(message).toEqual({ id: 51 });
    expect(mockPrisma.conversation.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { userAId: 2, userBId: 5, messages: { create: { senderId: 2, content: 'hi' } } },
      }),
    );
  });

  it('appends to the winner when a concurrent create hits the unique constraint', async () => {
    const { Prisma } = await import('@prisma/client');
    mockPrisma.conversation.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 7 });
    mockPrisma.conversation.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('unique', { code: 'P2002', clientVersion: 'test' }),
    );
    mockPrisma.$transaction.mockResolvedValue([{ id: 52 }, {}]);
    const message = await repo.sendToPair(2, 5, 'hi');
    expect(message).toEqual({ id: 52 });
    expect(mockPrisma.directMessage.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: { conversationId: 7, senderId: 2, content: 'hi' } }),
    );
  });

  it('rethrows non-P2002 create errors', async () => {
    mockPrisma.conversation.findUnique.mockResolvedValue(null);
    mockPrisma.conversation.create.mockRejectedValue(new Error('boom'));
    await expect(repo.sendToPair(2, 5, 'hi')).rejects.toThrow('boom');
  });
});

describe('findConversation', () => {
  it('looks up by id with the include', async () => {
    mockPrisma.conversation.findUnique.mockResolvedValue({ id: 3 });
    expect(await repo.findConversation(3)).toEqual({ id: 3 });
    expect(mockPrisma.conversation.findUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 3 } }),
    );
  });
});

describe('listConversations', () => {
  it('lists conversations where the user is a participant, newest first', async () => {
    mockPrisma.conversation.findMany.mockResolvedValue([{ id: 1 }]);
    expect(await repo.listConversations(7)).toEqual([{ id: 1 }]);
    expect(mockPrisma.conversation.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          OR: [{ userAId: 7 }, { userBId: 7 }],
          userAId: { notIn: [] },
          userBId: { notIn: [] },
        },
        orderBy: { updatedAt: 'desc' },
      }),
    );
  });

  it('leaves out the conversations with people the user blocked', async () => {
    mockPrisma.conversation.findMany.mockResolvedValue([]);
    await repo.listConversations(7, [3, 9]);
    expect(mockPrisma.conversation.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          OR: [{ userAId: 7 }, { userBId: 7 }],
          userAId: { notIn: [3, 9] },
          userBId: { notIn: [3, 9] },
        },
      }),
    );
  });
});

describe('unreadByConversation', () => {
  // The query itself runs against a real database in the integration tests
  it('maps grouped unread counts', async () => {
    mockPrisma.$queryRaw.mockResolvedValue([
      { conversationId: 1, count: 3n },
      { conversationId: 2, count: 1n },
    ]);
    const map = await repo.unreadByConversation(7);
    expect(map.get(1)).toBe(3);
    expect(map.get(2)).toBe(1);
  });
});

describe('listMessages', () => {
  it('lists newest-first with a take and no cursor', async () => {
    mockPrisma.directMessage.findMany.mockResolvedValue([{ id: 5 }]);
    await repo.listMessages(1, 30);
    expect(mockPrisma.directMessage.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { conversationId: 1 }, take: 30, orderBy: { id: 'desc' } }),
    );
  });

  it('applies the before cursor', async () => {
    mockPrisma.directMessage.findMany.mockResolvedValue([]);
    await repo.listMessages(1, 30, 99);
    expect(mockPrisma.directMessage.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { conversationId: 1, id: { lt: 99 } } }),
    );
  });

  it('leaves out the messages the reader hid', async () => {
    mockPrisma.directMessage.findMany.mockResolvedValue([]);
    await repo.listMessages(1, 30, 99, 40);
    expect(mockPrisma.directMessage.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { conversationId: 1, id: { lt: 99, gt: 40 } } }),
    );
  });
});

describe('createMessage', () => {
  it('creates the message and bumps the conversation in one transaction', async () => {
    mockPrisma.$transaction.mockResolvedValue([{ id: 11 }, { id: 1 }]);
    const msg = await repo.createMessage(1, 7, 'hi');
    expect(msg).toEqual({ id: 11 });
    expect(mockPrisma.directMessage.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: { conversationId: 1, senderId: 7, content: 'hi' } }),
    );
    expect(mockPrisma.conversation.update).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 1 } }),
    );
    expect(mockPrisma.$transaction).toHaveBeenCalled();
  });
});

describe('hideConversation', () => {
  it("sets only the caller's side to the newest message", async () => {
    mockPrisma.directMessage.findFirst.mockResolvedValue({ id: 42 });
    await repo.hideConversation(1, 'B');
    expect(mockPrisma.conversation.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { userBHiddenUpTo: 42 },
    });
  });

  it('changes nothing in a conversation with no messages', async () => {
    mockPrisma.directMessage.findFirst.mockResolvedValue(null);
    await repo.hideConversation(1, 'A');
    expect(mockPrisma.conversation.update).not.toHaveBeenCalled();
  });
});

describe('markRead', () => {
  it('marks the other side messages read up to the id and returns the count', async () => {
    mockPrisma.directMessage.updateMany.mockResolvedValue({ count: 4 });
    expect(await repo.markRead(1, 7, 50)).toBe(4);
    expect(mockPrisma.directMessage.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          conversationId: 1,
          senderId: { not: 7 },
          id: { lte: 50 },
          readAt: null,
        }),
      }),
    );
  });
});

describe('findMessage', () => {
  it('finds a message by id', async () => {
    mockPrisma.directMessage.findUnique.mockResolvedValue({ id: 3 });
    expect(await repo.findMessage(3)).toEqual({ id: 3 });
  });
});

describe('toggleReaction', () => {
  it('adds when the (message, user, emoji) row does not exist yet', async () => {
    mockPrisma.dmReaction.findUnique.mockResolvedValue(null);
    mockPrisma.dmReaction.findMany.mockResolvedValue([{ emoji: '🔥', userId: 7 }]);
    const list = await repo.toggleReaction(3, 7, '🔥');
    expect(mockPrisma.dmReaction.create).toHaveBeenCalledWith({
      data: { messageId: 3, userId: 7, emoji: '🔥' },
    });
    expect(mockPrisma.dmReaction.delete).not.toHaveBeenCalled();
    expect(list).toEqual([{ emoji: '🔥', userId: 7 }]);
  });

  it('removes when the same row already exists', async () => {
    mockPrisma.dmReaction.findUnique.mockResolvedValue({ id: 42 });
    mockPrisma.dmReaction.findMany.mockResolvedValue([]);
    const list = await repo.toggleReaction(3, 7, '🔥');
    expect(mockPrisma.dmReaction.delete).toHaveBeenCalledWith({ where: { id: 42 } });
    expect(mockPrisma.dmReaction.create).not.toHaveBeenCalled();
    expect(list).toEqual([]);
  });
});

describe('editMessage', () => {
  it('returns null when nothing was updated (not sender / deleted)', async () => {
    mockPrisma.directMessage.updateMany.mockResolvedValue({ count: 0 });
    expect(await repo.editMessage(3, 7, 'nou')).toBeNull();
    expect(mockPrisma.directMessage.findUnique).not.toHaveBeenCalled();
  });

  it('writes the new content, stamps editedAt, and returns the row', async () => {
    mockPrisma.directMessage.updateMany.mockResolvedValue({ count: 1 });
    mockPrisma.directMessage.findUnique.mockResolvedValue({ id: 3, content: 'nou' });
    const row = await repo.editMessage(3, 7, 'nou');
    expect(row).toEqual({ id: 3, content: 'nou' });
    expect(mockPrisma.directMessage.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 3, senderId: 7, deleted: false },
        data: expect.objectContaining({ content: 'nou', editedAt: expect.any(Date) }),
      }),
    );
  });
});

describe('softDeleteMessage', () => {
  it('returns null when nothing was deleted (not sender / already deleted)', async () => {
    mockPrisma.directMessage.updateMany.mockResolvedValue({ count: 0 });
    expect(await repo.softDeleteMessage(3, 7)).toBeNull();
    expect(mockPrisma.directMessage.findUnique).not.toHaveBeenCalled();
  });

  it('blanks content and returns the row when deleted', async () => {
    mockPrisma.directMessage.updateMany.mockResolvedValue({ count: 1 });
    mockPrisma.directMessage.findUnique.mockResolvedValue({ id: 3, deleted: true, content: '' });
    const row = await repo.softDeleteMessage(3, 7);
    expect(row).toEqual({ id: 3, deleted: true, content: '' });
    expect(mockPrisma.directMessage.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 3, senderId: 7, deleted: false },
        data: { deleted: true, content: '' },
      }),
    );
  });
});
