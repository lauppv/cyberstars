Changing the same word in a thousand lines by hand is not an option. **sed** (stream
editor) changes text as it passes through, line by line.

Its most used command is `s` (substitute): `s/old/new/`.

Try it in the practice folder below:

```playground
swap
```

```bash
sed 's/cat/dog/' pets.txt
```

```text
my dog and your cat
the dog sleeps
no pets here
```

That replaces the first `cat` on each line with `dog` and prints the result: the first
line still has `your cat`. The file itself stays as it was; `cat pets.txt` shows it.
Add `g` from the table below, `sed 's/cat/dog/g' pets.txt`, and both cats change.

| Written       | Does                                                 |
| ------------- | ---------------------------------------------------- |
| `s/old/new/g` | replaces every match on the line, not only the first |
| `s/old/new/I` | ignores capital and small letters                    |
| `-n '5,10p'`  | prints only lines 5 to 10                            |
| `'/draft/d'`  | deletes the lines that hold `draft`                  |
| `-i`          | changes the file itself, in place: careful           |

The `old` part is a pattern, like `grep -E`'s with fewer signs. One more sign is useful
here: `[^,]` is any one character that is **not** a comma, so `[^,]*` is a run of
characters up to the next comma.

```playground
column
```

```bash
sed 's/[^,]*,/X,/' people.csv
```

```text
X,name,city
X,Ana Pop,Cluj
X,Dan Ilie,Iasi
```

replaces each line's first column with `X`.

---

## Mission: Safe to Send

Before the victims list goes to a journalist, nobody should be able to read the clients'
email addresses from it. Make `~/.cache-sync/proof/victims-safe.csv` from
`data/exports/victims.csv`, with the part of every email before the `@` replaced by
`***`. Everything else stays as it was: `ana.pop@mail.example` becomes
`***@mail.example`.

**Expected result**

`.cache-sync/proof/victims-safe.csv` is the victims list with `***` before every email's
`@`, made by `sed` from the list, nothing else changed.
