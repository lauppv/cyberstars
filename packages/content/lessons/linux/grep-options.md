Often you don't want the lines themselves but a fact about them: how many there are, on
which line they sit, or every line except those. A few options answer that.

| Option | Does                                                                      |
| ------ | ------------------------------------------------------------------------- |
| `-i`   | ignores capital and small letters: `error`, `Error` and `ERROR` all match |
| `-c`   | prints only how many lines match                                          |
| `-n`   | puts each line's number in front of it                                    |
| `-v`   | turns it around: the lines that do **not** match                          |
| `-w`   | matches whole words only: `port` no longer finds `report`                 |

The practice folder below holds a small log, `server.log`, with 14 lines. Type
`cat server.log` first if you want to see all of it, then count the lines that hold
`error`:

```playground
count
```

```bash
grep -c error server.log
```

```text
4
```

Only a number: four lines hold `error` in small letters. One of them is
`09:52 info terror.png uploaded`, because `error` sits inside the word `terror`. Try
`grep -wc error server.log`: with `-w` that line no longer counts, and you get `3`.

```playground
numbers
```

```bash
grep -n "disk full" server.log
```

```text
11:09:44 error disk full
```

The `11:` in front is the line number: `disk full` is on line 11 of the log. What follows
it, `09:44 error disk full`, is the line itself.

Options combine like any other: `grep -ic error server.log` counts the matching lines,
whatever their capitals.

```playground
combine
```

```bash
grep -ic error server.log
```

```text
6
```

Six now, not four: `-i` also takes `Error` and `ERROR`. Run `grep -in error server.log`
to see the six lines, each with its number in front.

---

## Mission: Who Knocked

Halvenor's login log, `auth.log`, has 1,200 lines. Answer two questions with it:

1. How many lines report a failed login? The log writes it in more than one way:
   with capitals, without, at the start of a word or in the middle.
2. On which lines does the head of IT, user `mkessler`, appear? Show those lines with
   their numbers.

**Expected result**

The count of failed-login lines is on the screen, a number alone, and so are
`mkessler`'s lines, each with its line number in front.
