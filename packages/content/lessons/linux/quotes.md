The shell splits what you type on spaces, and gives some signs a meaning of their own:
`$`, `*`, `(`, `)`, `&`, `;`. When a name or a text holds them, quotes tell the shell to
leave them alone.

The practice folder below holds one file, `my notes.txt`, with a space in its name. Try:

```playground
spaces
```

```bash
cat my notes.txt
```

```text
cat: my: No such file or directory
cat: notes.txt: No such file or directory
```

The shell gave `cat` two names. Quoted, it is one: `cat "my notes.txt"` prints
`Call the bank on Monday.`, and so does `cat my\ notes.txt`.

| Written          | The shell                                                    |
| ---------------- | ------------------------------------------------------------ |
| `"my notes.txt"` | keeps it one word, but still reads `$name` and `$( )` inside |
| `'my notes.txt'` | keeps it one word and changes **nothing** inside             |
| `my\ notes.txt`  | `\` takes away the meaning of the one character after it     |

```playground
dollar
```

```bash
echo "Price: $5"
echo 'Price: $5'
```

```text
Price:
Price: $5
```

In double quotes, `$5` was read as the fifth argument, which is empty. Single quotes
keep the text exactly as typed. Tab completion adds the `\` for you.

---

## Mission: The Awkward Name

1. Someone saved the quarter's report as `Q4 report (final).txt`, in
   `halvenor/data/exports`. Show what it holds.
2. For your case notes, print exactly this line on the screen:
   `Total: $480 moved to HX`

**Expected result**

The report's text is on the screen, and so is the line `Total: $480 moved to HX`,
exactly, with its `$`.
