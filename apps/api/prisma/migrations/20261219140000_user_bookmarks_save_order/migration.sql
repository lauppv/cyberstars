-- The tab that saved the place and the number of its save, so a save that
-- arrives late never replaces a newer one from the same tab (#828)
ALTER TABLE "user_bookmarks" ADD COLUMN "writer" VARCHAR(36);
ALTER TABLE "user_bookmarks" ADD COLUMN "seq" INTEGER NOT NULL DEFAULT 0;
