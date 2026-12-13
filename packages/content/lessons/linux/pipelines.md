A pipe can join as many commands as you need. Each one takes what the one before it
printed, changes it, and hands it on:

```bash
grep error server.log | sort | head -n 3
```

Read it left to right: the error lines, put in order, the first three of them.

**sort** puts lines in order, alphabetically by default. Lines that start with a date
written as `2026-11-03 14:05` end up in time order, since the biggest part of the date
comes first. The next part shows more of `sort`.

The end of a pipeline can go into a file with `>`, like any command:

```bash
grep error server.log | sort | head -n 3 > first-errors.txt
```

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
