A file whose name you half remember, somewhere on the disk. `grep` searches inside
files; **find** searches for the files themselves.

`find` takes where to start, then what to look for. `-name` matches the file's name,
with the same wildcards as the shell:

```bash
find projects -name '*.html'
```

```text
projects/blog/index.html
projects/shop/cart.html
projects/shop/old/cart.html
```

It goes through every folder under the start, at any depth, and prints each path it
finds. `.` as the start means "here".

Some details:

- Put the pattern in quotes, so the shell passes `*.html` to `find` instead of
  replacing it with the names in the folder you stand in.
- `-iname` ignores capital and small letters.
- `-type f` keeps only files, `-type d` only folders.
- Folders it may not enter print `Permission denied`; a later lesson shows how to hide
  that noise.

---

## Mission: The Plan

A note says Owen Pryce saved the whole plan of the scheme in a file whose name starts
with `lantern-plan`. Somewhere in Halvenor's folders, among two hundred files. Find
its path.

**Expected result**

The path of the one file whose name starts with `lantern-plan` is on the screen.
