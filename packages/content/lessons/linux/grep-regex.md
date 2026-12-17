Sometimes you don't know the text you are looking for, only its shape: "a code of four
digits", "an address that ends in .ro". A **regular expression** describes that shape,
and `grep -E` searches for it.

| Piece       | Means                                                       |
| ----------- | ----------------------------------------------------------- |
| `.`         | any one character                                           |
| `[0-9]`     | one digit; `[A-Z]` one capital letter; `[abc]` one of those |
| `{4}`       | the piece before it, four times: `[0-9]{4}` is four digits  |
| `+`         | the piece before it, once or more                           |
| `*`         | the piece before it, any number of times, even none         |
| `^` and `$` | the start and the end of the line                           |
| `\.`        | a real dot, not "any character"                             |

Try it in the practice folder below:

```playground
shape
```

```bash
grep -E '[0-9]{3}-[0-9]{4}' contacts.txt
```

```text
Office: 555-0142
Shop: 555-0199
```

Three digits, a dash, four digits: two lines fit. `Old code: 55-01` has too few
digits, so it is left out. Type `cat contacts.txt` to see every line.

Always put the pattern in single quotes, so the shell leaves its signs to `grep`. And
mind that these are not the wildcards of file names: here `*` means "the piece before,
any number of times", and `.` means any character.

`-o` prints only the part of the line that matched, not the whole line. Try
`grep -oE '[0-9]{3}-[0-9]{4}' contacts.txt`: only `555-0142` and `555-0199`.

---

## Mission: Shaped Like a Key

`dump.txt` is a copy of the payment system's table, 800 rows. Real transfer keys look
like `HXK-`, four digits, a dash, four capital letters, a dash and four digits. The
file also holds old short keys and test keys that don't fit that shape.

Show every row that holds a real transfer key, and no other row.

**Expected result**

Exactly the rows that hold a key of the full shape are on the screen, in the order of
the file.
