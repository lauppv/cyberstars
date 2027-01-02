-- Laniakea's recap is one mixed test over the planets ready to grow, so the
-- test going on belongs to the student, not to a planet: its questions and the
-- answers so far, and when it was last touched.
ALTER TABLE "laniakea_players" ADD COLUMN "recap" JSONB,
ADD COLUMN "recap_at" TIMESTAMP(3);
