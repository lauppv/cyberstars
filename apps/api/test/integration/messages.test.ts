import { describe, it, expect } from 'vitest';
import { agent, createAuthenticatedAgent, userIdFor } from './helpers.js';

// Start a fresh conversation between two new users with A's first message and
// return their agents/ids plus the conversation id, the common setup below.
async function pair() {
  const { agent: a, email: emailA } = await createAuthenticatedAgent();
  const { agent: b, email: emailB } = await createAuthenticatedAgent();
  const idA = await userIdFor(emailA);
  const idB = await userIdFor(emailB);
  const start = await a
    .post('/api/messages/conversations')
    .send({ recipientId: idB, content: 'one' })
    .expect(201);
  return { a, b, idA, idB, conversationId: start.body.conversation.id as number };
}

describe('Messaging flow', () => {
  it('the first message creates the conversation; the recipient sees it unread', async () => {
    const { agent: a, email: emailA } = await createAuthenticatedAgent();
    const { agent: b, email: emailB } = await createAuthenticatedAgent();
    const idB = await userIdFor(emailB);

    // Nothing exists before the first message
    expect((await a.get('/api/messages/conversations').expect(200)).body.conversations).toEqual([]);

    const start = await a
      .post('/api/messages/conversations')
      .send({ recipientId: idB, content: 'hello' })
      .expect(201);
    expect(start.body.message.content).toBe('hello');
    expect(start.body.conversation.lastMessage.content).toBe('hello');
    expect(start.body.message.conversationId).toBe(start.body.conversation.id);

    const inbox = await b.get('/api/messages/conversations').expect(200);
    expect(inbox.body.conversations).toHaveLength(1);
    const convo = inbox.body.conversations[0];
    expect(convo.id).toBe(start.body.conversation.id);
    expect(convo.other.id).toBe(await userIdFor(emailA));
    expect(convo.lastMessage.content).toBe('hello');
    expect(convo.unreadCount).toBe(1);
  });

  it('a first message to someone you already talk to lands in the same conversation', async () => {
    const { b, idA, conversationId } = await pair();
    const reply = await b
      .post('/api/messages/conversations')
      .send({ recipientId: idA, content: 'back' })
      .expect(201);
    expect(reply.body.conversation.id).toBe(conversationId);

    const inbox = await b.get('/api/messages/conversations').expect(200);
    expect(inbox.body.conversations).toHaveLength(1);
  });

  it('history returns the messages for a participant', async () => {
    const { a, b, conversationId } = await pair();
    await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'two' })
      .expect(201);

    // History is newest-first (the client reverses it for display).
    const history = await b.get(`/api/messages/conversations/${conversationId}`).expect(200);
    expect(history.body.messages.map((m: { content: string }) => m.content)).toEqual([
      'two',
      'one',
    ]);
    expect(history.body.hasMore).toBe(false);
  });

  it('mark-read clears the recipient unread count', async () => {
    const { a, b, conversationId } = await pair();
    const sent = await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'read me' })
      .expect(201);

    await b
      .post(`/api/messages/conversations/${conversationId}/read`)
      .send({ upToMessageId: sent.body.message.id })
      .expect(200);

    const inbox = await b.get('/api/messages/conversations').expect(200);
    expect(inbox.body.conversations[0].unreadCount).toBe(0);
  });

  it('reactions toggle on and off', async () => {
    const { a, b, idB, conversationId } = await pair();
    const sent = await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'react to me' })
      .expect(201);
    const messageId = sent.body.message.id;

    const added = await b
      .post(`/api/messages/${messageId}/reactions`)
      .send({ emoji: '👍' })
      .expect(200);
    expect(added.body.message.reactions).toContainEqual({ emoji: '👍', userId: idB });

    const removed = await b
      .post(`/api/messages/${messageId}/reactions`)
      .send({ emoji: '👍' })
      .expect(200);
    expect(removed.body.message.reactions).toHaveLength(0);
  });

  it('sender can edit their own message; editedAt is stamped, others cannot', async () => {
    const { a, b, conversationId } = await pair();
    const sent = await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'typpo' })
      .expect(201);
    const messageId = sent.body.message.id;
    expect(sent.body.message.editedAt).toBeNull();

    const edited = await a
      .patch(`/api/messages/${messageId}`)
      .send({ content: 'typo fixed' })
      .expect(200);
    expect(edited.body.message.content).toBe('typo fixed');
    expect(edited.body.message.editedAt).not.toBeNull();

    // The recipient cannot edit someone else's message (404 hides it).
    await b.patch(`/api/messages/${messageId}`).send({ content: 'hijack' }).expect(404);
  });

  it('cannot edit a deleted message', async () => {
    const { a, conversationId } = await pair();
    const sent = await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'bye' })
      .expect(201);
    const messageId = sent.body.message.id;
    await a.delete(`/api/messages/${messageId}`).expect(200);
    await a.patch(`/api/messages/${messageId}`).send({ content: 'back' }).expect(404);
  });

  it('sender can soft-delete their own message; reacting to it then fails', async () => {
    const { a, b, conversationId } = await pair();
    const sent = await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'oops' })
      .expect(201);
    const messageId = sent.body.message.id;

    const deleted = await a.delete(`/api/messages/${messageId}`).expect(200);
    expect(deleted.body.message.deleted).toBe(true);
    expect(deleted.body.message.content).toBe('');

    await b.post(`/api/messages/${messageId}/reactions`).send({ emoji: '❤️' }).expect(400);
  });

  it('a non-participant cannot read history or send (404 hides existence)', async () => {
    const { conversationId } = await pair();
    const { agent: outsider } = await createAuthenticatedAgent();

    await outsider.get(`/api/messages/conversations/${conversationId}`).expect(404);
    await outsider
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'intrusion' })
      .expect(404);
  });

  it('cannot start a conversation with yourself', async () => {
    const { agent: a, email } = await createAuthenticatedAgent();
    const id = await userIdFor(email);
    await a
      .post('/api/messages/conversations')
      .send({ recipientId: id, content: 'hi' })
      .expect(400);
  });

  it('starting against an unknown user 404s', async () => {
    const { agent: a } = await createAuthenticatedAgent();
    await a
      .post('/api/messages/conversations')
      .send({ recipientId: 999999, content: 'hi' })
      .expect(404);
  });

  it('a start without a message 400s and creates nothing', async () => {
    const { agent: a } = await createAuthenticatedAgent();
    const { email: emailB } = await createAuthenticatedAgent();
    const idB = await userIdFor(emailB);
    await a.post('/api/messages/conversations').send({ recipientId: idB }).expect(400);
    expect((await a.get('/api/messages/conversations').expect(200)).body.conversations).toEqual([]);
  });

  it('deleting a conversation hides it only for you; a new message brings back only itself', async () => {
    const { a, b, idA, conversationId } = await pair();
    await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'two' })
      .expect(201);

    await b.delete(`/api/messages/conversations/${conversationId}`).expect(200);

    // Gone for B, with no unread left; A keeps everything
    const inboxB = await b.get('/api/messages/conversations').expect(200);
    expect(inboxB.body.conversations).toEqual([]);
    await b.get(`/api/messages/conversations/${conversationId}`).expect(404);
    await b.delete(`/api/messages/conversations/${conversationId}`).expect(404);
    const historyA = await a.get(`/api/messages/conversations/${conversationId}`).expect(200);
    expect(historyA.body.messages).toHaveLength(2);

    // A writes again: the conversation is back for B with only the new message
    await a
      .post(`/api/messages/conversations/${conversationId}`)
      .send({ content: 'three' })
      .expect(201);
    const back = await b.get('/api/messages/conversations').expect(200);
    expect(back.body.conversations).toHaveLength(1);
    expect(back.body.conversations[0].lastMessage.content).toBe('three');
    expect(back.body.conversations[0].unreadCount).toBe(1);
    const historyB = await b.get(`/api/messages/conversations/${conversationId}`).expect(200);
    expect(historyB.body.messages.map((m: { content: string }) => m.content)).toEqual(['three']);

    // B writing first, as from a profile, lands in the same conversation, still
    // without the old messages
    await b.delete(`/api/messages/conversations/${conversationId}`).expect(200);
    const again = await b
      .post('/api/messages/conversations')
      .send({ recipientId: idA, content: 'four' })
      .expect(201);
    expect(again.body.conversation.id).toBe(conversationId);
    const latest = await b.get(`/api/messages/conversations/${conversationId}`).expect(200);
    expect(latest.body.messages.map((m: { content: string }) => m.content)).toEqual(['four']);
  });

  it('only a participant can delete a conversation', async () => {
    const { a, conversationId } = await pair();
    const { agent: outsider } = await createAuthenticatedAgent();
    await outsider.delete(`/api/messages/conversations/${conversationId}`).expect(404);
    expect(
      (await a.get('/api/messages/conversations').expect(200)).body.conversations,
    ).toHaveLength(1);
  });

  it('typing answers 204 to a participant and 404 to anyone else, saving nothing', async () => {
    const { a, b, conversationId } = await pair();
    const { agent: outsider } = await createAuthenticatedAgent();
    await a.post(`/api/messages/conversations/${conversationId}/typing`).expect(204);
    await b.post(`/api/messages/conversations/${conversationId}/typing`).expect(204);
    await outsider.post(`/api/messages/conversations/${conversationId}/typing`).expect(404);
    const history = await b.get(`/api/messages/conversations/${conversationId}`).expect(200);
    expect(history.body.messages).toHaveLength(1);
  });

  it('unauthenticated requests are rejected', async () => {
    await agent().get('/api/messages/conversations').expect(401);
  });
});
