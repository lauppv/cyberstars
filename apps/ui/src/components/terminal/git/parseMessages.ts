import { speakerOf, type Speaker } from './team';

// A Git lesson's ```message fence: what the team says in the chat, one
// message or a few, each starting on a line with its sender's first name (or
// You) and a colon; the lines after it, up to the next sender, are the same
// message:
//
//   ```message
//   Maya: Welcome aboard! Can you add your name to the team page?
//   You: On it.
//   ```
//
// A fence that doesn't read gets a reason, which the content check prints and
// the lesson shows the fence as plain text for.

export interface TeamMessage {
  from: Speaker;
  text: string;
}

const SENDER = /^([A-Z][a-z]+):\s*(.*)$/;
const TEXT_MAX = 400;

export function parseMessages(source: string): { messages: TeamMessage[] } | { problem: string } {
  const messages: TeamMessage[] = [];
  for (const line of source.replace(/\n$/, '').split('\n')) {
    const sender = SENDER.exec(line);
    const from = sender ? speakerOf(sender[1]) : null;
    if (sender && from) {
      messages.push({ from, text: sender[2] });
    } else if (sender && !messages.length) {
      return { problem: `${sender[1]} isn't on the team` };
    } else if (messages.length) {
      messages[messages.length - 1].text += `\n${line}`;
    } else {
      return { problem: 'it must start with a sender, as "Maya: ..."' };
    }
  }
  for (const message of messages) {
    message.text = message.text.trim();
    if (!message.text) return { problem: 'a message has no words' };
    if (message.text.length > TEXT_MAX) {
      return { problem: `a message is longer than ${TEXT_MAX} characters` };
    }
  }
  return messages.length ? { messages } : { problem: 'it has no message' };
}
