How many orders came in today, how many errors were logged, how long is this file:
when one line holds one thing, counting lines answers the question. **wc** (word
count) does the counting.

With no option it prints three numbers, then the file's name: lines, words, bytes.

Try it in the practice folder below:

```playground
count
```

```bash
wc guests.txt
```

```text
 4  9 48 guests.txt
```

Four lines, nine words, 48 bytes. Type `cat guests.txt` to check: four names, one per
line.

An option keeps one number only:

| Option | Counts                                                        |
| ------ | ------------------------------------------------------------- |
| `-l`   | lines                                                         |
| `-w`   | words (anything between spaces)                               |
| `-c`   | bytes                                                         |
| `-m`   | characters (a letter like `ș` is one character but two bytes) |

```playground
lines
```

```bash
wc -l guests.txt
```

```text
4 guests.txt
```

Give it several files and it counts each one, then adds a `total` line. Try
`wc -l guests.txt helpers.txt` here:

```text
 4 guests.txt
 2 helpers.txt
 6 total
```

---

## Mission: The List They Don't Keep

The note you read in this folder says Halvenor keeps the quiet accounts out of the
client export. Yet there is a list of them right here, one client per line.

How many clients are on it? Show the number of lines, and nothing else about the file.

**Expected result**

One line is on the screen: the number of lines in the list, then its name.
