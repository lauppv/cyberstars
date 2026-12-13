```message
Lukas: I was away last week. What happened since the weekend? Just the list, please.
```

`--since` keeps the commits made after a date, and `--until` the ones before one:

```bash
git log --since=2026-03-02 --until=2026-03-06
```

Dates are written year, month, day: `2026-03-14`. Git also reads plainer words,
`--since="2 weeks ago"` or `--since=yesterday`, handy on a real project where "today"
moves.

A date alone also takes a time: the time it is now. So `--since=2026-03-10` run at
noon leaves out a commit made that morning. Give the time too when it matters, and
quote it, since it has a space:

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
