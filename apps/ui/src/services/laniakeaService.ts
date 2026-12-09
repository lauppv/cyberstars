import { api } from './apiClient';
import type {
  LaniakeaState,
  QuizAnswerResult,
  QuizReply,
  QuizView,
} from '@cyberstars/shared/laniakea';

export function getLaniakea() {
  return api.get<LaniakeaState>('/api/laniakea');
}

// Opens a test on the planet, or picks up the one going on there.
export function startQuiz(slug: string, lang: 'en' | 'ro') {
  return api.post<QuizView>(`/api/laniakea/${slug}/quiz`, { lang });
}

// `reply` is the option's or the code line's place as shown, or the text typed.
export function answerQuiz(slug: string, index: number, reply: QuizReply) {
  return api.post<QuizAnswerResult>(`/api/laniakea/${slug}/quiz/answer`, { index, reply });
}

// The game is open: the recaps on its board need no count on the sidebar.
export function markSeen() {
  return api.post<void>('/api/laniakea/seen');
}
