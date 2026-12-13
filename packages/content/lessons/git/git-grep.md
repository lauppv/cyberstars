```message
Diego: I want to rename the dark class to night. Which files use dark at all?
```

**git grep** searches for a text in the files Git tracks. It is like `grep -r` from the
Linux course, but faster, and it never wanders into `.git` or into files Git ignores.

```bash
git grep -n dark
```

```text
index.html:7:<body class="dark">
style.css:14:body.dark {
```

Each line gives the file, the line number and the line itself. `-n` adds the line
numbers, `-l` lists only the names of the files, and `-i` ignores capital letters. It
searches your files as they are now, whether they are in a commit or not.

It can search an older commit too: give the commit after the text.

```bash
git grep -n footer HEAD~5
```

---

## Mission: Where Is dark?

List the names of the files Git tracks that contain `dark`, and only their names.

**Expected result**

The files that use `dark`, one a line.
