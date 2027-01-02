import { api } from './apiClient';
import {
  QUIZ_FORMS,
  type LaniakeaState,
  type QuizAnswerResult,
  type QuizReply,
  type QuizView,
  type RecapAnswerResult,
  type RecapView,
} from '@cyberstars/shared/laniakea';

export function getLaniakea() {
  return api.get<LaniakeaState>('/api/laniakea');
}

// Opens a test on the planet, or picks up the one going on there.
export function startQuiz(slug: string, lang: 'en' | 'ro') {
  return api.post<QuizView>(`/api/laniakea/${slug}/quiz`, { lang, forms: QUIZ_FORMS });
}

// `reply` is the option's or the code line's place as shown, the text typed, the
// shown lines' places in the order they were put, or true or false.
export function answerQuiz(slug: string, index: number, reply: QuizReply) {
  return api.post<QuizAnswerResult>(`/api/laniakea/${slug}/quiz/answer`, { index, reply });
}

// Opens the recap over the planets ready to grow, or picks up the one going
// on. `landed` is the planet the student landed on to start it, which is then
// in it for sure; null when it starts from the board.
export function startRecap(lang: 'en' | 'ro', landed: string | null) {
  return api.post<RecapView>('/api/laniakea/recap', {
    lang,
    forms: QUIZ_FORMS,
    ...(landed && { slug: landed }),
  });
}

// `key` names the recap the answer is for.
export function answerRecap(key: string, index: number, reply: QuizReply) {
  return api.post<RecapAnswerResult>('/api/laniakea/recap/answer', { key, index, reply });
}

// The game is open: the recaps on its board need no count on the sidebar.
export function markSeen() {
  return api.post<void>('/api/laniakea/seen');
}
