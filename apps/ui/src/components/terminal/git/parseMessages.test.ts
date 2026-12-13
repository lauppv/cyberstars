import { describe, it, expect } from 'vitest';
import { parseMessages } from './parseMessages';

describe('parseMessages', () => {
  it('reads each message from its sender, the lines after it its own', () => {
    expect(parseMessages('Maya: Welcome aboard!\nSee you at ten.\nYou: Thanks!\n')).toEqual({
      messages: [
        { from: 'maya', text: 'Welcome aboard!\nSee you at ten.' },
        { from: 'you', text: 'Thanks!' },
      ],
    });
  });

  it('keeps a line that only looks like a sender inside the message', () => {
    expect(parseMessages('Diego: Careful.\nNote: the tests are slow.')).toEqual({
      messages: [{ from: 'diego', text: 'Careful.\nNote: the tests are slow.' }],
    });
  });

  it('refuses someone who is not on the team, and a fence without a sender', () => {
    expect(parseMessages('Bob: hi')).toEqual({ problem: "Bob isn't on the team" });
    expect(parseMessages('hello')).toEqual({
      problem: 'it must start with a sender, as "Maya: ..."',
    });
    expect(parseMessages('Maya:   ')).toEqual({ problem: 'a message has no words' });
  });
});
