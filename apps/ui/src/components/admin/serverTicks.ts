// The room a time under a chart needs from the next one, in px at 10px text
const GAP = 44;

type Label = { i: number; label: string };

// Where the times go under a chart: over a day the hours, every one or every
// few; over a week or a month the midnights, every day or every few counted
// back from the last. Both in the browser's own time.
export function serverTicks(
  points: { t: number }[],
  bucketMinutes: number,
  plotWidth: number,
  lang: string,
): Label[] {
  if (points.length < 2) return [];
  const px = plotWidth / (points.length - 1);
  const dates = points.map((p) => new Date(p.t));
  if (bucketMinutes < 30) {
    const hourPx = (60 / bucketMinutes) * px;
    const k = [1, 2, 3, 4, 6, 12].find((n) => n * hourPx >= GAP) ?? 12;
    return dates.flatMap((d, i) =>
      d.getMinutes() === 0 && d.getHours() % k === 0
        ? [{ i, label: d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }) }]
        : [],
    );
  }
  const midnights = dates.flatMap((d, i) =>
    d.getHours() === 0 && d.getMinutes() === 0 ? [i] : [],
  );
  const dayPx = ((24 * 60) / bucketMinutes) * px;
  const k = [1, 2, 3, 5, 7, 10, 15].find((n) => n * dayPx >= GAP) ?? 15;
  return midnights
    .filter((_, n) => (midnights.length - 1 - n) % k === 0)
    .map((i) => ({
      i,
      label: dates[i].toLocaleDateString(lang, { day: 'numeric', month: 'short' }),
    }));
}
