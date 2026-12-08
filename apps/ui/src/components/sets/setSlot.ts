import { createContext } from 'react';

// Where a set stands in the row: in the middle, or as the half circle on its
// left or right. SetCard draws itself for the place it is given; outside a
// SetGrid it is a plain card
export type SetSlot = 'front' | 'prev' | 'next';
export const SetSlotContext = createContext<SetSlot | null>(null);
