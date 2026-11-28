-- Each side can delete a conversation only for themselves (#503): the id of the
-- last message they hid. They see only what comes after it.
ALTER TABLE "conversations" ADD COLUMN "user_a_hidden_up_to" INTEGER;
ALTER TABLE "conversations" ADD COLUMN "user_b_hidden_up_to" INTEGER;
