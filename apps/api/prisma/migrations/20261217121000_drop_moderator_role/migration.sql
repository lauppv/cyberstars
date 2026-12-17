-- Moderator is gone: the roles are Founder, Admin and User, changed only in
-- the database. A moderator left becomes a User, then the type is rebuilt
-- without the value (Postgres cannot drop one enum value in place). The
-- column's default goes first and comes back after, since it is typed too.

UPDATE "users" SET "role" = 'USER' WHERE "role" = 'MODERATOR';

ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT;

ALTER TYPE "Role" RENAME TO "Role_old";

CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN', 'FOUNDER');

ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role" USING ("role"::text::"Role");

ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'USER';

DROP TYPE "Role_old";
