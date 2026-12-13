// The API a pull request's preview answers itself, in the browser. A preview on
// GitHub Pages has no server and must never reach production's, so every
// request to /api and /auth comes here instead (install.ts). What a page needs
// to be looked at is answered: an account (sign up, sign in, sign out, the
// profile and the interests), empty lists for the social pages, the courses'
// progress at zero and the code a lesson saves. Anything that needs the real
// server (running code, the tutor, messages, emails) answers that it isn't
// available here. Accounts live in this browser's localStorage only.
import type { AuthenticatedUser } from '@cyberstars/shared/auth';
import type { CourseProgress } from '@cyberstars/shared/progress';
import type { Course } from '@cyberstars/shared/lesson';
import type { UsageState } from '@cyberstars/shared/usage';
import { EMPTY_SECTIONS } from '@cyberstars/shared/notifications';
import { xpForLesson } from '@cyberstars/shared/constants';

export const NOT_IN_PREVIEW = 'Not available in the preview';

const STORE_KEY = 'cyberstars.preview.v1';

// No password is kept, not even a hash: every preview, a fork's included,
// shares this storage (one origin), and someone may type a password they use
// elsewhere. Any password signs an account in.
type StoredUser = AuthenticatedUser;

interface Store {
  users: StoredUser[];
  session: number | null;
  // Saved code, by `<course>/<slug>[/<language>]` or `project:<language>/<slug>/<lang>`
  code: Record<string, string>;
  // When a project's code was saved, by its key in `code`: the page keeps
  // the account's code only with it
  savedAt?: Record<string, string>;
}

export interface FakeAnswer {
  status: number;
  body?: unknown;
}

// What the site's own static files hold, read from the preview's folder
export type ReadFile = (path: string) => Promise<unknown>;

function load(): Store {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as Store;
  } catch {
    // storage blocked or a broken value: start empty
  }
  return { users: [], session: null, code: {} };
}

function save(store: Store): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // storage blocked: the account lasts as long as the page
  }
}

const ok = (body?: unknown): FakeAnswer => ({ status: 200, body });
const noContent = (): FakeAnswer => ({ status: 204 });
const error = (status: number, words: string): FakeAnswer => ({
  status,
  body: { error: words },
});
const notInPreview = () => error(501, NOT_IN_PREVIEW);

function newUser(id: number, name: string, email: string): StoredUser {
  const now = new Date().toISOString();
  return {
    id,
    name,
    email,
    role: 'USER',
    avatarUrl: null,
    bio: null,
    status: null,
    statusExpiresAt: null,
    pendingEmail: null,
    // No email goes out from a preview, so the account starts confirmed
    emailConfirmed: true,
    confirmLinkSent: true,
    createdAt: now,
    showBio: true,
    showStats: true,
    showProgress: true,
    showConnections: true,
    // The tour lesson ends only when its code passes, which needs the server,
    // so a new account starts past it, on the interests page
    onboardedAt: now,
    placementLevel: null,
    interests: null,
    codeLanguage: null,
    showEmoji: true,
  };
}

function unused(limit: number): UsageState {
  return { used: 0, limit, remaining: limit, resetAt: null, unlimited: false };
}

async function courseProgress(courseKey: string, readFile: ReadFile): Promise<FakeAnswer> {
  const courses = (await readFile('/curriculum.json')) as Course[];
  const course = courses.find((c) => c.key === courseKey);
  if (!course) return error(400, 'Invalid course');
  const count = course.lessons.length;
  const progress: CourseProgress = {
    courseKey,
    completed: 0,
    total: count,
    earnedXp: 0,
    totalXp: course.lessons.reduce((sum, l) => sum + xpForLesson(courseKey, l, count), 0),
    lessons: course.lessons.map((l) => ({
      slug: l.slug,
      title: l.title,
      completed: false,
      completedAt: null,
      lastAccessedAt: null,
    })),
  };
  return ok(progress);
}

