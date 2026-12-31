import type { ComponentType } from 'react';
import { loadInPlace } from '../../services/pageCode';

let panel: ComponentType | null = null;

/** The tutor's panel, once its code is here. */
export const loadedTutorPanel = () => panel;

/**
 * Fetches the panel's code. It opens beside code the student may not have
 * saved, so a failure never reloads the page: the caller deals with it.
 */
export async function loadTutorPanel(): Promise<ComponentType> {
  panel ??= (await loadInPlace(() => import('./TutorPanel'))).TutorPanel;
  return panel;
}
