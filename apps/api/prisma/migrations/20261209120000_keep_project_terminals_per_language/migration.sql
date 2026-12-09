-- A Linux project in Romanian starts from Romanian files, so a student's
-- terminal is kept apart for each language the project is done in. What was
-- kept so far was in English.
ALTER TABLE "project_terminals" ADD COLUMN "lang" VARCHAR(2) NOT NULL DEFAULT 'en';

ALTER TABLE "project_terminals" DROP CONSTRAINT "project_terminals_pkey";
ALTER TABLE "project_terminals" ADD CONSTRAINT "project_terminals_pkey" PRIMARY KEY ("user_id", "project_slug", "lang");
