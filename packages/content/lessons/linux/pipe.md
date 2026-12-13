Saving output in a file just to read it with the next command is slow. A **pipe**, `|`,
hands what one command prints straight to the next one as its input:

```bash
ls | wc -l
```

```text
12
```

`ls` prints the names, `wc -l` counts the lines it gets: twelve files here. Nothing is
saved anywhere.

The command on the right reads from the pipe the way it would read through `<`, so it
needs no file name:

```bash
grep error server.log | head -n 3
```

That prints the first three error lines, however many errors there are.

This is the idea at the heart of Linux: small tools that each do one thing, joined by
pipes into the tool you need right now.

---

## Mission: One Account

Two questions about the November ledger, each answered by one line with a pipe:

1. How many transfers went to `HX-4471`? A number alone.
2. What are the first five lines that go to any HX account?

**Expected result**

The number of transfers to `HX-4471` is on the screen, counted by `wc` from a pipe, and
so are the first five HX lines of the ledger.
