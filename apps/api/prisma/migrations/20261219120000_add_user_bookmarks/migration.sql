-- Where a reader stopped in each book (#828): a chapter and the block at the
-- top of the page, one row per account and book, deleted with the account.
CREATE TABLE "user_bookmarks" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "book" VARCHAR(100) NOT NULL,
    "chapter" VARCHAR(100) NOT NULL,
    "block" INTEGER NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_bookmarks_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "user_bookmarks_user_id_book_key" ON "user_bookmarks"("user_id", "book");

ALTER TABLE "user_bookmarks" ADD CONSTRAINT "user_bookmarks_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
