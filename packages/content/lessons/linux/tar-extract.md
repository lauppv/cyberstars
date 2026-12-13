`x` (e**x**tract) takes files back out of an archive:

```bash
tar -xf photos.tar
```

The files come out in the folder you stand in, with the folders the archive stored. Two
habits keep that tidy:

- **Look first**: `tar -tf photos.tar` shows what will come out, and where.
- **Choose where**: `-C dir` unpacks into another folder, which must exist.

```bash
mkdir unpacked
tar -xf photos.tar -C unpacked
```

You don't have to take everything. Names written after the archive pick only those
files, spelled exactly as `tar -tf` lists them:

```bash
tar -xf photos.tar -C unpacked photos/beach.jpg
```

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
