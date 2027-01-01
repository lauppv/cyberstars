import { api } from './apiClient';
import type { AdminStatsDTO, AnnouncementDTO, AnnouncementSentDTO } from '@cyberstars/shared/admin';
import type { PollResultsDTO, PollSentDTO } from '@cyberstars/shared/polls';
import type { AdminUpdateDTO, UpdateInput } from '@cyberstars/shared/updates';
import type { AdminServerDTO, ServerRange } from '@cyberstars/shared/server';
import type { AdminRunTimesDTO } from '@cyberstars/shared/runTimes';

export function getStats(force = false) {
  return api.get<AdminStatsDTO>(`/api/admin/stats${force ? '?fresh=1' : ''}`);
}

// How the server did over the range; fresh skips the API's minute cache
export function getServerHealth(range: ServerRange, fresh = false) {
  return api.get<AdminServerDTO>(`/api/admin/server?range=${range}${fresh ? '&fresh=1' : ''}`);
}

// How long the students' code took to compile and run over the range
export function getRunTimes(range: ServerRange) {
  return api.get<AdminRunTimesDTO>(`/api/admin/runs?range=${range}`);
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
