```message
Lukas: I left on Friday 13 March, after work. Did Camille change anything while I was away? Only her commits, please.
```

Sometimes you don't want one person's work, but a period of time: "what happened last
week?". `--since` keeps the commits made after a date, and `--until` the ones made
before a date. Together they make a window of time. In the playground's practice
repository, ten commits were made between 2 and 11 February 2026:

```playground
history
```

```bash
git log --since=2026-02-02 --until=2026-02-06
```

Dates are written year, month, day: `2026-03-14` is 14 March 2026. This way nobody
mixes up the day and the month. Git also understands plain words, like
`--since="2 weeks ago"` or `--since=yesterday`. They are handy on a real project, where
"today" moves every day.

One trap: a date alone also takes a time, the time it is now. So `--since=2026-02-10`,
run at noon, means "since 10 February at noon", and it leaves out a commit made that
morning. Try `git log --oneline --since=2026-02-10` in the playground: what it shows
depends on the time you run it. When it matters, give the time too. The time comes after a space, so put the
whole thing in quotes. `00:00` is midnight, the very start of a day:

```bash
git log --oneline --since="2026-02-10 00:00" --until="2026-02-11 00:00"
```

```text
7b1c3d6 Fix note1
14fb2b9 Add lists/list2
```

Both commits of 10 February, whatever time it is.

---

## Mission: While Lukas Was Away

List Camille's commits made after Lukas left, one line each, and nobody else's.

**Expected result**

Only Camille's commits from the weekend of 14 March on, newest first, one line each.
