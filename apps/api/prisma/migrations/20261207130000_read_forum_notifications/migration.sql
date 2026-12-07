-- The forum is switched off (#622) and its sidebar row is gone, so its unread
-- replies and solutions have nowhere to be read. Mark them read now, or the
-- row comes back with an old badge the day the forum is turned back on.
UPDATE notifications
SET read_at = NOW()
WHERE type IN ('FORUM_REPLY', 'FORUM_SOLUTION')
  AND read_at IS NULL;
