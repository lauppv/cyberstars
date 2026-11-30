-- What each student's terminal held for a Linux project: the home folder as a
-- gzipped tar, the folder they were in and their commands
CREATE TABLE "project_terminals" (
    "user_id" INTEGER NOT NULL,
    "project_slug" VARCHAR(100) NOT NULL,
    "files" BYTEA NOT NULL,
    "cwd" TEXT NOT NULL,
    "history" TEXT[],
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_terminals_pkey" PRIMARY KEY ("user_id","project_slug")
);

-- AddForeignKey
ALTER TABLE "project_terminals" ADD CONSTRAINT "project_terminals_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
