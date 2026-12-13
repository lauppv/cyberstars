Often you don't want the lines themselves but a fact about them: how many there are, on
which line they sit, or every line except those. A few options answer that.

| Option | Does                                                                      |
| ------ | ------------------------------------------------------------------------- |
| `-i`   | ignores capital and small letters: `error`, `Error` and `ERROR` all match |
| `-c`   | prints only how many lines match                                          |
| `-n`   | puts each line's number in front of it                                    |
| `-v`   | turns it around: the lines that do **not** match                          |
| `-w`   | matches whole words only: `port` no longer finds `report`                 |

```bash
grep -c error server.log
```

```text
14
```

```bash
grep -n "disk full" server.log
```

```text
212:10:02 error disk full
```

Options combine like any other: `grep -ic error server.log` counts the matching lines,
whatever their capitals.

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