type Params = string[];
// A handler that changes the store answers at once; one that waits (reads a
// file) must not change it, since its changes would never be saved
type Handler = (
  ctx: {
    store: Store;
    user: StoredUser | null;
    body: Record<string, unknown>;
    query: URLSearchParams;
  },
  params: Params,
) => FakeAnswer | Promise<FakeAnswer>;

// Paths a guest may ask; every other /api path needs an account, as on the server
const GUEST_PATHS = [
  /^\/auth\//,
  /^\/api\/time$/,
  /^\/api\/visits/,
  /^\/api\/lessons\//,
  /^\/api\/runs\//,
];

export function createFakeApi(readFile: ReadFile) {
  const routes: [string, RegExp, Handler][] = [
    ['HEAD', /^\/api\/time$/, () => ok()],
    ['GET', /^\/api\/time$/, () => ok({ now: new Date().toISOString() })],

    // The account
    [
      'POST',
      /^\/auth\/signup$/,
      ({ store, body }) => {
        const email = String(body.email ?? '')
          .trim()
          .toLowerCase();
        if (store.users.some((u) => u.email === email)) return error(409, 'User already exists');
        const id = store.users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
        store.users.push(newUser(id, String(body.name ?? ''), email));
        store.session = id;
        return ok({ message: 'Signed up' });
      },
    ],
    [
      'POST',
      /^\/auth\/login$/,
      ({ store, body }) => {
        const email = String(body.email ?? '')
          .trim()
          .toLowerCase();
        const user = store.users.find((u) => u.email === email);
        if (!user) return error(401, 'Invalid email or password');
        store.session = user.id;
        return ok({ message: 'Logged in' });
      },
    ],
    [
      'POST',
      /^\/auth\/logout$/,
      ({ store }) => {
        store.session = null;
        return ok({ message: 'Logged out' });
      },
    ],
    ['GET', /^\/auth\/me$/, ({ user }) => ok(user)],

    // The profile
    [
      'PATCH',
      /^\/api\/profile$/,
      ({ user, body }) => {
        for (const key of ['bio', 'status', 'showBio', 'showStats', 'showProgress'] as const) {
          if (key in body) Object.assign(user!, { [key]: body[key] });
        }
        return ok({ message: 'Profile updated' });
      },
    ],
    [
      'PUT',
      /^\/api\/profile\/interests$/,
      ({ user, body }) => {
        user!.interests = body.interests as StoredUser['interests'];
        return noContent();
      },
    ],
    [
      'PUT',
      /^\/api\/profile\/code-language$/,
      ({ user, body }) => {
        user!.codeLanguage = body.language as StoredUser['codeLanguage'];
        return noContent();
      },
    ],
    [
      'PUT',
      /^\/api\/profile\/show-emoji$/,
      ({ user, body }) => {
        user!.showEmoji = Boolean(body.showEmoji);
        return noContent();
      },
    ],
    [
      'GET',
      /^\/api\/profile\/activity$/,
      () => ok({ streak: 0, lastActiveAt: null, activity: [] }),
    ],

    // Progress and saved code
    ['GET', /^\/api\/progress\/([^/]+)$/, (_, [course]) => courseProgress(course, readFile)],
    [
      'GET',
      /^\/api\/progress\/([^/]+)\/([^/]+)\/code$/,
      ({ store, query }, [course, slug]) =>
        ok({ code: store.code[codeKey(course, slug, query.get('language'))] ?? null }),
    ],
    [
      'PUT',
      /^\/api\/progress\/([^/]+)\/([^/]+)\/code$/,
      ({ store, body }, [course, slug]) => {
        store.code[codeKey(course, slug, body.language as string | undefined)] = String(body.code);
        return ok({ message: 'Code saved' });
      },
    ],
    ['POST', /^\/api\/progress\/[^/]+\/[^/]+\/access$/, () => ok({ ok: true })],
    ['GET', /^\/api\/tests\/[^/]+\/[^/]+\/submissions$/, () => ok([])],
    ['GET', /^\/api\/usage$/, () => ok({ showSolution: unused(3), tutorMessage: unused(30) })],
    ['GET', /^\/api\/daily$/, () => ok({ lesson: null, algo: null, bonusRatio: 0 })],

    // A web lesson starts from its course's site, written ahead by the build
    // (scripts/preview-web-starts.ts)
    [
      'GET',
      /^\/api\/lessons\/([^/]+)\/([^/]+)\/start$/,
      async ({ query }, [course, slug]) => {
        const lang = query.get('lang') === 'ro' ? 'ro' : 'en';
        const start = (await readFile(`/preview/web-start/${course}/${lang}/${slug}.json`)) as {
          course: string;
        };
        return ok({ course: start.course, passed: null });
      },
    ],

    // Projects
    ['GET', /^\/api\/projects\/(checks|completions)$/, () => ok([])],
    ['GET', /^\/api\/projects\/[^/]+\/[^/]+\/langs$/, () => ok({ langs: [] })],
    [
      'GET',
      /^\/api\/projects\/([^/]+)\/([^/]+)\/code$/,
      ({ store, query }, [language, slug]) => {
        const key = `project:${language}/${slug}/${query.get('lang') ?? 'en'}`;
        const code = store.code[key] ?? null;
        return ok({ code, updatedAt: code === null ? null : (store.savedAt?.[key] ?? null) });
      },
    ],
    [
      'PUT',
      /^\/api\/projects\/([^/]+)\/([^/]+)\/code$/,
      ({ store, body }, [language, slug]) => {
        const key = `project:${language}/${slug}/${String(body.lang ?? 'en')}`;
        const updatedAt = new Date().toISOString();
        store.code[key] = String(body.code);
        store.savedAt = { ...store.savedAt, [key]: updatedAt };
        return ok({ updatedAt });
      },
    ],

    // The social pages and the bell, all empty: a preview has one person in it
    [
      'GET',
      /^\/api\/notifications$/,
      () => ok({ items: [], unreadCount: 0, sections: EMPTY_SECTIONS }),
    ],
    ['GET', /^\/api\/notifications\/notices$/, () => ok([])],
    ['POST', /^\/api\/notifications\//, () => ok({ ok: true })],
    ['GET', /^\/api\/leaderboard$/, () => ok({ entries: [], total: 0 })],
    ['GET', /^\/api\/leaderboard\/me$/, () => ok(null)],
    ['GET', /^\/api\/connections$/, () => ok({ connections: [], incoming: [], outgoing: [] })],
    ['GET', /^\/api\/blocks$/, () => ok({ users: [] })],
    ['GET', /^\/api\/messages\/conversations$/, () => ok({ conversations: [] })],
    ['GET', /^\/api\/tutor\/conversations$/, () => ok([])],
    ['GET', /^\/api\/support\/tickets\/mine$/, () => ok([])],

    // Page views count nowhere
    ['POST', /^\/api\/visits(\/steps)?$/, () => noContent()],
  ];

  return async function answer(method: string, url: URL, rawBody: unknown): Promise<FakeAnswer> {
    const path = url.pathname;
    const store = load();
    const user = store.users.find((u) => u.id === store.session) ?? null;
    if (!user && !GUEST_PATHS.some((p) => p.test(path))) return error(401, 'No token provided');
    if (!user && path === '/auth/me') return error(401, 'No token provided');
    const body = parseBody(rawBody);
    for (const [m, pattern, handler] of routes) {
      if (m !== method) continue;
      const match = pattern.exec(path);
      if (!match) continue;
      try {
        const result = handler({ store, user, body, query: url.searchParams }, match.slice(1));
        // An await lets other requests in, so a store saved after one would
        // undo what they wrote meanwhile (a sign-out, saved code): a handler
        // that waits only reads, and a write is loaded, made and saved in one go
        if (result instanceof Promise) return await result;
        if (method !== 'GET' && method !== 'HEAD') save(store);
        return result;
      } catch {
        return notInPreview();
      }
    }
    return notInPreview();
  };
}

function codeKey(course: string, slug: string, language: string | null | undefined): string {
  return language ? `${course}/${slug}/${language}` : `${course}/${slug}`;
}

function parseBody(raw: unknown): Record<string, unknown> {
  if (typeof raw !== 'string') return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
