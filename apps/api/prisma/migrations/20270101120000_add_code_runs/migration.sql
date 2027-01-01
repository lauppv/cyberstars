-- How long each Run and Run Tests of a student took, for the admin page: no
-- account, no lesson and no code. Kept 30 days.
CREATE TABLE "code_runs" (
    "id" SERIAL NOT NULL,
    "kind" VARCHAR(10) NOT NULL,
    "language" VARCHAR(10) NOT NULL,
    "wait_ms" INTEGER NOT NULL,
    "compile_ms" INTEGER,
    "run_ms" INTEGER,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "code_runs_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "code_runs_created_at_idx" ON "code_runs"("created_at");
