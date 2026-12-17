Some commands don't read their input at all: `rm`, `cp`, `wc` with file names, `grep`
looking through files. They want the names as **arguments**, on their command line.
`find` prints names; how do you hand them over?

**xargs** reads lines from its input and puts them on the end of a command, as
arguments:

Try it in the practice folder below:

```playground
pass
```

```bash
find . -name '*.txt' | xargs wc -l
```

```text
 40 ./old/todo.txt
 12 ./notes.txt
 52 total
```

Run `find . -name '*.txt'` alone first: two paths, one per line. `xargs` put them both
after `wc -l`, so one `wc` counted both and added the total.

That is the same as typing `wc -l ./old/todo.txt ./notes.txt` yourself, however long
the list.

`grep -l word` prints only the names of the files that hold `word`, which makes
`find ... | xargs grep -l word` a common pair: find narrows the files, grep looks
inside them.

One trap: a name with a space in it is split into two names. `find -print0 | xargs -0`
passes the names separated by an invisible character instead, so spaces are safe.

---

## Mission: Every Trace

Which `.csv` files in Halvenor's folders mention `HX-9035`, the Pryce trust? Let `find`
list the CSV files, and hand that list to `grep` with `xargs`.

**Expected result**

The paths of exactly the CSV files that mention `HX-9035` are on the screen, found by
`find` and searched by `grep` through `xargs`.
