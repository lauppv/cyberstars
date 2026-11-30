-- The tab that wrote the code and the number of its save, so a save that
-- arrives late never replaces a newer one from the same tab
ALTER TABLE "project_codes" ADD COLUMN "writer" VARCHAR(36);
ALTER TABLE "project_codes" ADD COLUMN "seq" INTEGER NOT NULL DEFAULT 0;
