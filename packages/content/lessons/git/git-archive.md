```message
Lukas: The download page needs version 2.0 as one file: ~/cyberstars-2.0.tar.gz, everything inside a folder cyberstars-2.0. Only the site's files, no .git.
Lukas: Unpack it into ~/check afterwards and look, before I put it online.
```

To let people download a version, you pack it into one file. Packing the folder by hand
would take what is in it right now: your changes not committed, files Git ignores, and
`.git` itself. **git archive** packs a commit instead, exactly as it was committed:

```bash
git archive --format=tar.gz --prefix=cyberstars-2.0/ -o ~/cyberstars-2.0.tar.gz v2.0
```

It is a long command, so here it is piece by piece:

| Part                         | Means                                        |
| ---------------------------- | -------------------------------------------- |
| `--format=tar.gz`            | a gzipped tar file (`zip` works too)         |
| `--prefix=cyberstars-2.0/`   | every file inside that folder, ending in `/` |
| `-o ~/cyberstars-2.0.tar.gz` | where to write it                            |
| `v2.0`                       | which commit: a tag, a branch or an id       |

A `.tar.gz` file is many files packed together (tar) and then made smaller (gzip), like
a zip file. To unpack it, use `tar` with `-x` (extract), `-z` (gzip), `-f` (the file),
and `-C` for the folder to unpack into, which must exist:

```bash
mkdir ~/check
tar -xzf ~/cyberstars-2.0.tar.gz -C ~/check
```

---

## Mission: Version 2.0 to Download

Make `~/cyberstars-2.0.tar.gz` from the tag `v2.0`, with every file inside a folder
`cyberstars-2.0`. Unpack it into `~/check`.

**Expected result**

The archive exists, and `~/check/cyberstars-2.0` holds the site as it was at `v2.0`:
`VERSION` says `2.0.0`, without the later `search.html`, without your uncommitted change
and without `.git`.
