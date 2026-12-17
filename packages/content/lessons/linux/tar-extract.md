`x` (e**x**tract) takes files back out of an archive:

In the practice folder below there is only `photos.tar`. Look inside with
`tar -tf photos.tar`, then:

```playground
extract
```

```bash
tar -xf photos.tar
```

`ls` now shows `photos` beside the archive, and `ls photos` its two pictures. The
archive is still there too.

The files come out in the folder you stand in, with the folders the archive stored. Two
habits keep that tidy:

- **Look first**: `tar -tf photos.tar` shows what will come out, and where.
- **Choose where**: `-C dir` unpacks into another folder, which must exist.

```playground
into
```

```bash
mkdir unpacked
tar -xf photos.tar -C unpacked
```

`tree unpacked` shows where everything came out:

```text
unpacked
`-- photos
    |-- beach.jpg
    `-- mountains.jpg

2 directories, 2 files
```

You don't have to take everything. Names written after the archive pick only those
files, spelled exactly as `tar -tf` lists them:

```playground
pick
```

```bash
tar -xf photos.tar -C unpacked photos/beach.jpg
```

Here `unpacked` is ready. `tree unpacked` shows one picture only, `beach.jpg`, in its
folder `photos`.

An archive can't be read by `cat`: it is one long file of names and contents glued
together. Unpack it, or list it.

---

## Mission: The Weekly Backup

The admins keep a weekly backup of the HR folder in
`halvenor/backups/weekly/hr-2026-w47.tar`. List what it holds without unpacking it. Then
take out **only** the bonus list, into `~/.cache-sync/unpacked`.

**Expected result**

The archive's list was on the screen, and `.cache-sync/unpacked` holds
`hr/bonus-list.txt` from it, and nothing else.
