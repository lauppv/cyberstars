Renaming a file and moving it are the same thing for Linux: the file gets a new path.
**mv** (move) does both, and it is how files get tidy names in tidy places.

Rename a file in the same folder:

```bash
mv draft.txt final.txt
```

Move it into a folder, keeping its name:

```bash
mv final.txt reports/
```

Move and rename in one go:

```bash
mv reports/final.txt archive/report-2026.txt
```

Unlike `cp`, `mv` moves folders without any option, with everything in them:

```bash
mv photos old-photos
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
