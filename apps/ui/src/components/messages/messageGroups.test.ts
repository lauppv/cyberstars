import { describe, it, expect, afterEach } from 'vitest';
import i18next from 'i18next';
import { dayLabel, messagePlaces, GROUP_GAP_MS } from './messageGroups';

// A time on the reader's own clock, so the days hold in any time zone
const at = (day: number, hour: number, minute = 0) =>
  new Date(2026, 6, day, hour, minute).toISOString();

const later = (iso: string, ms: number) => new Date(new Date(iso).getTime() + ms).toISOString();

describe('messagePlaces', () => {
  it('puts a day line before the first message and wherever the day changes', () => {
    const places = messagePlaces([
      { senderId: 1, createdAt: at(16, 23, 58) },
      { senderId: 1, createdAt: at(17, 0, 1) },
      { senderId: 2, createdAt: at(17, 9) },
    ]);
    expect(places.map((p) => p.newDay)).toEqual([true, true, false]);
  });

  it('groups one person’s messages sent close together', () => {
    const first = at(17, 10);
    const places = messagePlaces([
      { senderId: 1, createdAt: first },
      { senderId: 1, createdAt: later(first, 60_000) },
      { senderId: 1, createdAt: later(first, GROUP_GAP_MS) },
    ]);
    expect(places).toEqual([
      { newDay: true, firstOfGroup: true, lastOfGroup: false, lastLiveOfGroup: false },
      { newDay: false, firstOfGroup: false, lastOfGroup: false, lastLiveOfGroup: false },
      { newDay: false, firstOfGroup: false, lastOfGroup: true, lastLiveOfGroup: true },
    ]);
  });

  it('starts a new group after a longer pause', () => {
    const first = at(17, 10);
    const places = messagePlaces([
      { senderId: 1, createdAt: first },
      { senderId: 1, createdAt: later(first, GROUP_GAP_MS + 1) },
    ]);
    expect(places.map((p) => [p.firstOfGroup, p.lastOfGroup])).toEqual([
      [true, true],
      [true, true],
    ]);
  });

  it('starts a new group when the other person writes', () => {
    const places = messagePlaces([
      { senderId: 1, createdAt: at(17, 10) },
      { senderId: 2, createdAt: at(17, 10, 1) },
      { senderId: 1, createdAt: at(17, 10, 2) },
    ]);
    expect(places.every((p) => p.firstOfGroup && p.lastOfGroup)).toBe(true);
  });

  it('never groups across midnight, however close', () => {
    const places = messagePlaces([
      { senderId: 1, createdAt: at(16, 23, 59) },
      { senderId: 1, createdAt: at(17, 0, 0) },
    ]);
    expect(places[0].lastOfGroup).toBe(true);
    expect(places[1]).toEqual({
      newDay: true,
      firstOfGroup: true,
      lastOfGroup: true,
      lastLiveOfGroup: true,
    });
  });

  it('ends a group five minutes after its first message, however steady the pace', () => {
    const first = at(17, 10);
    const places = messagePlaces(
      [0, 4, 8, 12].map((m) => ({ senderId: 1, createdAt: later(first, m * 60_000) })),
    );
    expect(places.map((p) => p.firstOfGroup)).toEqual([true, false, true, false]);
  });

  it('gives Sent/Seen to the group’s last message that is not deleted', () => {
    const places = messagePlaces([
      { senderId: 1, createdAt: at(17, 10) },
      { senderId: 1, createdAt: at(17, 10, 1), deleted: true },
      { senderId: 1, createdAt: at(17, 10, 2), deleted: true },
    ]);
    expect(places.map((p) => p.lastLiveOfGroup)).toEqual([true, false, false]);
  });

  it('keeps a message a little ahead of the reader’s clock on today', () => {
    const places = messagePlaces(
      [
        { senderId: 1, createdAt: at(17, 23, 58) },
        { senderId: 2, createdAt: at(18, 0, 1) },
      ],
      new Date(2026, 6, 17, 23, 59),
    );
    expect(places.map((p) => p.newDay)).toEqual([true, false]);
  });

  it('has nothing to place in an empty thread', () => {
    expect(messagePlaces([])).toEqual([]);
  });
});

describe('dayLabel', () => {
  const now = new Date(2026, 6, 17, 9, 30);

  afterEach(async () => {
    await i18next.changeLanguage('en');
  });

  it('says Today and Yesterday', () => {
    expect(dayLabel(at(17, 0, 5), now)).toBe('Today');
    expect(dayLabel(at(16, 23, 59), now)).toBe('Yesterday');
  });

  it('gives the date of an earlier day, with the year only when it is another', () => {
    expect(dayLabel(at(15, 12), now)).toBe('Wednesday, July 15');
    expect(dayLabel(new Date(2025, 11, 31, 12).toISOString(), now)).toBe(
      'Wednesday, December 31, 2025',
    );
  });

  it('says Yesterday across the first of the month', () => {
    const first = new Date(2026, 7, 1, 8);
    expect(dayLabel(at(31, 22), first)).toBe('Yesterday');
  });

  it('says Today for a message a little ahead of the reader’s clock', () => {
    expect(dayLabel(at(18, 0, 1), new Date(2026, 6, 17, 23, 59))).toBe('Today');
  });

  it('speaks the reader’s language', async () => {
    await i18next.changeLanguage('ro');
    expect(dayLabel(at(17, 8), now)).toBe('Azi');
    expect(dayLabel(at(16, 8), now)).toBe('Ieri');
    expect(dayLabel(at(15, 12), now)).toBe('miercuri, 15 iulie');
  });
});
