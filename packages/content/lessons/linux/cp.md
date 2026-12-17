Before you change a file, you copy it, so the old version is there if the change goes
wrong. A copy is also how you take something with you.

**cp** (copy) takes the file and then where the copy goes:

Try it in the practice folder below:

```playground
copy
```

```bash
cp report.txt report-old.txt
```

`ls` shows both files now, `report.txt` and `report-old.txt`, and
`cat report-old.txt` prints the same text as the original.

If the last name is a folder, the copy goes inside it and keeps its name. Name several
files and the last name must be a folder:

```playground
into
```

```bash
cp a.txt b.txt backup/
```

`ls backup` shows `a.txt` and `b.txt`, and `ls` shows they are still here too.

A folder is copied only with `-r` (recursive), which copies it with everything in it:

Try it without `-r` first, `cp photos backup/`: `cp` answers
`cp: -r not specified; omitting directory 'photos'` and copies nothing. Then:

```playground
folder
```

```bash
cp -r photos backup/
```

Now `backup/photos` holds the same files as `photos`. Check with `ls backup/photos`:

```text
beach.jpg
mountains.jpg
```

Be careful: if a file with the copy's name exists already, `cp` writes over it without
asking. `-i` (interactive) asks first, and `-v` (verbose) says each file it copies.

The original is never touched: after `cp` there are two files with the same contents.

---

## Mission: Take It With You

Copy what you found so far into your own folder, and leave the originals where they
are:

- both halves of Owen Pryce's note, from the admins' notes folder, into
  `.cache-sync/proof`;
- the whole folder `finance`, which sits next to the notes, into `.cache-sync/proof`, so
  that it becomes `.cache-sync/proof/finance`.

**Expected result**

`.cache-sync/proof` holds the two halves of the note and the folder `finance` with all
its files, and the originals are still in their place.
