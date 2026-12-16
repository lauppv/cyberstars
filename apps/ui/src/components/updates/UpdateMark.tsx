import type { UpdateInput } from '@cyberstars/shared/updates';
import { UPDATE_MARKS } from './updateMarks';

// The update's icon on a tile of its colour
export function UpdateMark({
  update,
  big = false,
}: {
  update: Pick<UpdateInput, 'icon' | 'color'>;
  big?: boolean;
}) {
  const Icon = UPDATE_MARKS[update.icon];
  return (
    <span
      aria-hidden="true"
      className={`${big ? 'w-10 h-10 rounded-[var(--radius)]' : 'w-6 h-6 rounded-[var(--radius-sm)]'} flex-shrink-0 flex items-center justify-center`}
      style={{ background: `${update.color}26`, color: update.color }}
    >
      <Icon size={big ? 20 : 13} strokeWidth={1.75} />
    </span>
  );
}
