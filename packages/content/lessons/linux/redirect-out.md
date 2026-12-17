Everything a command prints goes to the screen, and the screen forgets. `>` sends it
into a file instead:

Try it in the practice folder below:

```playground
save
```

```bash
ls photos > list.txt
```

Nothing shows on the screen; `list.txt` now holds what `ls` would have printed. Look
with `cat list.txt`:

```text
beach.jpg
mountains.jpg
```

Type `ls` too: `list.txt` is new, next to `photos`.

This works with any command that prints: `grep`, `head`, `find`, `echo`.

```playground
echo
```

```bash
echo "checked on Monday" > note.txt
```

`cat note.txt` prints `checked on Monday`. Now run
`echo "checked on Tuesday" > note.txt` and `cat note.txt` again: only Tuesday is left.

Two things to know:

- If the file isn't there, `>` makes it. The folder it goes into must exist.
- If the file is there, `>` **empties it first**, without asking. Whatever it held is
  gone. The next lesson shows how to add to a file instead.

The spaces around `>` are optional: `ls>list.txt` works too, but is harder to read.

---

## Mission: Keep It

Halvenor's November ledger, `transfers.log`, has 320 transfers. The ones that matter
go to an HX account. Save every line that holds `HX-` into
`~/.cache-sync/proof/hx-moves.txt`, straight from the ledger.

**Expected result**

`.cache-sync/proof/hx-moves.txt` holds every HX line of the November ledger, in the
ledger's order, and nothing else.
