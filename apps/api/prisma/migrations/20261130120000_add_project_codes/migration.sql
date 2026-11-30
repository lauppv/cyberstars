-- Each student's code for a project in Python, C or Java, one file per project
CREATE TABLE "project_codes" (
    "user_id" INTEGER NOT NULL,
    "language" VARCHAR(10) NOT NULL,
    "project_slug" VARCHAR(100) NOT NULL,
    "code" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_codes_pkey" PRIMARY KEY ("user_id","language","project_slug")
);

-- AddForeignKey
ALTER TABLE "project_codes" ADD CONSTRAINT "project_codes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
