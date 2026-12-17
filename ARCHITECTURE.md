# Architecture

CyberStars is a split-screen coding education platform with a React frontend, Express backend, and PostgreSQL database.

## Project structure

The repo is one npm workspace: two apps, three packages they share, and the App Framework's packages.

```
cyberstars/
├── apps/
│   ├── ui/                        # @cyberstars/ui: the React app
│   │   ├── src/                   # Pages, components, contexts, hooks, services, constants, i18n,
│   │   │                          #   seo, index.css
│   │   │   └── components/        # One folder per area: judge, tutor, tour, terminal, layout, ...
│   │   │       ├── visual/        # Step-by-step visuals: parsers, frames, views, VisualPlayer
│   │   │       └── landing/       # The visitor's page on /, its algorithm films in loopVisuals.ts
│   │   ├── public/                # Static files; curriculum.json and lessons/ are generated here
│   │   ├── scripts/               # After the build: pre-renders every public page and the sitemap,
│   │   │                          #   then compresses the text files
│   │   └── index.html             # Page shell; Vite config sits next to it
│   │
│   └── api/                       # @cyberstars/api: the Express server
│       ├── src/                   # Routes → controllers → services → repositories, runtimes, schemas
│       ├── prisma/                # Database schema (source of truth), migrations, seed
│       ├── scripts/               # validate:tests, check:tests, changed lessons, check:tutor
│       └── test/integration/      # Integration tests against a real PostgreSQL
│
├── packages/
│   ├── shared/                    # @cyberstars/shared: types and rules both apps import
│   ├── embedded-sim/              # @cyberstars/embedded-sim: the emulated chip and the rover's
│   │                              #   world, for the page and the judge alike (no DOM)
│   └── content/                   # @cyberstars/content
│       ├── curriculum.ts          # Every course and its lessons, in order
│       ├── paths.ts               # courseDir: a course key (and language) to its folder
│       ├── visuals.ts             # Puts a multi-language course's named visuals into its lessons
│       ├── lessons/               # Courses: python (112), c (106), java (109), linux (87),
│       │                          #   trees-graphs (12) in python/, java/, c/ plus visuals/,
│       │                          #   web-dev (375, English + ro/), git (112, English + ro/) and
│       │                          #   embedded (112, English), the last two closed to all but
│       │                          #   admins on production for now
│       ├── algorithms/            # Challenge sets: python (20), java (20), c (40), and
│       │                          #   trees-graphs (40) in python/, java/, c/
│       ├── projects/              # Projects: python, java, c and linux, 10 each, catalogued
│       │                          #   in packages/shared/projects.ts; Romanian twins in
│       │                          #   <language>/ro/, their words in shared/projects-ro.ts
│       ├── variants/              # Accepted and rejected solutions per tested lesson
│       └── scripts/               # Static-content generator
│
├── framework/                     # @cyberstars-framework/*: the reusable parts, one package each
│   ├── server-kit/                # Settings loader, AppError and its handler, validateBody, limiters
│   ├── sandbox/                   # Code in Docker: language presets, container pool, busy cap, live run
│   ├── auth/                      # Sign-up, login, sessions, the password reset and the admin check
│   └── access/                    # Feature flags and usage limits over the app's own keys
│
├── e2e/                           # Playwright tests that drive the UI and the API together
├── test/                          # Shared Vitest setup (jsdom, jest-dom matchers)
├── deploy/                        # Deploy script, IndexNow ping, nginx configs and maintenance page
└── scripts/                       # Rootless Podman helper
```

Each part has its own `package.json` with only the dependencies it uses. The root keeps the tools every part shares (TypeScript, ESLint, Prettier, Vitest, Playwright, knip) and runs each app's scripts through `npm run <script> -w <workspace>`, so the commands stay the same from the root.

### Why one repo

The UI and the API stay in one repo on purpose:

