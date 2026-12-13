```message
Lukas: I was away last week. What happened since the weekend? Just the list, please.
```

Sometimes you don't want one person's work, but a period of time: "what happened last
week?". `--since` keeps the commits made after a date, and `--until` the ones made
before a date. Together they make a window of time:

```bash
git log --since=2026-03-02 --until=2026-03-06
```

Dates are written year, month, day: `2026-03-14` is 14 March 2026. This way nobody
mixes up the day and the month. Git also understands plain words, like
`--since="2 weeks ago"` or `--since=yesterday`. They are handy on a real project, where
"today" moves every day.

One trap: a date alone also takes a time, the time it is now. So `--since=2026-03-10`,
run at noon, means "since 10 March at noon", and it leaves out a commit made that
morning. When it matters, give the time too. The time comes after a space, so put the
whole thing in quotes. `00:00` is midnight, the very start of a day:

```bash
git log --oneline --since="2026-03-10 00:00" --until="2026-03-11 00:00"
```

```text
db5db8e Style the footer
714a55a Add margaret to the leaderboard
```

---

## Mission: Since the Weekend

The weekend was Saturday 14 and Sunday 15 March 2026. List every commit made since
then, one line each.

**Expected result**

The commits from Monday 16 March on, newest first, one line each.
