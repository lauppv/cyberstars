-- The forum is gone: its tables, and the notifications it sent. Postgres
-- cannot drop a single enum value in place, so the type is rebuilt without
-- the forum's two values.

DROP TABLE "forum_reactions";
DROP TABLE "forum_posts";
DROP TABLE "forum_thread_views";
DROP TABLE "forum_threads";
DROP TABLE "forum_categories";

DELETE FROM "notifications" WHERE "type" IN ('FORUM_REPLY', 'FORUM_SOLUTION');

ALTER TYPE "NotificationType" RENAME TO "NotificationType_old";

CREATE TYPE "NotificationType" AS ENUM ('SUPPORT_TICKET_NEW', 'SUPPORT_REPLY', 'SUPPORT_STATUS', 'CONNECTION_REQUEST', 'CONNECTION_ACCEPTED', 'LANIAKEA_RECAP', 'ANNOUNCEMENT', 'POLL', 'POLL_ANSWER');

ALTER TABLE "notifications" ALTER COLUMN "type" TYPE "NotificationType" USING ("type"::text::"NotificationType");

DROP TYPE "NotificationType_old";