- **They share a contract.** Both import the same types and rules from `packages/shared` (who is an admin, which features are open, usage limits, XP, the judge's result shape). A change to an API answer and the UI that reads it lands in one PR, and the type check flags the side that didn't follow. Split, the shared code would have to be a published package, and every such change would take three PRs.
- **One language, one toolchain.** Both are TypeScript on Node 24 with one lockfile, one lint config, one formatter and one test runner. Two repos would duplicate that tooling for no gain.
- **They are tested and shipped together.** The E2E tests start both with one command, and in production the API serves the UI's build from one deploy script.

Separate deploys don't need separate repos: workspaces already give each part its own dependencies and checks.

## Backend layers

**Routes → Controllers → Services → Repositories.** Controllers handle HTTP (req/res, cookies), services hold the logic, and repositories are the only place Prisma is used. Every write endpoint runs its body through a Zod schema with `validateBody(schema)` (`@cyberstars-framework/server-kit`), so invalid input never reaches a controller.

## API endpoints

Auth is a session kept on the server, its random token in an httpOnly cookie (`__Host-session` in production). In the tables, **Yes** is a signed-in student, **Owner** a student or a guest (keyed `guest:<id>` by the per-browser `guestId` cookie, which must be the UUID the server handed out), **Staff** a moderator or admin, **Admin** an admin or the founder. Roles are always read from the database, never from the session. The auth package (`framework/auth`) does it; the app creates it once with its user and session stores, roles, session lifetimes and sign-up form (`apps/api/src/services/auth.ts`).

### Auth

| Method | Endpoint                     | Auth | Description                                          |
| ------ | ---------------------------- | ---- | ---------------------------------------------------- |
| POST   | `/auth/signup`               | No   | Register, set the cookie, email a confirmation link  |
| POST   | `/auth/login`                | No   | Sign in, set the cookie                              |
| POST   | `/auth/logout`               | No   | End this browser's session, clear the cookie         |
| GET    | `/auth/me`                   | Yes  | The current user                                     |
| POST   | `/auth/forgot-password`      | No   | Email a reset code (15 min, 3 an hour per email)     |
| POST   | `/auth/reset-password`       | No   | Reset the password with the code (5 tries per code)  |
| POST   | `/auth/confirm-email`        | No   | Confirm the email with the link's token (24 h, once) |
| POST   | `/auth/confirm-email/resend` | Yes  | A new confirmation link (3 an hour per account)      |

### Lessons and curriculum

Not API routes: static files generated from `packages/content/` at build time into `apps/ui/public/` and fetched by `lessonService`, so they never touch an API route or the database.

| File                                | Description                                      |
| ----------------------------------- | ------------------------------------------------ |
| `/curriculum.json`                  | Every course with its lessons in order           |
| `/lessons/:courseKey/:slug.md`      | A lesson (English, the source of truth)          |
| `/lessons/:courseKey/:slug-code.md` | Its starter code                                 |
| `/lessons/:courseKey/ro/:slug.md`   | Its Romanian copy, falling back to English       |
| `/lessons/:courseKey/:language/...` | The same per language on a multi-language course |
| `/almanac/...`                      | Almanac cards and articles, with `ro/` copies    |

### Web lessons and the practice API

The Web Development course is open to everyone since 2026-11-15, in English and Romanian.

| Method | Endpoint                                    | Auth     | Description                                                                            |
| ------ | ------------------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| GET    | `/api/lessons/:courseKey/:lessonSlug/start` | Optional | The site a web lesson starts from: the course's, or the student's last passing one     |
| GET    | `/api/practice/starships`                   | No       | The practice data a student's page loads with `fetch` (`?wait=2` holds it two seconds) |
| GET    | `/api/practice/starships/:id`               | No       | One starship, or a 404 that says why                                                   |
| POST   | `/api/practice/starships`                   | No       | Report a starship: checked and answered with an id, never stored                       |
| GET    | `/api/practice/crew`                        | No       | More practice data                                                                     |
| GET    | `/api/practice/broken`                      | No       | Always a 500, for the lessons about errors                                             |

The practice API answers any origin, with no cookies: it is mounted before the site's CORS and guest cookie, and reaches no other route.

### Code execution

| Method | Endpoint                   | Auth  | Description                                                       |
| ------ | -------------------------- | ----- | ----------------------------------------------------------------- |
| WS     | `/ws/run`                  | No    | Run code interactively                                            |
| WS     | `/ws/presence`             | No    | One per tab; closing it frees the owner's container               |
| GET    | `/api/runs/:runId/waiting` | Owner | Whether a Run Tests or terminal command still waits for a sandbox |
| GET    | `/api/time`                | No    | The server's clock; the deploy's health check                     |

### Progress

| Method | Endpoint                                      | Auth | Description                                       |
| ------ | --------------------------------------------- | ---- | ------------------------------------------------- |
| GET    | `/api/progress/:courseKey`                    | Yes  | Progress in a course                              |
| GET    | `/api/progress/:courseKey/:lessonSlug/code`   | Yes  | Saved code (`?language=` on a multi-language one) |
| PUT    | `/api/progress/:courseKey/:lessonSlug/code`   | Yes  | Save code                                         |
| POST   | `/api/progress/:courseKey/:lessonSlug/access` | Yes  | Record the last visit                             |
| GET    | `/api/daily`                                  | Yes  | Today's lesson and challenge pick and their bonus |

There is no endpoint that marks a lesson complete: only the judge does, on a passing verdict.

### Judge

| Method | Endpoint                                        | Auth  | Description                                                       |
| ------ | ----------------------------------------------- | ----- | ----------------------------------------------------------------- |
| POST   | `/api/tests/:courseKey/:lessonSlug/run`         | Owner | Run the lesson's tests; a pass completes it for a student. 10/min |
| GET    | `/api/tests/:courseKey/:lessonSlug/submissions` | Yes   | The student's last 20 attempts on the lesson                      |
| GET    | `/api/tests/submissions/:id`                    | Yes   | One attempt with its code and the test it stopped on              |

The judge runs the student's code in the owner's container and the reference solution in a container of the judge's own, which no student's code enters, and compares the outputs on the server, so neither the solution nor the expected output reaches the student's container. It stops at the first failing test and never shows a hidden test's expected output.

An Embedded Programming lesson has no reference solution to compare with (#752): its sketch is built in the owner's embedded sandbox, and a runner bundled with the simulation package (`lesson-tests.runner.embedded.ts`, made into one file by esbuild in `embedded-runner.ts`) plays each case's scenario there with no screen and prints what the run did. The server holds the checks and judges the report (`embedded-tests.ts`), so no expected value enters the sandbox, and whatever the sketch prints over serial reaches the server only as a string inside the runner's JSON. While the course is closed, its Run Tests answers 404 on production to everyone but admins, as its builds do.

### Terminal (Linux and Git courses)

| Method | Endpoint                    | Auth  | Description                                            |
| ------ | --------------------------- | ----- | ------------------------------------------------------ |
| POST   | `/api/terminal/session`     | Owner | Open a sandboxed terminal                              |
| POST   | `/api/terminal/exec`        | Owner | Run a command (30/min)                                 |
| POST   | `/api/terminal/check`       | Owner | Check the sandbox's state; a pass completes the lesson |
| DELETE | `/api/terminal/session/:id` | Owner | Close the terminal                                     |

A Git lesson's session also sends the repository's state with every answer (the list of files above the terminal says where each one is), and opens only for admins on production while the course is closed (404 for anyone else).

A Linux project opens the same terminal, with `{ project: <slug>, lang }` in the session request (the language's own files), and is checked with `POST /api/terminal/project-check` (`{ sessionId, project }`), whose pass finishes it for a student.

### Projects

Open to everyone since 2026-11-15, in English and Romanian: a run and the code carry the language the page shows the project in (`lang`), since each language has its own tests and keeps its own code.

| Method | Endpoint                                  | Auth  | Description                                                                                           |
| ------ | ----------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------- |
| POST   | `/api/projects/:language/:slug/run`       | Owner | Run the project's tests (`{ code, lang }`); a pass finishes it for a student. 10/min                  |
| GET    | `/api/projects/checks`                    | Yes   | The steps the student ticked                                                                          |
| PUT    | `/api/projects/:language/:slug/steps/:id` | Yes   | Tick or untick a step (only the student's note, never graded)                                         |
| GET    | `/api/projects/:language/:slug/langs`     | Yes   | The languages the student has work in on the project                                                  |
| GET    | `/api/projects/:language/:slug/code`      | Yes   | The student's code for a Python, C or Java project (`?lang=`) and its `updatedAt`, null before a save |
| PUT    | `/api/projects/:language/:slug/code`      | Yes   | Save it (`{ code, writer, seq, lang }`, a tab's late save dropped), answers `updatedAt`               |
| GET    | `/api/projects/completions`               | Yes   | The projects the student finished                                                                     |

### Forum

While the forum is switched off (`OFF_FEATURES` in `packages/shared/features.ts`), every route here answers 404.

| Method | Endpoint                              | Auth  | Description             |
| ------ | ------------------------------------- | ----- | ----------------------- |
| GET    | `/api/forum/categories`               | Yes   | List categories         |
| POST   | `/api/forum/categories`               | Staff | Create a category       |
| PUT    | `/api/forum/categories/:slug`         | Staff | Edit a category         |
| DELETE | `/api/forum/categories/:slug`         | Staff | Delete a category       |
| GET    | `/api/forum/categories/:slug/threads` | Yes   | A category's threads    |
| GET    | `/api/forum/threads/:id`              | Yes   | A thread with its posts |
| POST   | `/api/forum/threads`                  | Yes   | Start a thread          |
| POST   | `/api/forum/threads/:id/posts`        | Yes   | Reply                   |
| DELETE | `/api/forum/threads/:id`              | Yes   | Delete (owner or admin) |
| POST   | `/api/forum/posts/:id/reactions`      | Yes   | Toggle a reaction       |
| POST   | `/api/forum/posts/:id/solution`       | Yes   | Mark the solution       |
| PUT    | `/api/forum/posts/:id`                | Yes   | Edit a post             |
| DELETE | `/api/forum/posts/:id`                | Yes   | Soft-delete a post      |
| PUT    | `/api/forum/users/:id/role`           | Admin | Change a user's role    |

### Support

| Method | Endpoint                            | Auth  | Description                      |
| ------ | ----------------------------------- | ----- | -------------------------------- |
| POST   | `/api/support/tickets`              | Yes   | Open a ticket                    |
| GET    | `/api/support/tickets/mine`         | Yes   | The student's tickets            |
| GET    | `/api/support/tickets`              | Admin | Every ticket                     |
| PUT    | `/api/support/tickets/:id/status`   | Yes   | Change the status (owner: close) |
| GET    | `/api/support/tickets/:id/messages` | Yes   | A ticket's messages              |
| POST   | `/api/support/tickets/:id/messages` | Yes   | Reply                            |

### Notifications, messages and connections

| Method | Endpoint                                 | Auth | Description                             |
| ------ | ---------------------------------------- | ---- | --------------------------------------- |
| GET    | `/api/notifications`                     | Yes  | Notifications and the unread count      |
| POST   | `/api/notifications/read`                | Yes  | Mark read up to an id                   |
| POST   | `/api/notifications/:id/read`            | Yes  | Mark one read                           |
| POST   | `/api/notifications/:id/opened`          | Yes  | An announcement clicked in the bell     |
| GET    | `/api/notifications/notices`             | Yes  | Announcements and polls still to show   |
| POST   | `/api/notifications/notices/shown`       | Yes  | The dashboard showed these              |
| WS     | `/ws/user`                               | Yes  | Pushes new notifications and messages   |
| GET    | `/api/polls/:id`                         | Yes  | A poll I got, no counts, and if I voted |
| POST   | `/api/polls/:id/vote`                    | Yes  | Vote once, anonymously                  |
| GET    | `/api/messages/conversations`            | Yes  | Inbox with unread counts                |
| POST   | `/api/messages/conversations`            | Yes  | First message, creates the conversation |
| GET    | `/api/messages/conversations/:id`        | Yes  | Message history, paged                  |
| POST   | `/api/messages/conversations/:id`        | Yes  | Send a message                          |
| DELETE | `/api/messages/conversations/:id`        | Yes  | Delete the conversation only for you    |
| POST   | `/api/messages/conversations/:id/read`   | Yes  | Mark read up to an id                   |
| POST   | `/api/messages/conversations/:id/typing` | Yes  | Tell the other person I'm typing        |
| PATCH  | `/api/messages/:messageId`               | Yes  | Edit own message                        |
| DELETE | `/api/messages/:messageId`               | Yes  | Soft-delete own message                 |
| POST   | `/api/messages/:messageId/reactions`     | Yes  | Toggle a reaction                       |
| POST   | `/api/messages/:messageId/report`        | Yes  | Report a received message to the admins |
| GET    | `/api/connections`                       | Yes  | Connections and pending requests        |
| POST   | `/api/connections`                       | Yes  | Send a request                          |
| POST   | `/api/connections/:id/accept`            | Yes  | Accept (addressee only)                 |
| POST   | `/api/connections/:id/decline`           | Yes  | Decline (addressee only)                |
| DELETE | `/api/connections/:id`                   | Yes  | Cancel a request or remove a connection |
| GET    | `/api/blocks`                            | Yes  | The people I blocked                    |
| PUT    | `/api/blocks/:userId`                    | Yes  | Block someone                           |
| DELETE | `/api/blocks/:userId`                    | Yes  | Unblock                                 |

The actor never gets their own notification, and repeat replies, reactions or Laniakea recap counts collapse into one unread row. An official announcement from the admin page lands in every bell but the sender's, and opens in a window over the page; the admin page says how many accounts clicked it in the bell, never who, and Mark all read doesn't count. So does a poll, where each student ticks one or more options and votes once; who voted is kept only so no one votes twice, never what they picked, and only the admin page shows the counts. A poll can end on an Other where the student writes their own answer, kept without their name; it reaches the admins' bells and lists under the poll on the admin page. The dashboard also opens the announcements and polls a student hasn't read in a window, one at a time and oldest first, on arrival there or at once when one comes in while they are on it; closing it marks them all shown, so it never opens with them again, and the bell keeps any skipped.

In a conversation the other person sees when someone is typing; the signal is never saved, and it doesn't reach someone who blocked them or deleted the conversation. Messages are grouped by day, and one person's messages a few minutes apart sit together under one time.

A student can block someone from a conversation or a profile, but not someone of the team (a moderator, an admin or the founder), so a word about the rules always gets through. A block either way stops messages, edits, new reactions and connection requests between the two (a reaction left before it can still be taken back), and ends their connection or pending request; a block and a request between the same two take turns, so neither slips past the other. The one who blocked no longer sees the conversation, live or in the inbox, and can't edit or delete in it, until they unblock in Settings; the blocked one isn't told: a send just fails with words that don't say who blocked whom. Reporting a received message opens a rule-violation support ticket for the admins with a copy of the message, so a later edit or delete doesn't change it; reports and the support form share one limit of new tickets, and an admin who sent the reported message isn't told of it.

### Profile, leaderboard and public profiles

| Method | Endpoint                     | Auth | Description                                         |
| ------ | ---------------------------- | ---- | --------------------------------------------------- |
| PATCH  | `/api/profile`               | Yes  | Bio, status and the four privacy flags              |
| PUT    | `/api/profile/interests`     | Yes  | What the student wants to learn                     |
| PUT    | `/api/profile/code-language` | Yes  | The language picked on a multi-language course      |
| POST   | `/api/profile/avatar`        | Yes  | Upload an avatar                                    |
| DELETE | `/api/profile/avatar`        | Yes  | Remove it                                           |
| PUT    | `/api/profile/show-emoji`    | Yes  | Whether messages show emoticons as emoji            |
| POST   | `/api/profile/password`      | Yes  | Change the password                                 |
| POST   | `/api/profile/email/request` | Yes  | Send a code to a new email                          |
| POST   | `/api/profile/email/confirm` | Yes  | Confirm it with the code                            |
| DELETE | `/api/profile/email/pending` | Yes  | Cancel a pending change                             |
| GET    | `/api/profile/activity`      | Yes  | Streak and last activity                            |
| GET    | `/api/leaderboard`           | Yes  | Students ranked by XP                               |
| GET    | `/api/leaderboard/me`        | Yes  | The student's own rank                              |
| GET    | `/api/users/:id/profile`     | Yes  | A public profile, its sections behind privacy flags |

### Tutor and usage

| Method | Endpoint                                     | Auth | Description                                                    |
| ------ | -------------------------------------------- | ---- | -------------------------------------------------------------- |
| POST   | `/api/tutor/chat`                            | Yes  | One message in, the answer streamed back as server-sent events |
| GET    | `/api/tutor/conversations`                   | Yes  | The student's conversations, newest first                      |
| GET    | `/api/tutor/conversations/:id`               | Yes  | One conversation's messages, paged                             |
| DELETE | `/api/tutor/conversations/:id`               | Yes  | Delete one                                                     |
| GET    | `/api/usage`                                 | Yes  | What is left of Show Solution and the tutor session            |
| POST   | `/api/usage/solution/:courseKey/:lessonSlug` | Yes  | Reveal a lesson's solution, taking one of 3 a day              |

### Laniakea

| Method | Endpoint                          | Auth | Description                                            |
| ------ | --------------------------------- | ---- | ------------------------------------------------------ |
| GET    | `/api/laniakea`                   | Yes  | Whether the game is open, and every planet's state     |
| POST   | `/api/laniakea/:slug/quiz`        | Yes  | Open a 10-question test on a planet, or resume it      |
| POST   | `/api/laniakea/:slug/quiz/answer` | Yes  | Answer the next question and get the right option back |
| POST   | `/api/laniakea/seen`              | Yes  | The game opened: reads the recap notification          |

Once an hour the server tells each student in the bell how many of their recaps are open, at most once a day and only when one opened since they last opened the game.

### Admin and visits

| Method | Endpoint                   | Auth     | Description                                                                                          |
| ------ | -------------------------- | -------- | ---------------------------------------------------------------------------------------------------- |
| GET    | `/api/admin/stats`         | Admin    | Stats (cached 5 min), live code-exec metrics and users online                                        |
| GET    | `/api/admin/visits`        | Admin    | Visitors a day (and apart, guests who only loaded pages), top pages, sources and clicks over a range |
| GET    | `/api/admin/visits/guests` | Admin    | Guest visits that did something, with their steps, paged                                             |
| GET    | `/api/admin/announcements` | Admin    | The last 50 official announcements sent, newest first                                                |
| POST   | `/api/admin/announcements` | Admin    | Send an official announcement to every user's bell                                                   |
| GET    | `/api/admin/polls`         | Admin    | The last 50 polls sent with their counts, newest first                                               |
| POST   | `/api/admin/polls`         | Admin    | Send a poll to every user's bell                                                                     |
| POST   | `/api/visits`              | Optional | The app reports a page it showed; bots are left out                                                  |
| POST   | `/api/visits/steps`        | Optional | A guest's clicks and scrolls on the page they're on, and that they did something                     |

Visits keep no IP and no guest id: a visitor is a hash of the day's salt, the IP and the user agent, and the salt is gone with its day.

## Database schema

Defined in [`apps/api/prisma/schema.prisma`](apps/api/prisma/schema.prisma), camelCase in TypeScript mapped to snake_case columns.

- **User**, **Session**, **Curriculum**, **Lesson**: accounts, signed-in browsers (the SHA-256 of each token's secret, never the secret), courses and lesson metadata (the content stays in files)
- **UserLessonProgress**, **UserSavedCode**, **LessonSubmission**, **DailyPick**: completion, saved code, judge attempts (the newest 20 per lesson) and the daily picks
- **ForumCategory**, **ForumThread**, **ForumPost**, **ForumReaction**, **ForumThreadView**: the forum
- **ProjectStepCheck**, **ProjectCompletion**, **ProjectCode**, **ProjectTerminal**: the project steps a student ticked, the projects their tests passed, their code for each Python, C or Java project, and their files and commands in each Linux project's terminal, apart for each language
- **SupportTicket**, **SupportMessage**, **Notification**, **Announcement**, **AnnouncementOpener**, **Poll**, **PollOption**, **PollVoter**, **PollViewer**, **PollAnswer**: support, the bell, and the announcements and polls sent (an opener, a voter and a viewer are kept only so each account counts once)
- **Conversation**, **DirectMessage**, **DmReaction**, **Connection**, **UserBlock**: messages, connections and blocks
- **TutorConversation**, **TutorMessage**, **TutorPrompt**, **UsageWindow**: the tutor's conversations, the students' messages counted for the admin page (a time each, no account) and the usage limits
- **LaniakeaPlanet**: a student's planet: level, last pass, questions seen and the test going on
- **LaniakeaPass**: each test that moved a planet, its conquest or a recap, for the activity heatmap and the streak
- **LaniakeaPlayer**: when a student last opened the game and was last told of open recaps
- **LaniakeaQuestionStat**: how often each Laniakea question was answered, missed and each option picked, without who answered (counted, read by nothing now)
- **PageVisit**, **VisitSalt**, **VisitTotal**, **GuestVisit**, **VisitStep**: visitor counts

## Code execution

Code runs in Docker on the server: `python:3.10-slim`, `gcc:16.1.0` and `eclipse-temurin:21-jdk-alpine`, plus `cyberstars-linux-sandbox` for the terminal (Debian with the GNU tools, their manual pages and git, built from `apps/api/src/runtimes/linux-sandbox`; a lesson's `<slug>-setup.json` places its files and may run commands, such as a prepared git history), `cyberstars-web-sandbox` (Node and a headless Chromium, `apps/api/src/runtimes/web-sandbox`) for the web judge, and `cyberstars-embedded-sandbox` (Node, avr-gcc and the Arduino core for the ATmega328P, `apps/api/src/runtimes/embedded-sandbox`, 489 MB) for the Embedded Programming course. That course is the one exception to "on the server": the server compiles a sketch (`POST /api/embedded/build`) and the program runs in the student's browser, on an emulated chip; only Run Tests runs it on the server too, on the same emulator, to grade it.

- **One container per owner**, on the language they last ran (a Java lesson and a Java challenge share it), reused across runs and swapped on a language change, dropped after 15 minutes idle or when the global cap (`CODE_MAX_CONTAINERS`) needs room. The sandbox package (`framework/sandbox`) does it; the app creates it once with its languages, label and limits (`apps/api/src/services/sandbox.ts`, limits in `config/sandbox.ts`).
- **Locked down**: no network, 128 MB, 64 processes, no capabilities, a read-only root, an unprivileged uid (`SANDBOX_UID`), and tmpfs for `/work` and `/tmp`. Docker always gets an argument array, never a shell string.
- **Limits**: 20 s per run (restarting with each line of input), 1 MB of output and 1 MB of input, 10 runs a minute per owner, and at most `SANDBOX_MAX_BUSY` sandboxes busy at once across the server; past it a run waits up to 30 s and the student sees a notice. Guests also get 10 runs in all and share limits per IP.
- **Cleanup**: a timeout or an abandoned run destroys the container; a normal exit kills what the program left behind and keeps it. The server removes every labelled sandbox when it starts.

To add a language, describe it as a `LanguageRuntime` (the package ships Python, Java and C in `framework/sandbox/src/languages/`) and add it to `LANGUAGES` in `apps/api/src/runtimes/registry.ts`, where `languageOf` also maps a course key to its language (`algo-java` to `java`).

### The Embedded Programming simulation

`packages/embedded-sim` runs a built sketch: the page runs it to show the student what their code does, the judge to grade it, so both run the same code and get the same result. It has no React, three.js or DOM, and its tests run in Node alone (the `embedded-sim` Vitest project).

- **The chip** (`board.ts`): an ATmega328P as on an Arduino Uno, emulated by `avr8js` (MIT) with its timers, USART, ADC, SPI, TWI, EEPROM and watchdog, loaded from the build's Intel hex (`hex.ts`). The emulator takes `SLEEP` for a no-op, so while the chip sleeps (SE set) the board jumps the clock from one clock event to the next until an interrupt wakes it, as each sleep mode has it on the chip: in idle any interrupt; in power-down and standby only the watchdog and the pins' interrupts (INT0, INT1, pin change), so Timer0 and `millis()` stand still; in power-save and extended standby Timer2's too; in ADC noise reduction Timer2's and the ADC's, a conversion starting as the chip falls asleep when the ADC is on. `Board.slept` counts the cycles slept as `idle`, `light` (the modes that keep a clock running: ADC noise reduction, power-save and the two standbys) and `deep` (power-down). A watchdog reset leaves the world's clock events queued, since the emulator's tick puts the rest of the queue back after the reset; `simulation.test.ts` holds it to that. The emulator's USART lost a byte that came while the sketch printed (its UCSRA and UCSRB hooks cleared RXC); `keepUsartFlags` keeps it.
- **The world** (`rover.ts`): two motors, each a direction pin and a PWM speed pin, which reach a new speed over `MOTOR_LAG`; the rover a rectangle that turns when its sides differ (a faster left side turns it right, toward a growing heading, as a real rover's does); rocks as circles, and touching one stops it for good, unless the bumper is wired and the rover's front closes on the rock at `BUMP_SPEED` (0.3 m/s) or less, its turning counted, so a fast spin into one still crashes: then it only presses the bumper, and stays against the rock until it backs away. A motor's speed is its pin's duty over the last 20 ms. **Hills** (`terrain.ts`): a scenario's `hills` are cosine bumps (or hollows, a negative height) that add up; the rover stands on the ground's slope, pitched (nose up +) and rolled (right side down +), climbs slower and goes down faster (`UPHILL_DRAG`), its nose swings downhill on a side slope (`SIDE_DRIFT`), and past `TIP_DEGREES` (30°) either way it tips over and stops for good, a `tip` event.
- **Time** (`simulation.ts`): the world steps every millisecond of the chip's clock, never the wall clock, and anything random (`placeRocks`) comes from the scenario's seed, so the same hex and scenario give the same report byte for byte however the run is cut into steps. On a development machine it runs about 4 times faster than the real 16 MHz chip.
- **Scenarios** (`scenario.ts`, `parseScenario`): the run's length (at most 60 s), seed, start, rocks (placed and random), the devices wired, pins driven from outside at given times (not a pin a wired part drives), the button's `presses`, whether they `bounce`, the distance sensor's `beam`, the `light`, `temperature` and `battery` over time (one number, or points joined by straight lines) or the `power` of a battery that runs down (the parsed scenario then has `battery: null`; a parsed scenario reads again as itself, which the page's second parse of a published world needs), the wheel counters' `wheelPulses` a turn, the gyroscope's `drift` and `noise`, the `hills`, the `line` and the `messages` base sends and the page's `scope` (#755: up to 4 pins, the edge it holds still on, its starting width out of `SCOPE_SPANS` and up to 3 readings; serial and I2C pins can't be on it, since the emulator moves their bytes whole). A lesson's public scenario and the judge's hidden ones share the shape; the judge doesn't read `scope`.
- **The report**: each pin's levels over time, a repeating signal (PWM, a sensor pinged on a beat) folded into stretches of a period and a high time (`pin-trace.ts`); the serial output; the rover's path (a point every 100 ms it moved), distance, crash and where it tipped over; the line sensor's progress along the line (`line`); the battery's charge, use and the cycle it ran empty (`battery`); and the world's events. Every time is a chip cycle. The pins the chip drives share 2,000 entries, the pins the parts drive into the board 2,000 more (so a sensor answering all run long can't leave the LED unrecorded), and serial keeps 8 KB, each flagged when cut, so a report stays under `REPORT_MAX_BYTES` (256 KB).

One wiring for the whole course (`wiring.ts`), so a pin means the same thing in every lesson:

| Pin        | Wired to                                             |
| ---------- | ---------------------------------------------------- |
| 0, 1       | serial to and from base                              |
| 2, 3       | wheel counters, left and right (external interrupts) |
| 4, 7       | motor direction, left and right                      |
| 5, 6       | motor speed, left and right (PWM)                    |
| 8          | bumper switch                                        |
| 9, 10      | distance sensor, TRIG and ECHO                       |
| 12         | button                                               |
| 13         | LED                                                  |
| A0, A1, A2 | light, temperature, battery voltage                  |
| A3         | line sensor                                          |
| A4, A5     | gyroscope (I2C)                                      |

`WIRES` in `wiring.ts` gives each wired pin its part, the name printed by the part's own pin (the board's RX meets the computer's TX) and the way its signal goes; the lessons' wiring pictures check against it, and the parts keep one colour each wherever the course draws them (`apps/ui/src/components/embedded/look.ts`).

The devices a scenario wires (`DEVICES`), each in the simulation, on the page's board and on the 3D rover only when wired, each with its own stream of the seed for what is random in it (`seededStream`), so one part's noise never shifts another's:

| Device                                        | Pins       | What it does                                                                                                                                                                                                                                 |
| --------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `motors`                                      | 4, 5, 6, 7 | drive the rover (`rover.ts`)                                                                                                                                                                                                                 |
| `led`                                         | 13         | glows as its pin is high                                                                                                                                                                                                                     |
| `button`                                      | 12         | a switch to ground (`button.ts`): pressed pulls the pin low, released lets it float, so the sketch needs `INPUT_PULLUP`; a press and a release bounce 2 to 6 times within 4 ms unless `bounce` is false; pressed by the scenario or the page |
| `bumper`                                      | 8          | a switch to ground like the button, closed while the rover's front presses a rock slowly                                                                                                                                                     |
| `distanceSensor`                              | 9, 10      | an HC-SR04 (`distance.ts`): a TRIG pulse of 10 µs or more is answered 250 µs later on ECHO, high 58 µs a centimetre to the nearest rock in its beam up to 4 m, 38 ms with none, with half a percent and half a centimetre of noise           |
| `lightSensor`, `temperatureSensor`, `battery` | A0, A1, A2 | a voltage for the ADC (`analog.ts`): light 5 V in full sun, a TMP36 (0.5 V at 0 °C, 10 mV a degree), the battery's voltage halved; 2 mV of noise                                                                                             |
| `wheelCounters`                               | 2, 3       | a pulse for each 1/`wheelPulses` of a wheel's turn (`wheels.ts`), high a quarter of it, at the exact cycle, so an interrupt counts all and a loop polling with a delay misses some                                                           |
| `gyro`                                        | A4, A5     | a gyroscope on I2C at address `0x42` (`gyro.ts`), its registers below; the turn rate with the scenario's `drift` (0.3 °/s by default) and `noise` (0.2 °/s), the tilt with half the noise; any other address gets no answer                  |
| `lineSensor`                                  | A3         | a spot under the rover's nose (`line.ts`), 6 cm wide, reading 0.4 V over bare ground to 4.6 V over the scenario's `line`, in between on its edge by how much of the spot the line covers; needs a `line`                                     |

The gyroscope's registers (#759), each value in tenths, a signed 16-bit number, high byte first; a read starts at the register the sketch wrote last and goes on, past the last reading `0xFF`:

| Register    | What it holds                          |
| ----------- | -------------------------------------- |
| `0x00`      | `WHO_AM_I`, always `0x52`              |
| `0x01-0x02` | turn rate, °/s, + as the heading grows |
| `0x03-0x04` | pitch rate, °/s                        |
| `0x05-0x06` | roll rate, °/s                         |
| `0x07-0x08` | pitch, degrees, nose up +              |
| `0x09-0x0A` | roll, degrees, right side down +       |

Each step of the bus takes its time at the clock the sketch set (`Wire.setClock`, 100 kHz by default). Its bytes move whole, so the scope can't show them.

**The line** (`line.ts`): a scenario's `line` starts `from` the rover's start unless it says, 10 cm wide unless it says, and is drawn like a turtle from `parts`, `{ "straight": 2 }` or `{ "turn": 90, "radius": 1.5 }` (+ right), up to 1,000 m. The sensor sees the line while any of it is under its spot; the report says the line's length, when the sensor first saw it, how far along it followed it (from its start on, never skipping more than `LINE_SKIP`, half a metre, at once, so a part further along that only passes nearby doesn't count), when it came to its end that way and how far its spot strayed from the line's middle on the way, up to `WANDER_MAX` (1 m). Read as a digital pin, A3 turns HIGH above 60% of the supply and LOW below 30% and holds in between, as the chip's input does.

**The battery** (`battery.ts`): a scenario's `power` gives a battery that runs down, its `capacity` in mAh and its starting `charge` (1, full, by default), in place of the `battery` curve. Every millisecond it loses what the parts drew: the chip 15 mA awake, 4 mA in idle, 1 mA in a light sleep and 0.01 mA in power-down, by the share of the step it spent in each; each motor 400 mA times its duty; the LED 15 mA by its pin's; a wired sensor all along (distance 2, line 10, gyroscope 3, light 0.5, temperature 0.05 mA). Its voltage, 6.6 V empty to 8.4 V full, is what A2 reads through the divider, and when it runs empty the run ends there, an `empty` event. The battery is far smaller than a real one, so a night of the rover fits a judge's 20 s: 0.04 mAh lasts a chip awake about 10 s and one in power-down far longer. `percentLeft` rounds a charge down to the whole percent the page and the judge both say.

**Base** sends the rover lines over serial: a scenario's `messages` at given times, and the page's serial monitor while the run goes (`Simulation.send`), each a line of up to 64 printable characters with a newline after it, its bytes coming at the baud rate the sketch set, and lost while the sketch has serial off, before `Serial.begin` or after `Serial.end` (the run times each byte itself, since the emulator says nothing of a byte that arrives with the receiver off). What the sketch prints while its transmitter is off is lost the same way, so a sketch without `Serial.begin` sends nothing.

An input nothing drives and no pull-up holds floats (`Board.floats`): each read gives what it picked up, high or low by chance, held up to 3 ms, while its trace shows no level. An input with its pull-up on is high to the chip and to a part that reads its wire, but the LED's pin is the exception: a pull-up can't light it, so a sketch that forgot `pinMode(13, OUTPUT)` leaves its trace low. The distance sensor's beam is as wide as the rover up close (a fan of ±20° and rays from across the front), or a real sensor's ±7.5° with `beam: "narrow"`. The test sketches' hex files are committed; `packages/embedded-sim/test/build-sketches.sh` rebuilds them with the build endpoint's image.

The scope (#755, `scope.ts`) is the page's alone: a live run keeps its pins' newest `SCOPE_EDGES_MAX` (4,096) edges each (`ScopeTrace`, through `PinTrace.onChange`), apart from the report's budget, so it still sees the last pulse at the run's 30th second, and every frame carries the new ones (a `restart` when more came than it keeps). `sweep` holds the picture on the last trigger whose whole width has played (10% of it before the trigger), or rolls with the run without a trigger, and `readingsOf` reads a duty, a period, a pulse or an echo as centimetres from the whole periods and pulses in it.

On the page (#753) a lesson's Run plays the sketch in a Web Worker (`apps/ui/src/components/embedded/simulation.worker.ts`), off the thread that draws the page: on a laptop the emulator costs about a quarter of every frame, and more on a phone. The worker plays `LiveRun` (`live.ts`) in steps of real time with at most 10 ms of CPU a 16 ms tick, and posts a frame of pins (which ones float), motors, the sensors' voltages, the line sensor's and what the gyroscope measures, the battery's charge and draw, how the chip sleeps (`idle`, `light` or `deep`), the button, the last ping, serial text and the rover with its height, tilt and whether it tipped; the board's button sends presses back while the run goes (`press`), and the serial monitor a line (`send`); a sketch that needs more plays slower rather than freezing the tab. `LiveRunner` (`liveRun.ts`) builds the sketch on the server, starts and ends the worker and keeps what the page shows, and the board, the scope, the serial monitor and the map from above each read it on their own, so a frame redraws them and not the page. The world a lesson's Run plays in is its `<slug>-setup.json`, which `gen:content` checks and publishes next to the lesson; the judge's worlds stay in its tests on the server.

## Lesson format

A lesson is `<slug>.md` (the text, with runnable code blocks) and `<slug>-code.md` (the starter) in `packages/content/lessons/<course>/`, with an optional Romanian copy in `ro/`.

- **Tests**: `<slug>-tests.json` and `<slug>-solution.md` make it completable. The judge runs both programs on every case and compares the outputs; passing is the only way to complete a lesson.
- **Variants**: `packages/content/variants/<course>/<slug>/` holds other correct solutions (`accept-*`, must pass) and cheats or near misses (`reject-*`, must fail). `npm run check:tests` grades them with the solution, and CI does it for the lessons a PR changes. A terminal lesson's are `.sh` files, one command a line, or `.md` files read as its solution is: the commands of its bash blocks are typed into a real session from the lesson's setup, a block naming a file (` ```bash tools/find-keys.sh `) is saved as the file panel's editor saves it, then its checks run, and a fresh session must fail them. A `script` check runs the student's script itself on cases the page never shows, each run apart in the sandbox and judged on the server.
- **Terminal lessons** (Linux and Git) have no starter. `<slug>-setup.json` builds the sandbox: `cwd`, `files`, `dirs`, optional `processes`, `commands` (run once as the session starts, with a fixed author and date for git, so every student gets the same commit ids; never in the student's history), an `intro` and `filePanel` (the files beside the terminal, opened in an editor; off by default, since a list would give away the lessons that ask the student to find them, and off in every Git lesson, whose screen is the terminal alone). `<slug>-tests.json` holds `checks` of the session's state (files, folders, what a command prints; a Git check also has a `label`, what the student reads), and `<slug>-solution.md` gives the commands in bash blocks.
- **Git fences** (`apps/ui/src/components/terminal/git/`): ` ```message ` is the team's chat, a line per message, `Name: text` (`parseMessages.ts`); ` ```team ` the team card, in the first lesson; ` ```repo ` and ` ```places ` are films, JSON steps of a caption and a command, drawn as the history or as the work folder, staging area and history, played with Previous and Next (`parseFilm.ts`); ` ```guess ` asks the student to guess a command's result first, JSON with the `command`, three drawn `choices`, the `answer` and `why`, no XP and never in the way (`parseGuess.ts`); after the lessons on commits, branches and merges no history is drawn, `git log --oneline --graph` shows it. `lessonFilms.test.ts` reads every film and chat of the curriculum. ` ```playground ` holds a name: a small terminal in the text (`components/terminal/playground/`) on a sandbox of its own that nothing judges, started from the setup under that name in the lesson's `<slug>-play.json` (`POST /api/terminal/session` with `playground`), one open at a time; `lessonPlaygrounds.test.ts` checks every fence names one, the same in both languages, and `check:tests` starts each.
- **Embedded tests** (#752): an Embedded Programming lesson's `<slug>-tests.json` is an `EmbeddedTestsSpec` (`packages/shared/embeddedTests.ts`): cases with a `name`, `visible`, a `scenario` (as `parseScenario` reads it) and `checks`, each with a `label` the student reads when it fails. A pin's `level` at a moment, a `blink` (a rise every `period` seconds, optionally high for `high`, within 2% of the period), a `duty` (the share of a window spent high, within 0.03), `neverHigh` (optionally `while` another pin is at a level, after a `reaction` of 10 ms); the `serial` output, compared as a code lesson's output; a `number`, the last one printed (read from the report's `serialTail`, so a sketch printing past the 8 KB cap is read at its end), within `within` of a `value` or of the metres driven times `perMetre`, for a sensor's noisy reading or a distance counted from the wheels; the rover's `distance`, a place it `reach`es, `noCrash` (no rock hit and no tipping over), its `heading` at the end or, with `from` or `to`, held all along between them (read at both ends between the path's points, `headingAt` in `path.ts`), a `line` the line sensor followed to its end (with `within`, below 1 m, never straying further from its middle) and a `battery` that never ran empty (with `min`, keeping that share of its charge). An empty battery ends the run early, so a `level`, `blink`, `duty` or held `heading` check that reaches past that moment fails too, saying when the battery ran empty. Times are seconds of the chip's clock. A visible case's failure says what was expected and found in short words of the spec's language (`EmbeddedFailure`); a hidden case's says only that it failed, and the case shows no name. A run whose pins changed too often to follow (`pinsTruncated`) fails a pin check as `busy`, and a compile error comes back as `syntaxError`, a line per error with its line. `validate:tests` (`auditEmbeddedSpec`) refuses a check it doesn't know, a key a check doesn't take, a pin the board doesn't have, a moment outside the run, a rover check without the motors, a `line` check without the line sensor or with a `within` of 1 m or more (the run tells no straying further apart), a `battery` check without the `power`, a case over `EMBEDDED_CASE_SECONDS_MAX` (20 simulated seconds) and a lesson over `EMBEDDED_LESSON_SECONDS_MAX` (30): under the sandbox's half a CPU the emulator ran a busy sketch at twice real time, so a lesson at the cap waits about 15 s and costs 7.5 s of CPU. A "fix it" lesson says `"fix": true` beside its cases (#757): `check:tests` then holds its solution to at most three changed lines of the starter. For every embedded lesson `check:tests` also grades the starter, which must build and fail, and the variants in `variants/embedded/<slug>/` are sketches (`accept-*.ino`, `reject-*.ino`).
- **Embedded fences** (`apps/ui/src/components/embedded/`, #756): ` ```wiring ` is a line per pin, `9 -> TRIG`, `10 <- ECHO`, `A4 <-> SDA` (`->` out of the board, `<-` into it, `<->` both ways, a pin 0-13 or A0-A5), drawn as the board with only those pins, a wire to each part in its colour and the part's pin names; the pin, the name and the arrow must be the rover's (`WIRES`), and the part comes from the pin (`parseWiring.ts`, `WiringPicture`). ` ```signal ` draws signals over time, a line each, `TRIG: LOW 100us, HIGH [10us], LOW`: levels with lengths in us, ms or s, a length in brackets written on the picture, a group `(HIGH 1ms, LOW 1ms) x4` played N times, and a last level without a length lasting until the longest line ends; an optional first line `caption:`, and with steps a `step:` line with its caption before each step's signals, the same signals in every step, played with Previous and Next. Time runs to scale, but a stretch too short to see gets a few pixels, every line stretched alike so the edges stay level (`parseSignal.ts`, `signalLayout.ts`, `SignalFilm`). ` ```found-in ` is the card that ends a lesson, one at most: a line or two, then one to three uses, `- car: words`, each picture one of `FOUND_IN_ICONS` (`parseFoundIn.ts`, `FoundInCard`). Each is drawn lazily, one that doesn't read stays a code block, and the static page writes them as words: the wires as a list, the signals as their caption and each line's levels, the card as its title, words and uses. `lessonEmbeddedBlocks.test.ts` reads every one of the curriculum, only in Embedded lessons, and holds a Romanian lesson to the same pictures as its English one, only the captions and the card's words translated.
- **Embedded examples** (`parseSketchRun.ts`, `SketchCell`): a ` ```cpp run ` fence in an Embedded lesson's text is a sketch the student can change and run where it stands, as a code lesson's blocks are. The words after `run` say what is wired to its board, `led`, `button` or any other of `DEVICES`, how long it runs (`20s`, 10 unless said) and what the parts meet: `rock=1.5` puts a rock that many metres ahead, `light=`, `temperature=` and `battery=` set those sensors. Under the code a run shows the board, the map from above when the motors are wired, and the serial monitor when the sketch uses `Serial`. It has a `LiveRunner` of its own, so it never touches the lesson's run or its tests, and each Run is a build like the lesson's. A ` ```cpp ` without `run` is a block to read, and so is one whose words don't read; `lessonEmbeddedBlocks.test.ts` names those.
- **Hidden part**: a challenge may ship `<slug>-harness.md`, the program around the function the student writes, LeetCode-style, with a `{{code: <name>}}` placeholder where their code goes. It stays on the server, like solutions.
- **Multi-language courses** (`trees-graphs` and its challenges) keep every lesson in `python/`, `java/` and `c/`, each with its own `ro/`. The build stops when a language lacks a file its Python twin has.
- **Visuals**: a ` ```visual ` fence holds JSON that draws an array, `boxes`, a `tree`, a `graph`, a `grid` or a `stack`, played a step at a time; a step may ask what comes next. A multi-language course writes each once in `lessons/<course>/visuals/<name>.json` and names it with `{"use": "<name>"}`. `lessonVisuals.test.ts` checks every visual and that the Romanian ones match.

## Environment variables

| Variable                    | Required | Default                               | Description                                                                      |
| --------------------------- | -------- | ------------------------------------- | -------------------------------------------------------------------------------- |
| `DB_USER`                   | Yes      | none                                  | PostgreSQL user                                                                  |
| `DB_HOST`                   | Yes      | none                                  | PostgreSQL host                                                                  |
| `DB_NAME`                   | Yes      | none                                  | Database name                                                                    |
| `DB_PASSWORD`               | Yes      | none                                  | Database password                                                                |
| `DB_PORT`                   | No       | `5432`                                | PostgreSQL port                                                                  |
| `DATABASE_URL`              | Yes      | none                                  | Prisma CLI connection string                                                     |
| `EXPRESS_PORT`              | No       | `5000`                                | Backend port (dev)                                                               |
| `PORT`                      | No       | `8080`                                | Backend port (production)                                                        |
| `FOUNDER_EMAIL`             | No       | none                                  | Account that becomes the unique FOUNDER once its email is confirmed              |
| `NODE_ENV`                  | No       | `development`                         | Environment                                                                      |
| `CORS_DEV_ORIGIN`           | No       | `http://localhost:5173`               | Allowed origins in dev (CORS + WebSockets), comma-separated                      |
| `CORS_ORIGIN`               | No       | `https://cyberstars.app`              | Allowed origins in production (CORS + WebSockets), comma-separated               |
| `CODE_RUN_MEMORY`           | No       | `128m`                                | Per-container memory limit                                                       |
| `CODE_RUN_PIDS`             | No       | `64`                                  | Per-container PID limit                                                          |
| `CODE_RUN_CPUS`             | No       | `0.5`                                 | Per-container CPU cap                                                            |
| `CODE_MAX_CONTAINERS`       | No       | `50`                                  | Global cap on concurrent run containers (LRU-evicted)                            |
| `CODE_CONTAINER_IDLE_MS`    | No       | `900000`                              | Idle TTL before a run container is GC'd (15 min)                                 |
| `GUEST_RUN_BUDGET`          | No       | `10`                                  | Lifetime code runs a guest gets before a sign-up nudge                           |
| `GUEST_IP_RUNS_PER_WINDOW`  | No       | `60`                                  | Guest code runs per minute shared by one client IP, whatever the guest id        |
| `GUEST_IP_MAX_ACTIVE_RUNS`  | No       | `10`                                  | Concurrent guest code runs per client IP                                         |
| `GUEST_IP_MAX_SANDBOXES`    | No       | `10`                                  | Sandboxes (editor + terminal, busy or idle) guests from one client IP may hold   |
| `WS_MAX_CONNECTIONS_PER_IP` | No       | `500`                                 | WebSockets one client address may hold open at once (nginx keeps the same cap)   |
| `JUDGE_MAX_CONCURRENT`      | No       | `2`                                   | Judge runs at once; the rest wait their turn                                     |
| `JUDGE_QUEUE_TIMEOUT_MS`    | No       | `20000`                               | How long a judge run waits for its turn before a 503                             |
| `SANDBOX_MAX_BUSY`          | No       | 4 per CPU core                        | Sandboxes busy at once across the server (editor, Run Tests, terminal)           |
| `SANDBOX_QUEUE_TIMEOUT_MS`  | No       | `30000`                               | How long a run waits for a free sandbox slot before "the server is busy"         |
| `SANDBOX_STOP_AFTER_MS`     | No       | `20000`                               | An editor run holding its slot this long is stopped when another run waits       |
| `SANDBOX_UID`               | No       | `10001`                               | Unprivileged uid (and gid) the editor and Run Tests sandboxes run as             |
| `SANDBOX_RUN_AS_USER`       | No       | `true`                                | Run sandboxes as `SANDBOX_UID`; set `false` under rootless Podman                |
| `TERMINAL_MAX_SESSIONS`     | No       | `50`                                  | Global cap on concurrent Linux terminal sandboxes                                |
| `LEADERBOARD_CACHE_MS`      | No       | `180000`                              | Leaderboard cache TTL (3 min)                                                    |
| `ADMIN_STATS_CACHE_MS`      | No       | `300000`                              | Admin stats cache TTL (5 min)                                                    |
| `RESEND_API_KEY`            | No       | none                                  | Resend key for reset and email-change codes; empty logs the codes to the console |
| `RESEND_FROM`               | No       | `CyberStars <noreply@cyberstars.app>` | Sender for those emails                                                          |
| `GEMINI_API_KEY`            | No       | none                                  | Gemini key for the tutor; empty disables it                                      |
| `GEMINI_MODEL`              | No       | `gemini-flash-lite-latest`            | Gemini model used for the tutor                                                  |
| `VITE_PROD_API_URL`         | No       | none                                  | Client API base URL in production; empty means same origin                       |

## Design decisions

- **Shared types**: the `packages/shared` workspace prevents client/server type drift
- **Cookie auth**: httpOnly cookies prevent XSS access to tokens
- **Filesystem lessons**: easy to author with git, metadata in PostgreSQL for querying
- **Derived gamification**: badges derived from finished lessons and projects by `packages/shared/badges.ts` (client and public profile alike); XP/levels derived from judge-completed lessons (the server recomputes XP authoritatively, never storing or trusting a client value), no extra gamification tables
- **CurriculumContext**: curriculum fetched once at startup, shared via context
- **CSS variables**: all theming via custom properties, re-theming is a one-file change
- **`npm run dev` does everything**: DB setup, migration, seeding, server start in one command
- **i18n with English fallback**: English is the source of truth; UI strings in `apps/ui/src/i18n/locales/{en,ro}.json`, content translations in `/ro` subfolders that fall back to English, so the site stays usable while translation lags
