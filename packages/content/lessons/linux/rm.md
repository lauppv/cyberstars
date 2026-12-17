Temporary files pile up: drafts, copies, half-done exports. **rm** (remove) deletes
them:

Try it in the practice folder below. Type `ls` first, then:

```playground
one
```

```bash
rm draft.txt
```

`rm` prints nothing. `ls` shows only `final.txt` now. Run the same `rm draft.txt`
again: `rm: cannot remove 'draft.txt': No such file or directory`, since it is gone.

Name several and it deletes them all:

```playground
several
```

```bash
rm a.txt b.txt old/c.txt
```

`ls` shows `keep.txt` and `old` left, and `ls old` shows only `d.txt`. Add `-v` to see
what goes: `rm -v` prints a line like `removed 'a.txt'` for each file.

There is no bin in the terminal. A file deleted with `rm` is gone, and nothing on the
machine brings it back. So you look before you delete:

1. `ls` the folder and read the names.
2. Then `rm` exactly those files.

Two options make it safer:

| Option | Does                                                          |
| ------ | ------------------------------------------------------------- |
| `-i`   | asks before each file; `y` deletes it, anything else keeps it |
| `-v`   | says each file it deletes                                     |

`rm` refuses a folder; the next lesson shows how folders go.

---

## Mission: Clear the Leftovers

Your folder has leftovers from earlier: two drafts in `notes`, and a copy of the
admins' to-do list in `proof` that you no longer need.

Delete those three files. Keep everything else, your own `todo.txt` and the cache files
included.

**Expected result**

The two drafts and the copy of the to-do list are gone, and the rest of
`.cache-sync` is still there.
