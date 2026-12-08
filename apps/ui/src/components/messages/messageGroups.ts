import i18next from 'i18next';

// Messages one person sends within this long of the first of them sit as one
// group, with the time only under the last.
export const GROUP_GAP_MS = 5 * 60 * 1000;

interface Placed {
  senderId: number;
  createdAt: string;
  deleted?: boolean;
}

// Where a message sits in the thread: after a day line, and at the start or
// the end of its group.
export interface MessagePlace {
  newDay: boolean;
  firstOfGroup: boolean;
  lastOfGroup: boolean;
  // The group's last message still there: Sent/Seen sits under it
  lastLiveOfGroup: boolean;
}

// Days are the reader's own, in their time zone.
function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// When a message was sent, as the reader's clock sees it: a clock a little
// behind the server's would put a new message on tomorrow.
function seen(iso: string, now: Date): Date {
  return new Date(Math.min(new Date(iso).getTime(), now.getTime()));
}

// A message joins the group before it when the same person sent it on the
// same day, within the gap of the group's first message: a steady pace never
// chains one group across a long talk.
function joins(start: Placed, prev: Placed, next: Placed, now: Date): boolean {
  const a = seen(start.createdAt, now);
  const b = seen(next.createdAt, now);
  return (
    prev.senderId === next.senderId && sameDay(a, b) && b.getTime() - a.getTime() <= GROUP_GAP_MS
  );
}

// The thread's messages, oldest first, as they sit: a day line before the
// first message of each day, groups that never cross one.
export function messagePlaces(
  messages: readonly Placed[],
  now: Date = new Date(),
): MessagePlace[] {
  let start = messages[0];
  const first = messages.map((m, i) => {
    const prev = messages[i - 1];
    if (prev && joins(start, prev, m, now)) return false;
    start = m;
    return true;
  });
  const lastLive = messages.map(() => false);
  let live = -1;
  messages.forEach((m, i) => {
    if (first[i]) live = -1;
    if (!m.deleted) live = i;
    if ((i === messages.length - 1 || first[i + 1]) && live >= 0) lastLive[live] = true;
  });
  return messages.map((m, i) => {
    const prev = messages[i - 1];
    return {
      newDay: !prev || !sameDay(seen(prev.createdAt, now), seen(m.createdAt, now)),
      firstOfGroup: first[i],
      lastOfGroup: i === messages.length - 1 || first[i + 1],
      lastLiveOfGroup: lastLive[i],
    };
  });
}

// The day line's words: Today, Yesterday, else the date, with the year when
// it is not this one.
export function dayLabel(iso: string, now: Date = new Date()): string {
  const day = seen(iso, now);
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
