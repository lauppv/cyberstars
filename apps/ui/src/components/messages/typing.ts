import { useCallback, useEffect, useRef, useState } from 'react';
import { TYPING_SEND_MS, TYPING_SHOW_MS } from '@cyberstars/shared/messages';

// Sends the typing signal at most once every TYPING_SEND_MS while the student
// types, not on every key. reset() after a message goes, so the next key tells
// the other side again at once.
export function typingThrottle(send: () => void, now: () => number = Date.now) {
  let last = -Infinity;
  return {
    typed() {
      const at = now();
      if (at - last < TYPING_SEND_MS) return;
      last = at;
      send();
    },
    reset() {
      last = -Infinity;
    },
  };
}

// Whether the other person is typing: on with each signal heard, off
// TYPING_SHOW_MS after the last one, or at once when their message comes.
export function useTypingIndicator() {
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const stop = useCallback(() => {
    clearTimeout(timer.current);
    setTyping(false);
  }, []);

  const heard = useCallback(() => {
    clearTimeout(timer.current);
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), TYPING_SHOW_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { typing, heard, stop };
}
