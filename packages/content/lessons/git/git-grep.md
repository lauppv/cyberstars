```message
Diego: I want to rename the dark class to night. Which files use dark at all?
```

**git grep** searches the files Git tracks for a text, like `grep -r` does, but faster
and without wandering into `.git` or files Git ignores.

```bash
git grep -n dark
```

```text
index.html:7:<body class="dark">
style.css:14:body.dark {
```

`-n` adds each line's number. `-l` lists only the files, and `-i` ignores case. It
reads your files as they are now, saved or not.

It can search an older commit too: give it after the text.

```bash
git grep -n footer HEAD~5
```

---

## Mission: Where Is dark?

List the names of the files Git tracks that contain `dark`, and only their names.

**Expected result**

The files that use `dark`, one a line.
