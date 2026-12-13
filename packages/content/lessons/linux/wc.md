How many orders came in today, how many errors were logged, how long is this file:
when one line holds one thing, counting lines answers the question. **wc** (word
count) does the counting.

With no option it prints three numbers, then the file's name: lines, words, bytes.

```bash
wc guests.txt
```

```text
  4  9 52 guests.txt
```

An option keeps one number only:

| Option | Counts                                                        |
| ------ | ------------------------------------------------------------- |
| `-l`   | lines                                                         |
| `-w`   | words (anything between spaces)                               |
| `-c`   | bytes                                                         |
| `-m`   | characters (a letter like `ș` is one character but two bytes) |

```bash
wc -l guests.txt
```

```text
4 guests.txt
```

Give it several files and it counts each one, then adds a `total` line.

---

## Mission: The List They Don't Keep

The note you read in this folder says Halvenor keeps the quiet accounts out of the
client export. Yet there is a list of them right here, one client per line.

How many clients are on it? Show the number of lines, and nothing else about the file.

**Expected result**

One line is on the screen: the number of lines in the list, then its name.
