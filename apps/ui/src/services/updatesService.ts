import { api } from './apiClient';
import type { UpdateDTO } from '@cyberstars/shared/updates';

// The updates the dashboard shows today, newest first
export function getUpdates() {
  return api.get<UpdateDTO[]>('/api/updates');
}
