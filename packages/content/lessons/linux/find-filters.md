Which files changed last night? Which ones are big? Which of these names are folders?
`find` can filter on much more than the name, and the filters add up.

| Filter                    | Keeps                                               |
| ------------------------- | --------------------------------------------------- |
| `-type f`, `-type d`      | files, folders                                      |
| `-size +1M`, `-size -10k` | bigger than 1 MB, smaller than 10 KB                |
| `-mtime -2`               | changed in the last two days                        |
| `-newermt '2026-03-01'`   | changed after that date and time                    |
| `! -newermt '2026-03-02'` | `!` turns a filter around: **not** changed after it |

Filters written one after another must all be true:

In the practice folder below, `ls -l logs` shows four logs changed from 28 February to
2 March. Then:

```playground
dates
```

```bash
find logs -type f -newermt '2026-03-01' ! -newermt '2026-03-02'
```

```text
logs/c.log
logs/b.log
```

`b.log` and `c.log` changed on 1 March. `a.log` is from the day before and `d.log`
from half past midnight on 2 March, so both are left out.

That keeps the files of `logs` changed on 1 March, from midnight to midnight. A time
can follow the date: `'2026-03-01 18:00'`.

`ls -l` shows a file's time of last change, and `touch -d` can set one: that is how you
check what a date filter will find.

---

## Mission: Last Friday Night

The Friday job ran on the night of 27 November 2026, and something on this server
changed with it. Stand in Halvenor's main folder and list every file changed on 27
November, from midnight to midnight.

**Expected result**

The paths of exactly the files changed on 27 November 2026 are on the screen.
