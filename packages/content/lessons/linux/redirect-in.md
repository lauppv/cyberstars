Many commands read what you type when they get no file name: `wc` waits for you to type
lines, and Ctrl+D tells it you are done. That place a command reads from is its
**input**. `<` fills it from a file:

Try it in the practice folder below:

```playground
input
```

```bash
wc -l < notes.txt
```

```text
42
```

The number alone. Run `wc -l notes.txt` in the same place and compare.

Compare it with `wc -l notes.txt`, which prints `42 notes.txt`. Through `<`, `wc` gets
only the lines, never the file's name, so the number comes alone. That matters when the
answer goes into another file or into a sentence.

`<` and `>` work on the same line: the input comes from one file, the output goes to
another.

```playground
both
```

```bash
wc -l < notes.txt > count.txt
```

Nothing on the screen: the number went into `count.txt`. `cat count.txt` prints `42`.

---

## Mission: The Number Alone

The report you are building needs one number: how many HX moves `hx-moves.txt` holds.
Save it to `~/.cache-sync/proof/hx-count.txt`, the number alone, with no file name
beside it, made by `wc` reading the file as its input.

**Expected result**

`.cache-sync/proof/hx-count.txt` holds the number of lines of `hx-moves.txt`, and
nothing else.
