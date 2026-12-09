-- A project in Romanian runs Romanian tests, with other commands and data, so
-- a student's code is kept apart for each language the project is done in.
-- What was kept so far was written for the English tests.
ALTER TABLE "project_codes" ADD COLUMN "lang" VARCHAR(2) NOT NULL DEFAULT 'en';

ALTER TABLE "project_codes" DROP CONSTRAINT "project_codes_pkey";
ALTER TABLE "project_codes" ADD CONSTRAINT "project_codes_pkey" PRIMARY KEY ("user_id", "language", "project_slug", "lang");
