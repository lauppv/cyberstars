Packing by hand means remembering the right letters every time. A script remembers for
you. Two small commands help with paths:

| Command         | Prints                                                 |
| --------------- | ------------------------------------------------------ |
| `basename path` | the last part: `basename /home/ana/photos` is `photos` |
| `dirname path`  | everything before it: `/home/ana`                      |

With them, a folder given as `~/pictures/photos` packs as `photos.tar.gz`, with names
starting at `photos/`:

```bash
name=$(basename "$1")
tar -czf "$name.tar.gz" -C "$(dirname "$1")" "$name"
```

A script that says what it did is easier to trust. Counting what went in, straight from
the archive, is an honest report: `tar -tzf` lists the names, the folders among them
end in `/`, and `grep -vc '/$'` counts the lines that don't.

---

## Mission: The Packer

Write `.cache-sync/tools/pack.sh`. Given a folder as its first argument:

- if it isn't a folder, it prints `No such folder: ` and what it was given, and ends with
  status 1;
- otherwise it packs the folder into `<name>.tar.gz` in the folder it is run from, with
  names starting at the folder's own name, and prints
  `packed <name>.tar.gz (<number> files)`, counting the files in the archive.

Then run it from `~/.cache-sync/out` on your notes folder.

**Expected result**

The script does what the list says on any folder, and `.cache-sync/out/notes.tar.gz`
holds your notes folder.
