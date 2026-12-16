import { api } from './apiClient';
import type { AdminStatsDTO, AnnouncementDTO, AnnouncementSentDTO } from '@cyberstars/shared/admin';
import type { PollResultsDTO, PollSentDTO } from '@cyberstars/shared/polls';
import type { AdminUpdateDTO, UpdateInput } from '@cyberstars/shared/updates';
import type { UserRole } from '@cyberstars/shared/auth';

export function getStats(force = false) {
  return api.get<AdminStatsDTO>(`/api/admin/stats${force ? '?fresh=1' : ''}`);
}

export function getAnnouncements() {
  return api.get<AnnouncementDTO[]>('/api/admin/announcements');
}

export function sendAnnouncement(text: string) {
  return api.post<AnnouncementSentDTO>('/api/admin/announcements', { text });
}

export function getPolls() {
  return api.get<PollResultsDTO[]>('/api/admin/polls');
}

export function sendPoll(question: string, options: string[], other: boolean) {
  return api.post<PollSentDTO>('/api/admin/polls', { question, options, other });
}

export function getUpdates() {
  return api.get<AdminUpdateDTO[]>('/api/admin/updates');
}

export function createUpdate(update: UpdateInput) {
  return api.post<void>('/api/admin/updates', update);
}

export function changeUpdate(id: number, update: UpdateInput) {
  return api.put<void>(`/api/admin/updates/${id}`, update);
}

export function deleteUpdate(id: number) {
  return api.delete<void>(`/api/admin/updates/${id}`);
}

export function updateUserRole(userId: number, role: UserRole) {
  return api.put<{ ok: boolean }>(`/api/admin/users/${userId}/role`, { role });
}
