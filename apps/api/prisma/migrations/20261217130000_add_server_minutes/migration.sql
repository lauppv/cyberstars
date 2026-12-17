-- How the server did, a row a minute, written by the API itself (CYB-148).
-- A minute with no row is a minute the API wasn't running. Kept 30 days.
CREATE TABLE "server_minutes" (
    "minute" TIMESTAMPTZ(0) NOT NULL,
    "cpu" REAL,
    "memory" REAL NOT NULL,
    "load" REAL NOT NULL,
    "disk" REAL,
    "lag_p99_ms" REAL NOT NULL,
    "lag_max_ms" REAL NOT NULL,
    "busy_peak" INTEGER NOT NULL,
    "turned_away" INTEGER NOT NULL,
    "started_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "server_minutes_pkey" PRIMARY KEY ("minute")
);

CREATE INDEX "server_minutes_started_at_idx" ON "server_minutes"("started_at");
