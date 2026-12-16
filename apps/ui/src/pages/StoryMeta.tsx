import { useTranslation } from 'react-i18next';
import type { AlmanacCard } from '@cyberstars/shared/almanac';

// The topic and the year, beside an article's title
export function StoryMeta({ card }: { card: AlmanacCard }) {
  const { t } = useTranslation();
  return (
    <div className="story-meta text-xs text-[var(--text3)]">
      {t(`almanac.categories.${card.cat}`)}
      {card.year && <> · {card.year}</>}
    </div>
  );
}
