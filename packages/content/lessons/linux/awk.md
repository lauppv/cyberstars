`cut` splits on one character. Real text is often lined up with many spaces, or needs
its columns in a new order. **awk** reads each line, splits it into columns on any run
of spaces, and does what you tell it with them.

The columns are `$1`, `$2`, `$3`...; `$0` is the whole line, `NF` the number of
columns.

Try it in the practice folder below:

```playground
columns
```

```bash
awk '{print $2, $1}' names.txt
```

```text
Pop Ana
Ilie Dan
```

`cat names.txt` shows how the file lines up its names, with a different number of
spaces on each line; `awk` didn't mind.

The program goes in single quotes, so the shell leaves the `$` alone. Between `{ }` is
what happens on every line; the comma in `print` puts a space between the columns.

A condition in front of `{ }` picks the lines first:

```playground
condition
```

```bash
awk '$3 > 100 {print $1}' scores.txt
```

```text
Ana
Ion
```

`cat scores.txt` shows three lines: Ana has 120, Dan 80 and Ion 150, so Dan is left
out.

`-F` sets what splits the columns, as `-d` does for `cut`: `awk -F ',' '{print $2}'
people.csv`.

---

## Mission: Who Paid Whom

`transfers.log`'s lines read: date, time, the client, `->`, the account, the amount and
`EUR`. Save, for every transfer to an HX account, two columns, the HX account then the
client it came from, into `~/.cache-sync/proof/hx-pairs.txt`.

**Expected result**

`.cache-sync/proof/hx-pairs.txt` has a line for each HX transfer, in the ledger's order:
the HX account, a space, the client.
