"How many times does each name appear?" is one of the most asked questions about a
list. **uniq** answers it, with one catch: it only sees repeats that sit **next to each
other**. So it almost always comes after `sort`:

```bash
sort visits.txt | uniq
```

```text
Ana
Dan
Ion
```

Each name once. The options:

| Option | Does                                                  |
| ------ | ----------------------------------------------------- |
| `-c`   | puts in front of each line how many times it appeared |
| `-d`   | only the lines that appeared more than once           |
| `-u`   | only the lines that appeared exactly once             |

The pipeline every Linux user knows by heart counts, then puts the biggest count on
top:

```bash
sort visits.txt | uniq -c | sort -rn
```

```text
      5 Ana
      3 Ion
      1 Dan
```

---

## Mission: Who Was Taken Most

`senders.txt` has one client code per line: one line for every payout that went from
that client to an HX account. Save a tally into `~/.cache-sync/proof/senders-tally.txt`:
each client once, with how many payouts it had in front, the most first.

**Expected result**

`.cache-sync/proof/senders-tally.txt` has one line per client, a count in front, from
the most payouts to the fewest.
