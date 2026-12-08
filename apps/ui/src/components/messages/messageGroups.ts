import i18next from 'i18next';

// Messages one person sends this close together sit as one group, with the
// time only under the last of them.
export const GROUP_GAP_MS = 5 * 60 * 1000;

interface Placed {
  senderId: number;
  createdAt: string;
}

// Where a message sits in the thread: after a day line, and at the start or
// the end of its group.
export interface MessagePlace {
  newDay: boolean;
  firstOfGroup: boolean;
  lastOfGroup: boolean;
}

// Days are the reader's own, in their time zone.
function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function together(prev: Placed, next: Placed): boolean {
  const a = new Date(prev.createdAt);
  const b = new Date(next.createdAt);
  return (
    prev.senderId === next.senderId && sameDay(a, b) && b.getTime() - a.getTime() <= GROUP_GAP_MS
  );
}

// The thread's messages, oldest first, as they sit: a day line before the
// first message of each day, groups that never cross one.
export function messagePlaces(messages: readonly Placed[]): MessagePlace[] {
  return messages.map((m, i) => {
    const prev = messages[i - 1];
    const next = messages[i + 1];
    return {
      newDay: !prev || !sameDay(new Date(prev.createdAt), new Date(m.createdAt)),
      firstOfGroup: !prev || !together(prev, m),
      lastOfGroup: !next || !together(m, next),
    };
  });
}

// The day line's words: Today, Yesterday, else the date, with the year when
// it is not this one.
export function dayLabel(iso: string, now: Date = new Date()): string {
  const day = new Date(iso);
  if (sameDay(day, now)) return i18next.t('messages.today');
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (sameDay(day, yesterday)) return i18next.t('messages.yesterday');
  return day.toLocaleDateString(i18next.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    ...(day.getFullYear() !== now.getFullYear() && { year: 'numeric' }),
  });
}
