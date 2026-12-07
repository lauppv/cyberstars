-- Whether messages show :) and :D as emoji (#626). On for everyone, old
-- accounts too; the messages themselves stay as typed.
ALTER TABLE "users" ADD COLUMN "show_emoji" BOOLEAN NOT NULL DEFAULT true;
