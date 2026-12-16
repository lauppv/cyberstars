// 8 Dec / 8 dec., in the page's language
export function updateDay(day: string, lang: 'en' | 'ro'): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'ro' ? 'ro-RO' : 'en-GB', {
    day: 'numeric',
    month: 'short',
  });
}

const ROMANIA_DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' });

// Today as YYYY-MM-DD, in Romania, whose days the updates follow
export function updateToday(): string {
  return ROMANIA_DAY.format(new Date());
}
