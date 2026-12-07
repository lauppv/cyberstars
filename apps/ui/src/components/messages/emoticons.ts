// The emoticons a message shows as emoji, when the account wants them so
const EMOJI: Record<string, string> = {
  ':)': '🙂',
  ':D': '😄',
  ':(': '🙁',
  ';)': '😉',
  ':P': '😛',
  '<3': '❤️',
};

// Only an emoticon standing on its own changes: the start of the message or a
// space before it, a space or the end after it. So "a:Docs", a link with ":("
// in it and ":))" stay as typed. The space after is only looked at, so two in
// a row (":) :)") both change.
const STANDING = /(^|\s)(:\)|:D|:\(|;\)|:P|<3)(?=\s|$)/g;

export function emoticonsToEmoji(text: string): string {
  return text.replace(STANDING, (_, before: string, emoticon: string) => before + EMOJI[emoticon]);
}
