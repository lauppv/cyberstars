import express from 'express';
import crypto from 'crypto';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config/index.js';
import { UI_BUILD_DIR, UPLOADS_DIR } from './config/paths.js';
import { errorHandler } from '@cyberstars-framework/server-kit/errors';
import { servePages } from './middleware/pages.js';
import { securityHeaders } from './middleware/securityHeaders.js';
import { serveStatic } from './middleware/static.js';
import { auth } from './services/auth.js';
import { requireFeatureAccess } from './middleware/features.js';
import { optionalAuth } from './middleware/auth.js';
import progressRoutes from './routes/progress.routes.js';
import lessonsRoutes from './routes/lessons.routes.js';
import forumRoutes from './routes/forum.routes.js';
import terminalRoutes from './routes/terminal.routes.js';
import supportRoutes from './routes/support.routes.js';
import profileRoutes from './routes/profile.routes.js';
import testsRoutes from './routes/tests.routes.js';
import dailyRoutes from './routes/daily.routes.js';
import adminRoutes from './routes/admin.routes.js';
import leaderboardRoutes from './routes/leaderboard.routes.js';
import notificationsRoutes from './routes/notifications.routes.js';
import pollsRoutes from './routes/polls.routes.js';
import updatesRoutes from './routes/updates.routes.js';
import messagesRoutes from './routes/messages.routes.js';
import connectionsRoutes from './routes/connections.routes.js';
import blocksRoutes from './routes/blocks.routes.js';
import usersRoutes from './routes/users.routes.js';
import tutorRoutes from './routes/tutor.routes.js';
import usageRoutes from './routes/usage.routes.js';
import laniakeaRoutes from './routes/laniakea.routes.js';
import visitsRoutes from './routes/visits.routes.js';
import runsRoutes from './routes/runs.routes.js';
import projectsRoutes from './routes/projects.routes.js';
import embeddedRoutes from './routes/embedded.routes.js';
import practiceRoutes from './routes/practice.routes.js';
import { PRACTICE_API_PATH } from '@cyberstars/shared/practice';
import { isGuestId } from './services/guest-id.js';

export const app = express();

// In production the app sits behind a single nginx reverse proxy
// (443 -> localhost:8080), so every request's socket address is 127.0.0.1.
// Trust exactly one proxy hop so `req.ip` (and thus the IP-keyed rate limiters
// for auth/password/forum) resolves to the real client from X-Forwarded-For
// instead of collapsing all users into one shared bucket. Off in dev/test,
// where there is no proxy and the header must not be trusted.
/* v8 ignore next -- isProduction is fixed at module load; only the dev/test branch runs under tests. */
app.set('trust proxy', config.isProduction ? 1 : false);

app.use(securityHeaders);
// The Web Development course's practice API answers any page, so it comes
// before the site's CORS, its body parser and its guest cookie (CYB-115)
app.use(PRACTICE_API_PATH, practiceRoutes);
app.use(cors({ origin: config.allowedOrigins, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

// Give signed-out visitors a stable per-browser id so guest code runs are
// isolated per browser (not shared by IP) and the guest run budget can be
// tracked. The WebSocket handshake reads this cookie back. A guestId the server
// never handed out counts as none (guest-id.ts), so it is replaced too.
app.use((req, res, next) => {
  if (!req.cookies?.[auth.cookieName] && !isGuestId(req.cookies?.guestId)) {
    res.cookie('guestId', crypto.randomUUID(), {
      httpOnly: true,
      sameSite: 'lax',
      secure: config.isProduction,
      maxAge: 365 * 24 * 60 * 60 * 1000,
    });
  }
  next();
});

app.use('/auth', auth.router);
app.use('/api/progress', progressRoutes);
app.use('/api/lessons', lessonsRoutes);
// Answers 404 while the forum is switched off (OFF_FEATURES), before any of
// its routes asks for an account, so a guest gets the same answer. optionalAuth
// first, so the gate knows an admin if the forum is ever put in preview.
app.use('/api/forum', optionalAuth, requireFeatureAccess('forum'), forumRoutes);
app.use('/api/terminal', terminalRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/tests', testsRoutes);
app.use('/api/daily', dailyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/polls', pollsRoutes);
app.use('/api/updates', updatesRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/connections', connectionsRoutes);
app.use('/api/blocks', blocksRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/tutor', tutorRoutes);
app.use('/api/usage', usageRoutes);
app.use('/api/laniakea', laniakeaRoutes);
app.use('/api/visits', visitsRoutes);
app.use('/api/runs', runsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/embedded', embeddedRoutes);

// The server's clock, which deploy.sh also asks to know the new backend is up.
// No auth, no DB, cache-busting headers.
app.get('/api/time', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ now: Date.now() });
});

// Serve uploaded files
app.use('/uploads', express.static(UPLOADS_DIR));

// Pages: only extensionless paths (lessons, courses, profile, forum, etc.), each
// its pre-rendered page, the app, or a 404. Paths with a file extension (e.g.
// /lessons/*.md, /assets/*.js) go to the static files below and 404 when
// missing (not return index.html) so the client can detect missing
// translations and fall back to English.
app.get(/^\/(?!api|auth)[^.]*$/, servePages(UI_BUILD_DIR));

app.use(serveStatic(UI_BUILD_DIR));

app.use(errorHandler);
