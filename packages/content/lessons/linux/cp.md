Before you change a file, you copy it, so the old version is there if the change goes
wrong. A copy is also how you take something with you.

**cp** (copy) takes the file and then where the copy goes:

```bash
cp report.txt report-old.txt
```

If the last name is a folder, the copy goes inside it and keeps its name. Name several
files and the last name must be a folder:

```bash
cp a.txt b.txt backup/
```

A folder is copied only with `-r` (recursive), which copies it with everything in it:

```bash
cp -r photos backup/
```

Now `backup/photos` holds the same files as `photos`.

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
