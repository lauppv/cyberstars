`for` walks over words. To walk over the **lines** of a file, each whole, use a `while`
loop with `read`:

In the practice folder below, type the loop on one line:
`while read -r name; do echo "Hello, $name"; done < names.txt`.

```playground
lines
```

```bash
while read -r name
do
  echo "Hello, $name"
done < names.txt
```

```text
Hello, Ana Pop
Hello, Dan Ilie
Hello, Ioana Maria Stan
```

One turn per line, each line whole, spaces included.

`read -r name` takes the next line into `name`; the loop goes on while there is a line to
read. The file comes in through `<` after `done`, so the whole loop reads it.

`-r` keeps a `\` in the line as it is. A line can also be split into several variables:
`while read -r first last` puts the first word in `first` and the rest in `last`.
Try `while read -r first last; do echo "$last"; done < names.txt` above: `Pop`, `Ilie`
and `Maria Stan`.

`while` alone repeats as long as its command works, like `if` repeating:

In the practice terminal below, make the file first with `touch done.txt`, then run
the loop on one line: `while [ ! -f done.txt ]; do sleep 5; done`.

```playground
wait
```

```bash
while [ ! -f done.txt ]
do
  sleep 5
done
```

The prompt comes back at once: the file is there, so the loop never waits.

waits until `done.txt` appears.

---

## Mission: The Watch List

Write `.cache-sync/tools/watch.sh`. It takes two files: first a watch list, with one
account per line, then a ledger. For each account of the list, in the list's order, it
prints the account, a colon and how many lines of the ledger mention it:
`HX-9035: 3`.

**Expected result**

For any watch list and ledger, the script prints one line per account,
`<account>: <number>`, in the list's order.
