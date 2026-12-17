# AGENTS.md

Instructions for AI contributors (Claude, Copilot, Cursor, etc.) working on this codebase.

## Rules

1. **Surgical changes only**: touch only what the task requires. Don't refactor, rename, or "improve" adjacent code.
2. **Match existing style**: follow the patterns already in the codebase (naming, formatting, structure).
3. **Write tests for all new code**: every new feature, fix, or behavior change needs test coverage.
4. **Run the full check suite before submitting:**
   ```bash
   npm run format
   npm run lint
   npm run typecheck
   npm test
   npm run dead-code
   ```
5. **No speculative features**: don't add abstractions, config options, or error handling beyond what's asked.
6. **Keep commits atomic**: one concern per commit, with a clear message, so any single piece can be reverted on its own without losing the rest. Split before committing rather than bundling a session's work: shared infrastructure, each behaviour change, the tests that belong to it, docs, and unrelated cleanups each get their own commit. Stage per path (or `git add -p`), not `git add -A`. The one limit on splitting: every commit must leave the tree green; never split so finely that an intermediate commit fails typecheck or tests.

## Architecture at a glance

- `apps/ui/`: React 19 + Vite + Tailwind CSS (code in `apps/ui/src/`)
- `apps/api/`: Express 5 + Prisma (PostgreSQL), code in `apps/api/src/`, schema, migrations and seed in `apps/api/prisma/`
- `packages/shared/`: DTO types and constants used by both sides, imported as `@cyberstars/shared/<module>`
- `packages/content/`: lessons, algorithm challenges, the curriculum (`curriculum.ts`) and the solution variants, imported as `@cyberstars/content/<module>`
- `test/`: test setup (tests are co-located next to source files)

## Key conventions

- Functional components only (no class components)
- Feature-based file organization
- Zod for request validation on the server
- Three-layer server architecture: Routes → Controllers → Services → Repositories
- Coverage thresholds enforced in CI; don't let them drop
- Code execution uses **one persistent Docker container per owner** (the pool in `framework/sandbox`, created in `apps/api/src/services/sandbox.ts`), reused across runs and swapped on language change. Don't revert it to per-run `docker run`. Editor runs go through `/ws/run`; `/ws/presence` (the `usePresence` hook) drives prompt container cleanup on tab close. Key guests by their `guestId` cookie, never by IP (shared IPs would share a container). Guests have a 10-run lifetime budget (`guest-budget.service.ts`)
- **Notifications**: emitted fire-and-forget with `void notificationsService.notify(...)` from the support controller and the support, connections, polls and Laniakea recap services; `notify()` must **never throw** (it wraps its body in try/catch) so it can't fail the request that triggered it, and it always **excludes the actor** from their own notification. The read API and the `/ws/user` socket are behind the `notifications` feature gate, but the emitters are not gated, so notifications are always recorded. Because `notify()` outlives the request, integration-test teardown must truncate `notifications` **before** `users` (matching the insert's lock order) to avoid a deadlock
- **i18n**: bilingual UI (English + Romanian). English is the source of truth and default. UI strings live in `apps/ui/src/i18n/locales/{en,ro}.json` (keep both in sync). Lesson and almanac translations live in `/ro` subfolders next to the English source (`packages/content/lessons/<course>/ro/`, on a multi-language course `lessons/<course>/<language>/ro/`, and `public/almanac/ro/`) and fall back to English when absent, so translations are optional and can lag behind. Don't machine-translate content unless the task asks for it
- **Multi-language courses** (`MULTI_LANGUAGE_COURSE_KEYS` in `packages/shared/constants.ts`: `trees-graphs` and its challenge set `algo-trees-graphs`): every lesson file exists in each of Python, Java and C under `<course>/<language>/`, variants under `variants/<course>/<language>/<slug>/`, and the course's visuals once in `lessons/<course>/visuals/`. A change to one language's lesson usually needs the same change in the other two. A trees and graphs challenge also has a hidden part (`<slug>-harness.md`) per language and locale, and its starter, solution and variants hold only the student's function
