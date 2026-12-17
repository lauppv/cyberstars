Every note about an incident starts with when it happened. **date** prints the date and
time:

Try it in the practice terminal below:

```playground
date
```

```bash
date
```

```text
Mon Nov 30 09:14:02 UTC 2026
```

Your answer is the date and time you run it, in UTC, the time zone servers use.

After a `+`, you choose the layout yourself, with codes that start with `%`:

| Code           | Prints                             |
| -------------- | ---------------------------------- |
| `%Y` `%m` `%d` | year, month, day: `2026` `11` `30` |
| `%H:%M`        | hours and minutes                  |
| `%F`           | the whole date as `2026-11-30`     |
| `%A`           | the day's name                     |

```playground
layout
```

```bash
date +%F
```

It prints today's date in that layout. Try `date +%A` and `date +%H:%M` too, then
`history`: every command you typed here, numbered.

`2026-11-30` sorts correctly as text, which is why it is the layout to use in file
names.

**history** lists the commands you typed in this terminal, numbered. `history 5` shows
only the last five. `!42` runs command number 42 again, and `!!` the last one: handy, but
read what it will run first.

---

## Mission: Write It Down

Start the night's notes:

1. Save today's date, in the `YYYY-MM-DD` layout, into `~/.cache-sync/notes/today.txt`.
2. Look back at the last ten commands you typed.

**Expected result**

`.cache-sync/notes/today.txt` holds today's date as `YYYY-MM-DD`, made by `date`, and your
last ten commands were on the screen.
