Renaming a file and moving it are the same thing for Linux: the file gets a new path.
**mv** (move) does both, and it is how files get tidy names in tidy places.

Rename a file in the same folder. Try it in the practice folder below, then type `ls`
to see what changed:

```playground
rename
```

```bash
mv draft.txt final.txt
```

`mv` prints nothing when it works, so `ls` is how you see it:

```text
archive
final.txt
reports
```

`draft.txt` is gone and `final.txt` took its place: the same file, with a new name.

Move it into a folder, keeping its name. This practice folder starts where the last one
ended, with `final.txt`:

```playground
into-folder
```

```bash
mv final.txt reports/
```

Now `ls` no longer shows `final.txt`, but `ls reports` does:

```text
final.txt
```

Move and rename in one go:

```playground
move-rename
```

```bash
mv reports/final.txt archive/report-2026.txt
```

`ls reports` prints nothing now: the folder is empty. `ls archive` shows the file under
its new name:

```text
report-2026.txt
```

`cat archive/report-2026.txt` shows that the text inside is still the same.

Unlike `cp`, `mv` moves folders without any option, with everything in them:

```playground
folder
```

```bash
mv photos old-photos
```

`ls` shows `old-photos` where `photos` was, and `ls old-photos` shows the same two
pictures:

```text
beach.jpg
mountains.jpg
```

Like `cp`, it writes over a file of the same name without asking; `-i` asks first, and
`-n` (no clobber) never writes over anything.

After `mv` the old name is gone: there is still one file, under its new name.

---

## Mission: Names That Don't Stand Out

Anyone who lists your folder would notice names like `lantern-part1.txt` or `finance`.
In `.cache-sync/proof`, give them names that look like a program's cache:

| Now                  | Becomes            |
| -------------------- | ------------------ |
| `lantern-part1.txt`  | `cache-0001.tmp`   |
| `lantern-part2.txt`  | `cache-0002.tmp`   |
| the folder `finance` | the folder `blobs` |

**Expected result**

`.cache-sync/proof` holds `cache-0001.tmp`, `cache-0002.tmp` and the folder `blobs`
with the same contents as before, and the old names are gone.
