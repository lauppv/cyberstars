A pipe can join as many commands as you need. Each one takes what the one before it
printed, changes it, and hands it on:

Try it in the practice folder below:

```playground
pipeline
```

```bash
grep error server.log | sort | head -n 3
```

```text
2026-11-01 07:30 error login timeout
2026-11-02 11:15 error page not found
2026-11-02 18:40 error mail server down
```

Read it left to right: the error lines, put in order, the first three of them. Build it
up in the practice folder: `grep error server.log` alone prints four error lines in the
order of the log, and `grep error server.log | sort` puts them in date order.

**sort** puts lines in order, alphabetically by default. Lines that start with a date
written as `2026-11-03 14:05` end up in time order, since the biggest part of the date
comes first. The next part shows more of `sort`.

The end of a pipeline can go into a file with `>`, like any command:

```playground
save
```

```bash
grep error server.log | sort | head -n 3 > first-errors.txt
```

The screen stays empty; `cat first-errors.txt` shows the same three lines.

Build a pipeline one step at a time: run the first command, look, add `|` and the next,
look again. When the screen shows what you want, add the `>`.

---

## Mission: The Last Three

Halvenor's ledger is written by two servers and merged, so it isn't in time order. Owen
Pryce's family trust is `HX-9035`. Save the **last three** moves into it, by time, into
`~/.cache-sync/proof/pryce-last.txt`, made by one line straight from the ledger.

**Expected result**

`.cache-sync/proof/pryce-last.txt` holds the three latest transfers into `HX-9035`, in
time order.
